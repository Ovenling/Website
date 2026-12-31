import type { QtRole } from './qt-profile';

// Interface roles are separate from Blender's axis and syntax palette colors.
export const BLENDER_QT: Partial<Record<QtRole, string>> = {
  Window: 'properties.space.back',
  WindowText: 'properties.space.text',
  Base: 'outliner.space.back',
  Text: 'outliner.space.text',
  Button: 'user_interface.wcol_regular.inner',
  ButtonText: 'user_interface.wcol_regular.text',
  Highlight: 'outliner.active',
  HighlightedText: 'outliner.space.text_hi',
  Accent: 'user_interface.wcol_regular.inner_sel',
  AlternateBase: 'user_interface.panel_back',
  PlaceholderText: 'user_interface.wcol_tab.text',
  ToolTipBase: 'user_interface.wcol_tooltip.inner',
  ToolTipText: 'user_interface.wcol_tooltip.text',
  Mid: 'user_interface.wcol_regular.outline',
  Dark: 'user_interface.editor_border',
};
