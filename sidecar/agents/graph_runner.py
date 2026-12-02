"""
LangGraph / LangChain Agent Runner.
Executes multi-step ReAct agent loops with real-time tool calling and streaming SSE events.
Directly uses the API key provided in the request payload.
"""

from typing import AsyncGenerator, Dict, Any, List
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
from langgraph.prebuilt import create_react_agent

from sidecar.llm_factory import get_chat_model
from sidecar.tools.desktop_tools import get_desktop_tools
from sidecar.schemas import AgentRunRequest


async def run_agent_graph_stream(
    request: AgentRunRequest,
) -> AsyncGenerator[Dict[str, Any], None]:
    """
    Runs the agent loop with LangGraph, yielding fine-grained events for UI streaming.
    """
    yield {"event": "status", "data": {"message": "Initializing autonomous agent..."}}

    # 1. Prepare Tools & Model with Request API Key
    tools = get_desktop_tools(
        enable_web=request.enable_web_search,
        enable_local=request.enable_local_tools,
    )
    llm = get_chat_model(
        provider=request.provider,
        model=request.model,
        api_key=request.api_key,
        streaming=True,
    )

    system_instruction = (
        "You are Promptly, a helpful AI desktop assistant. "
        "Answer directly whenever you can reason, explain, translate, write, or calculate from context without tools. "
        "ONLY call tools (web search, local file read, shell command) when the user explicitly asks to run a command, "
        "inspect a local file, or look up live/external information you do not know. "
        "Do not call run_shell_command unnecessarily, and if a tool fails or returns no useful result, "
        "do not retry it repeatedly—explain clearly and provide your best direct answer. "
        "Format responses cleanly in Markdown."
    )

    # 2. Build Agent Graph
    agent_executor = create_react_agent(
        model=llm,
        tools=tools,
        prompt=system_instruction,
    )

    # 3. Format Message History (avoid duplicating the latest user prompt)
    messages = []
    history_items = list(request.history)
    if (
        history_items
        and history_items[-1].role == "user"
        and history_items[-1].content.strip() == request.prompt.strip()
    ):
        history_items = history_items[:-1]

    for msg in history_items:
        if msg.role in ["assistant", "model"]:
            messages.append(AIMessage(content=msg.content))
        elif msg.role == "system":
            messages.append(SystemMessage(content=msg.content))
        else:
            messages.append(HumanMessage(content=msg.content))

    messages.append(HumanMessage(content=request.prompt))

    # 4. Stream Agent Execution
    yield {"event": "status", "data": {"message": "Agent thinking & planning..."}}

    recursion_limit = max(4, (request.max_iterations or 6) * 2 + 2)

    try:
        async for chunk in agent_executor.astream(
            {"messages": messages},
            config={"recursion_limit": recursion_limit},
            stream_mode="updates",
        ):
            # Inspect node outputs from LangGraph state transitions
            for node_name, node_update in chunk.items():
                if "messages" in node_update:
                    for m in node_update["messages"]:
                        # Case A: Model issued tool calls
                        if hasattr(m, "tool_calls") and m.tool_calls:
                            for tc in m.tool_calls:
                                yield {
                                    "event": "tool_call",
                                    "data": {
                                        "name": tc.get("name"),
                                        "args": tc.get("args"),
                                        "id": tc.get("id"),
                                    },
                                }
                                yield {
                                    "event": "status",
                                    "data": {"message": f"Executing tool: {tc.get('name')}..."},
                                }

                        # Case B: Tool execution completed
                        elif getattr(m, "type", "") == "tool" or m.__class__.__name__ == "ToolMessage":
                            tool_content = m.content
                            if isinstance(tool_content, list):
                                tool_content = "".join(
                                    b.get("text", "") if isinstance(b, dict) else str(b)
                                    for b in tool_content
                                )
                            yield {
                                "event": "tool_result",
                                "data": {
                                    "name": getattr(m, "name", "tool"),
                                    "result": tool_content,
                                },
                            }

                        # Case C: Final response message from agent
                        elif isinstance(m, AIMessage) and m.content:
                            # m.content can be a string or a list of content blocks
                            # (e.g. [{'type': 'text', 'text': '...', 'extras': {...}}])
                            raw = m.content
                            if isinstance(raw, list):
                                # Extract text from each content block
                                parts = []
                                for block in raw:
                                    if isinstance(block, dict):
                                        parts.append(block.get("text", ""))
                                    elif isinstance(block, str):
                                        parts.append(block)
                                content_str = "".join(parts)
                            else:
                                content_str = str(raw)
                            if content_str:
                                yield {"event": "chunk", "data": {"text": content_str}}

        yield {"event": "done", "data": {"status": "completed"}}

    except Exception as e:
        if type(e).__name__ == "GraphRecursionError":
            yield {
                "event": "error",
                "data": {
                    "message": "Agent reached the maximum tool-call iteration limit without producing a final answer."
                },
            }
        else:
            yield {"event": "error", "data": {"message": f"Agent error: {str(e)}"}}
