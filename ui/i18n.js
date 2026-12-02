// i18n.js — Lightweight internationalization (i18n) engine for Promptly (EN & VI)

export const LANG_STORAGE_KEY = 'promptly_lang';
export const SUPPORTED_LANGS = ['en', 'vi'];

export const TRANSLATIONS = {
  en: {
    // ── Header / Omnibar ──
    'header.backTitle': 'Back to Launcher (Esc)',
    'header.logoTitle': 'Promptly Command Palette',
    'header.searchPlaceholder': 'Search recipes or commands… (↑↓ navigate, ↵ run)',
    'header.searchClearTitle': 'Clear search (Esc)',
    'header.contextPillTitle': 'Toggle Clipboard / Context Input (Tab)',
    'header.contextEmptyShort': '📋 Empty',
    'header.contextNoContext': '📋 No Context',
    'header.contextWordsShort': '📋 {count}w',
    'header.newRecipeTitle': 'New Recipe (⌘N)',
    'header.historyTitle': 'Run History (⌘Y)',
    'header.settingsTitle': 'Settings (⌘,)',
    'header.closeTitle': 'Close (Esc)',

    // ── Breadcrumbs ──
    'breadcrumb.response': 'Response',
    'breadcrumb.editRecipe': 'Edit Recipe',
    'breadcrumb.newRecipe': 'New Recipe',
    'breadcrumb.history': 'Run History',
    'breadcrumb.settings': 'Settings',

    // ── Context Strip & Drawer ──
    'context.stripTitle': 'Click or press Tab to edit input text',
    'context.label': 'SELECTION',
    'context.emptySnippet': 'No clipboard text — press Tab or click here to type input…',
    'context.metaMulti': '{lines} lines • {words}w',
    'context.metaSingle': '{words} words',
    'context.editBtn': 'Edit Text ▾',
    'context.hideBtn': 'Hide Text ▴',
    'context.selectInstruction': 'Select a recipe to see instructions…',
    'context.noInstructions': 'No instructions',
    'context.pipelineSummary': '🔗 Pipeline ({count} steps):',
    'context.inputPlaceholder': 'Paste or type text/code for {{selection}} here… (Press ⌘+Enter or click Send to run)',
    'context.runTitle': 'Run Recipe (↵)',

    // ── Command Palette Groups & Recipe List ──
    'palette.recipesTitle': 'Recipes',
    'palette.recipesHint': 'Drag ⠿ to reorder • Double-click or ↵ to run',
    'palette.quickActionsTitle': 'Quick Actions',
    'palette.noRecipes': 'No recipes yet. Press <strong>⌘N</strong> to create one.',
    'palette.noMatches': 'No matching recipes or commands for "{query}".',
    'palette.chainBadgeTitle': 'Multi-step Pipeline',
    'palette.chainSteps': '🔗 {count} steps',
    'palette.dragTitle': 'Drag to reorder',
    'palette.editRecipeTitle': 'Edit Recipe (⌘E)',
    'palette.deleteRecipeTitle': 'Delete Recipe',
    'palette.runHintTitle': 'Click or press Enter to run',
    'palette.runHint': '↵ Run',

    // ── Quick Actions ──
    'qa.newRecipe.name': 'Create New Recipe',
    'qa.newRecipe.desc': 'Build a single prompt template or multi-step LCEL pipeline',
    'qa.editContext.name': 'Edit Selection / Clipboard Text',
    'qa.editContext.desc': 'Expand or edit the text injected into {{selection}}',
    'qa.history.name': 'View Run History',
    'qa.history.desc': 'Browse past prompt executions and multi-turn threads',
    'qa.settings.name': 'AI Engines & Settings',
    'qa.settings.desc': 'Configure API keys, models, global hotkey, and backup',
    'qa.appearance.name': 'Theme, Opacity & Wallpaper',
    'qa.appearance.desc': 'Switch between Catppuccin, Tokyo Night, Rosé Pine, Dracula, custom background & opacity',
    'qa.nextTheme.name': 'Next Theme',
    'qa.nextTheme.desc': 'Cycle through available color themes',
    'qa.switchLang.name': 'Switch Language (EN / Tiếng Việt)',
    'qa.switchLang.desc': 'Toggle interface language between English and Vietnamese',

    // ── Params ──
    'param.tone.label': 'Style',
    'param.tone.professional': 'Professional',
    'param.tone.casual': 'Casual',
    'param.tone.concise': 'Concise',
    'param.length.label': 'Length',
    'param.length.short': 'Short',
    'param.length.medium': 'Medium',
    'param.length.long': 'Long',
    'param.complexity.label': 'Complexity',
    'param.complexity.simple': 'Simple',
    'param.complexity.normal': 'Normal',
    'param.complexity.technical': 'Technical',

    // ── Output View ──
    'output.title': 'Response',
    'output.backBtn': '← Back to Commands (Esc)',
    'output.copy': 'Copy',
    'output.copied': '✓ Copied',
    'output.moreFormatsTitle': 'More formats',
    'output.fmtText': 'Plain text',
    'output.fmtHtml': 'HTML',
    'output.fmtWithPrompt': 'With prompt',
    'output.copyInputPrefix': 'Input:',
    'output.followupPlaceholder': 'Ask a follow-up… (Enter to send)',
    'output.sendTitle': 'Send',
    'output.thinking': 'Thinking with <strong>{engine}</strong>…',
    'output.errorPrefix': 'Error:',
    'output.execErrorPrefix': 'Error executing recipe:',
    'output.wordsCount': '{count} words',
    'output.done': 'Done',
    'output.stepLabel': 'Step {num}',
    'output.stepRunning': 'Running...',
    'output.stepWaiting': 'Waiting',
    'output.stepDone': 'Done',
    'output.stepCopy': 'Copy Step',
    'output.stepCopyTitle': 'Copy this step output',
    'output.stepGenerating': 'Generating response...',
    'output.stepWaitingPrev': 'Waiting for previous step...',
    'output.pipelineDone': 'All steps completed successfully',
    'output.pipelineCombinedHeader': '### 📍 Step {num}: {name}',

    // ── Recipe Form ──
    'form.newTitle': 'New Recipe',
    'form.editTitle': 'Edit Recipe',
    'form.cancelBtn': '✕ Cancel (Esc)',
    'form.nameLabel': 'Name',
    'form.namePlaceholder': 'e.g. Deep Bug Fix',
    'form.descLabel': 'Description',
    'form.descPlaceholder': 'Short description shown in command list',
    'form.typeLabel': 'Recipe Type',
    'form.typeSingle': '📝 Single Prompt',
    'form.typeChain': '🔗 Prompt Chain (Pipeline)',
    'form.templateLabel': 'Template',
    'form.templateHint': '— use {{selection}} for clipboard text',
    'form.templatePlaceholder': 'Summarize the following text concisely:\n\n{{selection}}',
    'form.engineLabel': 'Engine',
    'form.engineDefault': 'Default (gemini)',
    'form.paramsLabel': 'Parameters',
    'form.paramTone': 'Style / Tone',
    'form.paramLength': 'Length',
    'form.paramComplexity': 'Complexity',
    'form.chainTitle': 'Pipeline Steps',
    'form.chainHint': '— Runs sequential LCEL steps, passing previous step outputs forward',
    'form.addStepBtn': '+ Add Step',
    'form.stepBadge': 'Step {num}',
    'form.stepNamePlaceholder': 'Step name (e.g. Diagnose error)',
    'form.stepMoveUp': 'Move Up',
    'form.stepMoveDown': 'Move Down',
    'form.stepDelete': 'Delete Step',
    'form.stepTemplatePlaceholder': 'Prompt template for Step {num}...',
    'form.stepInsertVar': 'Insert variable:',
    'form.stepEngineProvider': 'Engine / Provider',
    'form.stepEngineInherit': 'Default (Inherit Recipe Engine)',
    'form.stepConfiguredEngines': 'Configured Engines',
    'form.stepDirectProviders': 'Direct Providers',
    'form.stepModelOverride': 'Model Override (Optional)',
    'form.stepModelPlaceholder': 'e.g. gpt-4o, gemini-2.5-pro',
    'form.stepOutputKey': 'Output Key',
    'form.stepOutputKeyPlaceholder': 'e.g. diagnosis, result',
    'form.defaultStep1Name': 'Step 1: Diagnose issues',
    'form.defaultStep1Template': 'Analyze logical bugs and edge cases in:\n\n{{selection}}',
    'form.defaultStep2Name': 'Step 2: Write fix & tests',
    'form.defaultStep2Template': 'Based on the diagnosis below:\n\n{{diagnosis}}\n\nWrite the fixed code and unit tests:',
    'form.defaultNewStepName': 'Step {num}',
    'form.defaultNewStepTpl1': 'Analyze: {{selection}}',
    'form.defaultNewStepTplN': 'Process output: {{step_{prev}_out}}',
    'form.saveRecipe': 'Save Recipe',
    'form.saveChanges': 'Save Changes',
    'form.saving': 'Saving…',
    'form.errNameRequired': 'Name is required',
    'form.errTemplateRequired': 'Template is required',
    'form.errMinStep': 'A pipeline must have at least 1 step.',
    'form.errStepTemplateEmpty': 'Step {num} template cannot be empty.',

    // ── History View ──
    'history.title': 'History',
    'history.clearAll': 'Clear All',
    'history.clearConfirm': 'Sure?',
    'history.closeBtn': '✕ Close (Esc)',
    'history.loading': 'Loading…',
    'history.empty': 'No history yet.',
    'history.noResponse': '(no response)',
    'history.promptSent': 'Prompt sent',
    'history.response': 'Response',
    'history.copyResponseTitle': 'Copy response',
    'history.emptyResponse': '(empty)',
    'history.conversation': 'Conversation',
    'history.turnsCount': '{count} turns',
    'history.turnInitial': 'Initial',
    'history.turnFollowup': 'Follow-up {num}',
    'history.errorPrefix': 'Error: {err}',

    // ── Relative Time ──
    'time.justNow': 'just now',
    'time.minsAgo': '{n}m ago',
    'time.hrsAgo': '{n}h ago',
    'time.daysAgo': '{n}d ago',

    // ── Settings View ──
    'settings.title': 'Settings',
    'settings.closeBtn': '✕ Close (Esc)',
    'settings.tabEngines': 'Engines',
    'settings.tabHotkeys': 'Hotkeys',
    'settings.tabAppearance': 'Appearance',
    'settings.tabBackup': 'Backup',
    'settings.tabAbout': 'About',

    // Settings — Engines
    'engines.desc': 'Configure your AI engine API keys and models.',
    'engines.addBtn': '+ Add Engine',
    'engines.empty': 'No engines configured yet.',
    'engines.configured': 'Configured',
    'engines.notSet': 'Not set',
    'engines.edit': 'Edit',
    'engines.deleteTitle': 'Delete',
    'engines.keyLabel': 'Key:',
    'engines.local': 'Local',
    'engines.modelLabel': 'Model:',
    'engines.newTitle': 'New Engine',
    'engines.editTitle': 'Edit — {id}',
    'engines.idLabel': 'ID',
    'engines.idHint': '— unique slug, e.g. gemini-flash',
    'engines.idPlaceholder': 'e.g. gemini-flash',
    'engines.providerLabel': 'Provider',
    'engines.providerOllama': 'Ollama (Local)',
    'engines.displayNameLabel': 'Display Name',
    'engines.displayNameHint': '— shown in response header',
    'engines.displayNamePlaceholder': 'e.g. Gemini Flash',
    'engines.apiKeyLabel': 'API Key',
    'engines.keyPhGemini': 'AIza... or env:GEMINI_API_KEY',
    'engines.keyPhClaude': 'sk-ant-... or env:ANTHROPIC_API_KEY',
    'engines.keyPhOpenai': 'sk-... or env:OPENAI_API_KEY',
    'engines.keyPhOllama': 'Optional for local Ollama',
    'engines.modelFormLabel': 'Model',
    'engines.modelHint': '— select a preset or type a custom name',
    'engines.modelPlaceholder': 'model-name',
    'engines.saveBtn': 'Save',
    'engines.saving': 'Saving…',
    'engines.errIdRequired': 'ID is required (e.g. gemini-flash).',
    'engines.errIdExists': 'ID "{id}" already exists. Choose a different ID.',
    'engines.savedMsg': '✓ Engine "{id}" saved',
    'engines.deletedMsg': '✓ Engine "{id}" deleted',
    'engines.deleteTarget': 'engine "{id}"',

    // Settings — Hotkeys
    'hotkeys.desc': 'Global shortcut to show/hide this overlay from anywhere on your system.',
    'hotkeys.label': 'Trigger hotkey',
    'hotkeys.changeBtn': 'Change',
    'hotkeys.cancelBtn': 'Cancel',
    'hotkeys.recordingPrompt': 'Press your key combination…',
    'hotkeys.recordingEsc': '(Esc to cancel)',
    'hotkeys.howText': 'Press the hotkey anywhere → overlay opens, clipboard is read automatically.',
    'hotkeys.savedMsg': '✓ Hotkey saved: {hotkey}',

    // Settings — Appearance
    'appearance.desc': 'Customize language, theme palette, transparency, and background wallpaper.',
    'appearance.languageLabel': 'Language',
    'appearance.colorThemeLabel': 'Color Theme',
    'appearance.darkGroup': 'Dark',
    'appearance.lightGroup': 'Light',
    'appearance.transparencyLabel': 'Transparency & Frosted Glass (Ghostty Style)',
    'appearance.bgOpacity': 'Background Opacity',
    'appearance.wallpaperBlur': 'Wallpaper Blur',
    'appearance.wallpaperLabel': 'Background Wallpaper',
    'appearance.removeBg': '✕ Remove',
    'appearance.uploadImg': '🖼 Upload Image…',
    'appearance.urlPlaceholder': 'Or paste image URL (https://…)',
    'appearance.applyBtn': 'Apply',
    'appearance.presetsLabel': 'Presets:',
    'appearance.presetNone': 'None',

    // Settings — Backup
    'backup.desc': 'Export or import your prompt recipes.',
    'backup.exportLabel': 'Export Data',
    'backup.exportHint': 'Download all your prompt recipes as a JSON backup file.',
    'backup.exportBtn': 'Export to JSON',
    'backup.exporting': 'Exporting...',
    'backup.exportSuccess': '✓ Export successful!',
    'backup.exportFailed': '❌ Export failed: {err}',
    'backup.importLabel': 'Import Data',
    'backup.importHint': 'Import prompt recipes from a JSON backup file.',
    'backup.chooseFile': 'Choose File',
    'backup.noFile': 'No file selected',
    'backup.importBtn': 'Import Data',
    'backup.importing': 'Importing...',
    'backup.importSuccess': '✓ Import successful!',
    'backup.importCount': '✓ Imported {count} recipe(s)',
    'backup.importFailed': '❌ Import failed: {err}',
    'backup.readFailed': '❌ Failed to read selected file',

    // Settings — About
    'about.version': 'v0.2.0 — Command Palette Edition',
    'about.desc': 'A keyboard-first AI Command Palette overlay for running single & chained prompt recipes against clipboard content — right from any app, without switching windows.',
    'about.feature1': 'Keyboard-first Command Palette UX (↑↓ navigate, ↵ run, Tab edit)',
    'about.feature2': 'Reads clipboard automatically on global hotkey trigger',
    'about.feature3': 'Multi-step LCEL Prompt Chains & real-time streaming',
    'about.feature4': 'Supports Google Gemini, OpenAI, Claude & local Ollama',
    'about.feature5': 'Local-first SQLite storage — privacy-focused',
    'about.builtWith': 'Built with',

    // ── Footer Bar ──
    'footer.ready': 'Promptly Ready',
    'footer.pipelineMode': 'Pipeline ({count} steps)',
    'footer.selectPrompt': 'Select a recipe or command',
    'footer.streaming': 'Streaming Response • {engine}',
    'footer.editing': 'Editing: {name}',
    'footer.creating': 'Creating New Recipe',
    'footer.history': 'Execution History',
    'footer.settings': 'Promptly Settings',
    'footer.scNavigate': 'Navigate',
    'footer.scRun': 'Run',
    'footer.scContext': 'Context',
    'footer.scEdit': 'Edit',
    'footer.scClose': 'Close',
    'footer.scFollowup': 'Follow-up',
    'footer.scCopy': 'Copy',
    'footer.scBack': 'Back',
    'footer.scCancel': 'Cancel',
    'footer.scClick': 'Click',
    'footer.scExpand': 'Expand',

    // ── Delete Modal ──
    'modal.deletePrefix': 'Delete ',
    'modal.deleteSuffix': '?',
    'modal.cancel': 'Cancel',
    'modal.delete': 'Delete',
  },

  vi: {
    // ── Header / Omnibar ──
    'header.backTitle': 'Quay lại bảng lệnh (Esc)',
    'header.logoTitle': 'Bảng lệnh Promptly',
    'header.searchPlaceholder': 'Tìm công thức hoặc lệnh… (↑↓ di chuyển, ↵ chạy)',
    'header.searchClearTitle': 'Xóa tìm kiếm (Esc)',
    'header.contextPillTitle': 'Bật/tắt khung nhập văn bản / Clipboard (Tab)',
    'header.contextEmptyShort': '📋 Trống',
    'header.contextNoContext': '📋 Chưa có nội dung',
    'header.contextWordsShort': '📋 {count} từ',
    'header.newRecipeTitle': 'Công thức mới (⌘N)',
    'header.historyTitle': 'Lịch sử chạy (⌘Y)',
    'header.settingsTitle': 'Cài đặt (⌘,)',
    'header.closeTitle': 'Đóng (Esc)',

    // ── Breadcrumbs ──
    'breadcrumb.response': 'Kết quả',
    'breadcrumb.editRecipe': 'Sửa công thức',
    'breadcrumb.newRecipe': 'Công thức mới',
    'breadcrumb.history': 'Lịch sử chạy',
    'breadcrumb.settings': 'Cài đặt',

    // ── Context Strip & Drawer ──
    'context.stripTitle': 'Nhấn hoặc bấm Tab để chỉnh sửa văn bản đầu vào',
    'context.label': 'VĂN BẢN',
    'context.emptySnippet': 'Chưa có văn bản từ clipboard — nhấn Tab hoặc bấm vào đây để nhập…',
    'context.metaMulti': '{lines} dòng • {words} từ',
    'context.metaSingle': '{words} từ',
    'context.editBtn': 'Sửa văn bản ▾',
    'context.hideBtn': 'Ẩn văn bản ▴',
    'context.selectInstruction': 'Chọn một công thức để xem hướng dẫn…',
    'context.noInstructions': 'Không có hướng dẫn',
    'context.pipelineSummary': '🔗 Chuỗi xử lý ({count} bước):',
    'context.inputPlaceholder': 'Dán hoặc nhập văn bản/mã nguồn cho {{selection}} tại đây… (Nhấn ⌘+Enter hoặc bấm Gửi để chạy)',
    'context.runTitle': 'Chạy công thức (↵)',

    // ── Command Palette Groups & Recipe List ──
    'palette.recipesTitle': 'Công thức',
    'palette.recipesHint': 'Kéo ⠿ để sắp xếp • Nhấp đúp hoặc ↵ để chạy',
    'palette.quickActionsTitle': 'Thao tác nhanh',
    'palette.noRecipes': 'Chưa có công thức nào. Nhấn <strong>⌘N</strong> để tạo mới.',
    'palette.noMatches': 'Không tìm thấy công thức hoặc lệnh phù hợp với "{query}".',
    'palette.chainBadgeTitle': 'Chuỗi xử lý nhiều bước',
    'palette.chainSteps': '🔗 {count} bước',
    'palette.dragTitle': 'Kéo để sắp xếp lại',
    'palette.editRecipeTitle': 'Sửa công thức (⌘E)',
    'palette.deleteRecipeTitle': 'Xóa công thức',
    'palette.runHintTitle': 'Nhấn hoặc bấm Enter để chạy',
    'palette.runHint': '↵ Chạy',

    // ── Quick Actions ──
    'qa.newRecipe.name': 'Tạo công thức mới',
    'qa.newRecipe.desc': 'Tạo mẫu prompt đơn hoặc chuỗi xử lý nhiều bước LCEL',
    'qa.editContext.name': 'Chỉnh sửa văn bản / Clipboard',
    'qa.editContext.desc': 'Mở rộng hoặc chỉnh sửa văn bản đưa vào {{selection}}',
    'qa.history.name': 'Xem lịch sử chạy',
    'qa.history.desc': 'Xem lại các lần chạy trước và cuộc hội thoại nhiều lượt',
    'qa.settings.name': 'AI Engine & Cài đặt',
    'qa.settings.desc': 'Cấu hình khóa API, mô hình, phím tắt toàn cục và sao lưu',
    'qa.appearance.name': 'Giao diện, độ mờ & hình nền',
    'qa.appearance.desc': 'Chuyển đổi Catppuccin, Tokyo Night, Rosé Pine, Dracula, hình nền và độ mờ',
    'qa.nextTheme.name': 'Đổi bảng màu tiếp theo',
    'qa.nextTheme.desc': 'Chuyển nhanh qua các bảng màu giao diện có sẵn',
    'qa.switchLang.name': 'Đổi ngôn ngữ (Tiếng Việt / EN)',
    'qa.switchLang.desc': 'Chuyển đổi ngôn ngữ giao diện giữa Tiếng Việt và Tiếng Anh',

    // ── Params ──
    'param.tone.label': 'Phong cách',
    'param.tone.professional': 'Chuyên nghiệp',
    'param.tone.casual': 'Thân thiện',
    'param.tone.concise': 'Ngắn gọn',
    'param.length.label': 'Độ dài',
    'param.length.short': 'Ngắn',
    'param.length.medium': 'Trung bình',
    'param.length.long': 'Chi tiết',
    'param.complexity.label': 'Độ phức tạp',
    'param.complexity.simple': 'Đơn giản',
    'param.complexity.normal': 'Bình thường',
    'param.complexity.technical': 'Chuyên sâu',

    // ── Output View ──
    'output.title': 'Kết quả',
    'output.backBtn': '← Quay lại bảng lệnh (Esc)',
    'output.copy': 'Sao chép',
    'output.copied': '✓ Đã chép',
    'output.moreFormatsTitle': 'Định dạng khác',
    'output.fmtText': 'Văn bản thuần',
    'output.fmtHtml': 'HTML',
    'output.fmtWithPrompt': 'Kèm prompt',
    'output.copyInputPrefix': 'Đầu vào:',
    'output.followupPlaceholder': 'Hỏi tiếp… (Nhấn Enter để gửi)',
    'output.sendTitle': 'Gửi',
    'output.thinking': 'Đang suy nghĩ với <strong>{engine}</strong>…',
    'output.errorPrefix': 'Lỗi:',
    'output.execErrorPrefix': 'Lỗi khi chạy công thức:',
    'output.wordsCount': '{count} từ',
    'output.done': 'Hoàn tất',
    'output.stepLabel': 'Bước {num}',
    'output.stepRunning': 'Đang chạy...',
    'output.stepWaiting': 'Đang chờ',
    'output.stepDone': 'Xong',
    'output.stepCopy': 'Chép bước',
    'output.stepCopyTitle': 'Sao chép kết quả bước này',
    'output.stepGenerating': 'Đang tạo phản hồi...',
    'output.stepWaitingPrev': 'Đang chờ bước trước...',
    'output.pipelineDone': 'Đã hoàn thành tất cả các bước',
    'output.pipelineCombinedHeader': '### 📍 Bước {num}: {name}',

    // ── Recipe Form ──
    'form.newTitle': 'Công thức mới',
    'form.editTitle': 'Chỉnh sửa công thức',
    'form.cancelBtn': '✕ Hủy (Esc)',
    'form.nameLabel': 'Tên công thức',
    'form.namePlaceholder': 'VD: Sửa lỗi chuyên sâu',
    'form.descLabel': 'Mô tả',
    'form.descPlaceholder': 'Mô tả ngắn hiển thị trong danh sách lệnh',
    'form.typeLabel': 'Loại công thức',
    'form.typeSingle': '📝 Prompt đơn',
    'form.typeChain': '🔗 Chuỗi Prompt (Pipeline)',
    'form.templateLabel': 'Mẫu Prompt',
    'form.templateHint': '— dùng {{selection}} cho văn bản từ clipboard',
    'form.templatePlaceholder': 'Tóm tắt ngắn gọn đoạn văn bản sau:\n\n{{selection}}',
    'form.engineLabel': 'AI Engine',
    'form.engineDefault': 'Mặc định (gemini)',
    'form.paramsLabel': 'Tham số tùy chọn',
    'form.paramTone': 'Phong cách / Giọng điệu',
    'form.paramLength': 'Độ dài',
    'form.paramComplexity': 'Độ phức tạp',
    'form.chainTitle': 'Các bước trong chuỗi',
    'form.chainHint': '— Chạy tuần tự các bước LCEL, truyền kết quả bước trước sang bước sau',
    'form.addStepBtn': '+ Thêm bước',
    'form.stepBadge': 'Bước {num}',
    'form.stepNamePlaceholder': 'Tên bước (VD: Phân tích lỗi)',
    'form.stepMoveUp': 'Di chuyển lên',
    'form.stepMoveDown': 'Di chuyển xuống',
    'form.stepDelete': 'Xóa bước',
    'form.stepTemplatePlaceholder': 'Mẫu prompt cho Bước {num}...',
    'form.stepInsertVar': 'Chèn biến:',
    'form.stepEngineProvider': 'Engine / Nhà cung cấp',
    'form.stepEngineInherit': 'Mặc định (Kế thừa từ công thức)',
    'form.stepConfiguredEngines': 'Engine đã cấu hình',
    'form.stepDirectProviders': 'Nhà cung cấp trực tiếp',
    'form.stepModelOverride': 'Ghi đè Model (Tùy chọn)',
    'form.stepModelPlaceholder': 'VD: gpt-4o, gemini-2.5-pro',
    'form.stepOutputKey': 'Khóa đầu ra',
    'form.stepOutputKeyPlaceholder': 'VD: diagnosis, result',
    'form.defaultStep1Name': 'Bước 1: Phân tích lỗi',
    'form.defaultStep1Template': 'Phân tích các lỗi logic và bug trong:\n\n{{selection}}',
    'form.defaultStep2Name': 'Bước 2: Viết code fix & test',
    'form.defaultStep2Template': 'Dựa trên phân tích sau:\n\n{{diagnosis}}\n\nHãy viết code đã sửa và bộ unit tests:',
    'form.defaultNewStepName': 'Bước {num}',
    'form.defaultNewStepTpl1': 'Phân tích: {{selection}}',
    'form.defaultNewStepTplN': 'Xử lý kết quả: {{step_{prev}_out}}',
    'form.saveRecipe': 'Lưu công thức',
    'form.saveChanges': 'Lưu thay đổi',
    'form.saving': 'Đang lưu…',
    'form.errNameRequired': 'Vui lòng nhập tên công thức',
    'form.errTemplateRequired': 'Vui lòng nhập mẫu prompt',
    'form.errMinStep': 'Chuỗi xử lý phải có ít nhất 1 bước.',
    'form.errStepTemplateEmpty': 'Mẫu prompt của Bước {num} không được để trống.',

    // ── History View ──
    'history.title': 'Lịch sử',
    'history.clearAll': 'Xóa tất cả',
    'history.clearConfirm': 'Chắc chắn?',
    'history.closeBtn': '✕ Đóng (Esc)',
    'history.loading': 'Đang tải…',
    'history.empty': 'Chưa có lịch sử chạy nào.',
    'history.noResponse': '(không có phản hồi)',
    'history.promptSent': 'Prompt đã gửi',
    'history.response': 'Phản hồi',
    'history.copyResponseTitle': 'Sao chép phản hồi',
    'history.emptyResponse': '(trống)',
    'history.conversation': 'Cuộc hội thoại',
    'history.turnsCount': '{count} lượt',
    'history.turnInitial': 'Ban đầu',
    'history.turnFollowup': 'Hỏi tiếp {num}',
    'history.errorPrefix': 'Lỗi: {err}',

    // ── Relative Time ──
    'time.justNow': 'vừa xong',
    'time.minsAgo': '{n} phút trước',
    'time.hrsAgo': '{n} giờ trước',
    'time.daysAgo': '{n} ngày trước',

    // ── Settings View ──
    'settings.title': 'Cài đặt',
    'settings.closeBtn': '✕ Đóng (Esc)',
    'settings.tabEngines': 'AI Engine',
    'settings.tabHotkeys': 'Phím tắt',
    'settings.tabAppearance': 'Giao diện',
    'settings.tabBackup': 'Sao lưu',
    'settings.tabAbout': 'Giới thiệu',

    // Settings — Engines
    'engines.desc': 'Cấu hình khóa API và mô hình cho các AI Engine.',
    'engines.addBtn': '+ Thêm Engine',
    'engines.empty': 'Chưa có engine nào được cấu hình.',
    'engines.configured': 'Đã cấu hình',
    'engines.notSet': 'Chưa thiết lập',
    'engines.edit': 'Sửa',
    'engines.deleteTitle': 'Xóa',
    'engines.keyLabel': 'Khóa:',
    'engines.local': 'Nội bộ',
    'engines.modelLabel': 'Mô hình:',
    'engines.newTitle': 'Thêm Engine mới',
    'engines.editTitle': 'Chỉnh sửa — {id}',
    'engines.idLabel': 'ID',
    'engines.idHint': '— mã định danh duy nhất, VD: gemini-flash',
    'engines.idPlaceholder': 'VD: gemini-flash',
    'engines.providerLabel': 'Nhà cung cấp',
    'engines.providerOllama': 'Ollama (Nội bộ)',
    'engines.displayNameLabel': 'Tên hiển thị',
    'engines.displayNameHint': '— hiển thị ở tiêu đề phản hồi',
    'engines.displayNamePlaceholder': 'VD: Gemini Flash',
    'engines.apiKeyLabel': 'Khóa API',
    'engines.keyPhGemini': 'AIza... hoặc env:GEMINI_API_KEY',
    'engines.keyPhClaude': 'sk-ant-... hoặc env:ANTHROPIC_API_KEY',
    'engines.keyPhOpenai': 'sk-... hoặc env:OPENAI_API_KEY',
    'engines.keyPhOllama': 'Không bắt buộc cho Ollama nội bộ',
    'engines.modelFormLabel': 'Mô hình',
    'engines.modelHint': '— chọn gợi ý hoặc nhập tên tùy chỉnh',
    'engines.modelPlaceholder': 'tên-mô-hình',
    'engines.saveBtn': 'Lưu',
    'engines.saving': 'Đang lưu…',
    'engines.errIdRequired': 'Vui lòng nhập ID (VD: gemini-flash).',
    'engines.errIdExists': 'ID "{id}" đã tồn tại. Vui lòng chọn ID khác.',
    'engines.savedMsg': '✓ Đã lưu Engine "{id}"',
    'engines.deletedMsg': '✓ Đã xóa Engine "{id}"',
    'engines.deleteTarget': 'engine "{id}"',

    // Settings — Hotkeys
    'hotkeys.desc': 'Phím tắt toàn cục để bật/tắt cửa sổ Promptly từ bất kỳ ứng dụng nào.',
    'hotkeys.label': 'Phím tắt kích hoạt',
    'hotkeys.changeBtn': 'Thay đổi',
    'hotkeys.cancelBtn': 'Hủy',
    'hotkeys.recordingPrompt': 'Nhấn tổ hợp phím mong muốn…',
    'hotkeys.recordingEsc': '(Nhấn Esc để hủy)',
    'hotkeys.howText': 'Nhấn phím tắt ở bất kỳ đâu → cửa sổ mở lên và tự động đọc nội dung clipboard.',
    'hotkeys.savedMsg': '✓ Đã lưu phím tắt: {hotkey}',

    // Settings — Appearance
    'appearance.desc': 'Tùy chỉnh ngôn ngữ, bảng màu giao diện, độ trong suốt và hình nền.',
    'appearance.languageLabel': 'Ngôn ngữ',
    'appearance.colorThemeLabel': 'Bảng màu giao diện',
    'appearance.darkGroup': 'Tối',
    'appearance.lightGroup': 'Sáng',
    'appearance.transparencyLabel': 'Độ trong suốt & Kính mờ (Phong cách Ghostty)',
    'appearance.bgOpacity': 'Độ mờ nền',
    'appearance.wallpaperBlur': 'Độ nhòe hình nền',
    'appearance.wallpaperLabel': 'Hình nền tùy chỉnh',
    'appearance.removeBg': '✕ Gỡ bỏ',
    'appearance.uploadImg': '🖼 Tải ảnh lên…',
    'appearance.urlPlaceholder': 'Hoặc dán đường dẫn ảnh (https://…)',
    'appearance.applyBtn': 'Áp dụng',
    'appearance.presetsLabel': 'Mẫu có sẵn:',
    'appearance.presetNone': 'Không có',

    // Settings — Backup
    'backup.desc': 'Xuất hoặc nhập danh sách công thức prompt của bạn.',
    'backup.exportLabel': 'Xuất dữ liệu',
    'backup.exportHint': 'Tải xuống toàn bộ công thức prompt dưới dạng tệp sao lưu JSON.',
    'backup.exportBtn': 'Xuất tệp JSON',
    'backup.exporting': 'Đang xuất...',
    'backup.exportSuccess': '✓ Xuất dữ liệu thành công!',
    'backup.exportFailed': '❌ Xuất dữ liệu thất bại: {err}',
    'backup.importLabel': 'Nhập dữ liệu',
    'backup.importHint': 'Nhập các công thức prompt từ tệp sao lưu JSON.',
    'backup.chooseFile': 'Chọn tệp',
    'backup.noFile': 'Chưa chọn tệp',
    'backup.importBtn': 'Nhập dữ liệu',
    'backup.importing': 'Đang nhập...',
    'backup.importSuccess': '✓ Nhập dữ liệu thành công!',
    'backup.importCount': '✓ Đã nhập {count} công thức',
    'backup.importFailed': '❌ Nhập dữ liệu thất bại: {err}',
    'backup.readFailed': '❌ Không thể đọc tệp đã chọn',

    // Settings — About
    'about.version': 'v0.2.0 — Phiên bản Command Palette',
    'about.desc': 'Công cụ bảng lệnh AI ưu tiên bàn phím để chạy các công thức prompt đơn và chuỗi đa bước trên nội dung clipboard — ngay từ bất kỳ ứng dụng nào mà không cần chuyển cửa sổ.',
    'about.feature1': 'Trải nghiệm bảng lệnh ưu tiên bàn phím (↑↓ chọn, ↵ chạy, Tab sửa)',
    'about.feature2': 'Tự động đọc clipboard khi kích hoạt bằng phím tắt toàn cục',
    'about.feature3': 'Chuỗi Prompt đa bước LCEL & phản hồi trực tiếp theo thời gian thực',
    'about.feature4': 'Hỗ trợ Google Gemini, OpenAI, Claude & Ollama chạy nội bộ',
    'about.feature5': 'Lưu trữ SQLite cục bộ — tối ưu quyền riêng tư',
    'about.builtWith': 'Xây dựng bằng',

    // ── Footer Bar ──
    'footer.ready': 'Promptly sẵn sàng',
    'footer.pipelineMode': 'Chuỗi ({count} bước)',
    'footer.selectPrompt': 'Chọn một công thức hoặc lệnh',
    'footer.streaming': 'Đang nhận phản hồi • {engine}',
    'footer.editing': 'Đang sửa: {name}',
    'footer.creating': 'Tạo công thức mới',
    'footer.history': 'Lịch sử thực thi',
    'footer.settings': 'Cài đặt Promptly',
    'footer.scNavigate': 'Di chuyển',
    'footer.scRun': 'Chạy',
    'footer.scContext': 'Văn bản',
    'footer.scEdit': 'Sửa',
    'footer.scClose': 'Đóng',
    'footer.scFollowup': 'Hỏi tiếp',
    'footer.scCopy': 'Chép',
    'footer.scBack': 'Quay lại',
    'footer.scCancel': 'Hủy',
    'footer.scClick': 'Nhấn',
    'footer.scExpand': 'Mở rộng',

    // ── Delete Modal ──
    'modal.deletePrefix': 'Xóa ',
    'modal.deleteSuffix': '?',
    'modal.cancel': 'Hủy',
    'modal.delete': 'Xóa',
  },
};

