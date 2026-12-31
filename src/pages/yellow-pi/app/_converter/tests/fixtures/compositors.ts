import type { InputFile } from '../../src/core/types';

// Keep browser fixtures independent of the application parser/module graph.
const textFile = (name: string, text: string): InputFile => ({
  id: name,
  name,
  bytes: new TextEncoder().encode(text),
});
export const hyprland = textFile(
  'Harbor.lua',
  `-- Literal colors; no Lua evaluation
local palette = { base = "#18212b", blue = "#80aadd", violet = "#b69cd8" }
hl.config({
    general = { col = { active_border = { colors = { palette.blue, palette.violet }, angle = 45 }, inactive_border = "rgba(485563aa)" } },
    decoration = { shadow = { color = 0x70000000 } },
    misc = { background_color = palette.base },
    group = { groupbar = { text_color = "#e4eaf0" } },
})
`,
);
export const labwc = textFile(
  'Harbor.themerc',
  `# Native Labwc colors
window.*.border.color: #485563
window.active.border.color: #80aadd
window.*.title.bg: Gradient SplitVertical
window.*.title.bg.color: #24313f
window.*.title.bg.colorTo: #18212b
window.active.label.text.color: #e4eaf0
window.inactive.label.text.color: #a8b3bf
menu.items.bg.color: #18212b
menu.items.text.color: #e4eaf0
menu.items.active.bg.color: #80aadd
menu.items.active.text.color: #18212b
window.active.button.close.unpressed.image.color: #d86767
osd.window-switcher.preview.border.color: #18212b, #80aadd, #18212b
`,
);
export const mango = textFile(
  'Harbor-mango.conf',
  `# Mango RGBA colors
rootcolor=0x18212bff
focuscolor=0x80aaddff
bordercolor=0x485563ff
urgentcolor=0xd86767ff
shadowscolor=0x00000070
jump_label_decorate_bg_color=0x24313fff
jump_label_decorate_fg_color=0xe4eaf0ff
jump_label_decorate_focus_bg_color=0x80aaddff
jump_label_decorate_focus_fg_color=0x18212bff
`,
);
export const niri = textFile(
  'Harbor.kdl',
  `// Global Niri colors
layout {
    background-color "#18212b"
    focus-ring {
        active-gradient from="#80aadd" to="#b69cd8" angle=45 relative-to="workspace-view" in="oklch shorter hue"
        inactive-color "#485563aa"
        urgent-color "#d86767"
    }
    shadow { color "#00000070"; }
    tab-indicator { active-color "#80aadd"; }
}
`,
);
export const sway = textFile(
  'Harbor-sway.conf',
  `# Harbor — Sway colors
set $base #18212b
set $blue #80aadd
set $text #e4eaf0
client.focused $blue $blue $base #b69cd8 $blue
client.focused_inactive #485563 #24313f $text
client.unfocused #485563 $base #a8b3bf
client.urgent #d86767 #d86767 $base
output * background $base solid_color
bar main {
  colors {
    background $base
    statusline $text
    focused_workspace $blue $blue $base
  }
  status_command date
}
`,
);
export const scroll = textFile(
  'Harbor-scroll.conf',
  `# Harbor — Scroll colors
${new TextDecoder().decode(sway.bytes).split('\n').slice(1).join('\n')}
client.selected #82b580 #24313f #e4eaf0
client.selected_focused #82b580 #82b580 #18212b
client.pinned #b69cd8 #24313f #e4eaf0
jump_labels_color #e4eaf0
jump_labels_background #18212be0
workspace_labels_color #e4eaf0
workspace_labels_background #24313f
default_decoration shadow true shadow_color #00000070 dim true dim_color #00000040
`,
);
export const umbriel = textFile(
  'Harbor-umbriel.toml',
  `# Harbor — Umbriel colors
[colors]
background = "#18212b"
text_primary = "#e4eaf0"
text_muted = "#a8b3bf"
accent_primary = "#80aadd"
accent_secondary = "#b69cd8"
warning = "#dfbc6b"
error = "#d86767"
backdrop = "#111820"
shadow = "#00000070"
insert_hint = "#80aadd80"
[colors.border]
focused = "#80aadd"
unfocused = "#485563"
scratchpad_focused = "#b69cd8"
[colors.overview]
background_tint = "#18212b60"
workspace_background = "#24313f90"
badge = "#80aadd"
`,
);
export const compositorFixtures = { hyprland, labwc, mango, niri, sway, scroll, umbriel };
