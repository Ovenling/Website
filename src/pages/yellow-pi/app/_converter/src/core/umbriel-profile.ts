import type { CompositorSpec } from './compositor-profile';

// Umbriel 5678f16, examples/config.toml and docs.noctalia.dev/umbriel/appearance/.
export const UMBRIEL_SPEC = {
  'colors.background': ['#141419', 'surface'],
  'colors.text_primary': ['#e8e8ea', 'text'],
  'colors.text_muted': ['#8a8a92', 'muted'],
  'colors.accent_primary': ['#7aa3ff', 'activeBorder'],
  'colors.accent_secondary': ['#f5c96b', 'accent'],
  'colors.warning': ['#f5c96b', 'warning'],
  'colors.error': ['#ff6b6b', 'urgent'],
  'colors.insert_hint': ['#7fc8ff80', 'overlay'],
  'colors.backdrop': ['#000000', 'desktop'],
  'colors.shadow': ['#0000007f', 'shadow'],
  'colors.border.focused': ['#7aa3ff', 'activeBorder'],
  'colors.border.unfocused': ['#292933', 'inactiveBorder'],
  'colors.border.scratchpad_focused': ['#e5c07b', 'accent'],
  'colors.border.scratchpad_unfocused': ['#5c4a2a', 'inactiveBorder'],
  'colors.border.outer': ['#1a1a1f', 'inactiveBorder'],
  'colors.overview.background_tint': ['#10101430', 'surfaceTint'],
  'colors.overview.workspace_background': ['#00000044', 'shadow'],
  'colors.overview.badge': ['#7aa3ff', 'activeBorder'],
} satisfies CompositorSpec;

export const UMBRIEL_LABELS: Record<keyof typeof UMBRIEL_SPEC, string> = {
  'colors.background': 'Panel background',
  'colors.text_primary': 'Primary text',
  'colors.text_muted': 'Muted text',
  'colors.accent_primary': 'Primary accent',
  'colors.accent_secondary': 'Secondary accent',
  'colors.warning': 'Warning text',
  'colors.error': 'Error text',
  'colors.insert_hint': 'Insertion hint',
  'colors.backdrop': 'Fullscreen backdrop',
  'colors.shadow': 'Window shadow',
  'colors.border.focused': 'Focused window border',
  'colors.border.unfocused': 'Unfocused window border',
  'colors.border.scratchpad_focused': 'Focused scratchpad border',
  'colors.border.scratchpad_unfocused': 'Unfocused scratchpad border',
  'colors.border.outer': 'Outer window border',
  'colors.overview.background_tint': 'Overview tint',
  'colors.overview.workspace_background': 'Overview workspace background',
  'colors.overview.badge': 'Overview badge',
};
