local palette = { bg = "#171a24", fg = "#d8deef", accent = "#9dc7ff" }
local hi = vim.api.nvim_set_hl
vim.cmd("highlight clear")
vim.o.background = "dark"
vim.g.colors_name = "Harbor"
hi(0, "Normal", { fg = palette.fg, bg = palette.bg })
hi(0, "Comment", { fg = "#8392ad", italic = true })
hi(0, "Function", { fg = palette.accent, bold = true })
hi(0, "Visual", { fg = "#ffffff", bg = "#34527e" })
hi(0, "DiagnosticUnderlineError", { sp = "#ff8080", undercurl = true })
hi(0, "@function", { link = "Function" })
vim.g.terminal_color_0 = "#171a24"
vim.g.terminal_color_4 = "#9dc7ff"