export function normalizeLang(lang) {
  if (!lang || typeof lang !== 'string') return null;
  const lower = lang.trim().toLowerCase();
  if (lower === 'vi' || lower.startsWith('vi-') || lower.startsWith('vi_')) return 'vi';
  if (lower === 'en' || lower.startsWith('en-') || lower.startsWith('en_')) return 'en';
  return null;
}

export function detectInitialLang() {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = normalizeLang(localStorage.getItem(LANG_STORAGE_KEY));
      if (saved) return saved;
    }
  } catch (_) {}

  try {
    if (typeof navigator !== 'undefined' && navigator.language) {
      const detected = normalizeLang(navigator.language);
      if (detected) return detected;
    }
  } catch (_) {}

  return 'en';
}

let currentLang = detectInitialLang();

export function getLang() {
  return currentLang;
}

export function setLang(lang, { persist = true } = {}) {
  const normalized = normalizeLang(lang) || 'en';
  currentLang = normalized;
  if (persist) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LANG_STORAGE_KEY, normalized);
      }
    } catch (_) {}
  }
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = normalized;
  }
  return currentLang;
}

export function t(key, params = null) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  let str = Object.prototype.hasOwnProperty.call(dict, key)
    ? dict[key]
    : (Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key) ? TRANSLATIONS.en[key] : key);

  if (params && typeof params === 'object') {
    for (const [k, v] of Object.entries(params)) {
      str = str.replaceAll(`{${k}}`, String(v ?? ''));
    }
  }
  return str;
}

export function applyTranslations(root = typeof document !== 'undefined' ? document : null) {
  if (!root) return;

  root.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  root.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (key) el.setAttribute('title', t(key));
  });

  root.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria-label');
    if (key) el.setAttribute('aria-label', t(key));
  });
}
