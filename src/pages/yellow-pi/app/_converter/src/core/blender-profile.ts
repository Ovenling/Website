import schema from './blender-schema.json' with { type: 'json' };
import { composite, contrast, mix, quantize, rgba, toHex } from './color';
import { qtTemplate } from './qt-profile';
import {
  TEXT_CONTRAST_TARGET,
  fail,
  type BlenderOptions,
  type Color,
  type ContrastCheck,
  type NativeTheme,
  type Value,
} from './types';

interface BlenderSchema {
  version: string;
  hash: string;
  nodes: Record<string, { type: string; collections: Record<string, number> }>;
  fields: Record<string, { channels: number; label: string; default: string }>;
  settings: Record<
    string,
    { type: string; value: number | string | boolean; min?: number; max?: number; items?: string[] }
  >;
}
// Generated from the installed Blender RNA API by scripts/blender-schema.py.
export const BLENDER_SCHEMA: BlenderSchema = schema;
export const BLENDER_KEYS = Object.keys(BLENDER_SCHEMA.fields);
export const BLENDER_WIDGETS = Object.keys(BLENDER_SCHEMA.nodes).filter(
  (key) => BLENDER_SCHEMA.nodes[key].type === 'ThemeWidgetColors',
);

export function blenderColor(key: string, input: string, editing = false): Color {
  const definition = BLENDER_SCHEMA.fields[key];
  if (!definition) fail('BLENDER_COLOR', 'Unknown Blender theme color.');
  const value = input.trim();
  let channels: number[];
  if (/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(value))
    channels = value
      .slice(1)
      .match(/../g)!
      .map((c) => parseInt(c, 16) / 255);
  else if (
    !editing &&
    /^(?:[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?:\s+[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?){2,3}$/i.test(
      value,
    )
  )
    channels = value.split(/\s+/).map(Number);
  else fail('BLENDER_COLOR', 'Use #RRGGBB or #RRGGBBAA for a Blender color.');
  if (channels.some((n) => !Number.isFinite(n) || n < 0 || n > 1))
    fail('BLENDER_COLOR', 'Blender color components must be between zero and one.');
  if (editing && definition.channels === 3 && channels[3] !== undefined && channels[3] !== 1)
    fail('BLENDER_COLOR', 'This Blender color has no alpha channel.');
  // Blender's XML reader truncates RGB fields and retains the default alpha if
  // a three-component value is supplied for an RGBA field. Typed edits use opaque RGB.
  const alpha =
    definition.channels === 3
      ? 1
      : (channels[3] ?? (editing ? 1 : parseInt(definition.default.slice(7), 16) / 255));
  return rgba(channels[0], channels[1], channels[2], alpha);
}
export function blenderColorText(key: string, color: Color): string {
  const rgb = toHex({ ...color, a: 1 });
  return BLENDER_SCHEMA.fields[key].channels === 4
    ? rgb +
        Math.round(color.a * 255)
          .toString(16)
          .padStart(2, '0')
          .toUpperCase()
    : rgb;
}
export function blenderDefaults(): Record<string, Value> {
  return Object.fromEntries(
    BLENDER_KEYS.map((key) => [
      key,
      {
        color: blenderColor(key, BLENDER_SCHEMA.fields[key].default),
        origin: 'inherited',
        sourcePaths: [],
        rule: `blender.${BLENDER_SCHEMA.version}.default.${key}`,
      },
    ]),
  );
}
export const blenderDefaultOptions = (): BlenderOptions => ({
  settings: Object.fromEntries(
    Object.entries(BLENDER_SCHEMA.settings).map(([key, value]) => [key, value.value]),
  ),
});
const words = (text: string) => text.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
export function blenderLabel(key: string): string | undefined {
  if (!Object.hasOwn(BLENDER_SCHEMA.fields, key)) return undefined;
  const parent = key
    .slice(0, key.lastIndexOf('.'))
    .replace(/^user_interface\.wcol_/, '')
    .replace(/\.space(?:\.gradients)?$/, '')
    .replace(/\.(\d+)$/, (_, i) => ` ${Number(i) + 1}`);
  return `${words(parent.replace(/\./g, ' '))} ${BLENDER_SCHEMA.fields[key].label.toLowerCase()}`;
}

// Native Blender roles exported through the converter's shared terminal palette.
export const BLENDER_TERMINAL: Record<string, string> = {
  'primary.background': 'properties.space.back',
  'primary.foreground': 'properties.space.text',
  'primary.dim_foreground': 'user_interface.wcol_tab.text',
  'selection.background': 'outliner.active',
  'selection.text': 'outliner.space.text_hi',
  'cursor.cursor': 'user_interface.widget_text_cursor',
  'cursor.text': 'user_interface.wcol_text.inner',
  'footer_bar.background': 'statusbar.space.header',
  'footer_bar.foreground': 'statusbar.space.header_text',
  'normal.black': 'text_editor.space.back',
  'normal.red': 'user_interface.axis_x',
  'normal.green': 'user_interface.axis_y',
  'normal.yellow': 'user_interface.axis_w',
  'normal.blue': 'user_interface.axis_z',
  'normal.magenta': 'text_editor.syntax_preprocessor',
  'normal.cyan': 'text_editor.syntax_numbers',
  'normal.white': 'properties.space.text',
};

export function blenderTemplate(
  source: NativeTheme,
  terminal: Record<string, Value>,
): Record<string, Value> {
  if (source.format === 'blender') return source.colors;
  const result = blenderDefaults(),
    ui = qtTemplate(source, terminal);
  const backing = source.variant === 'light' ? rgba(1, 1, 1) : rgba(0, 0, 0);
  const put = (key: string, value?: Value, color = value?.color) => {
    if (!result[key] || !value || !color) return;
    result[key] = {
      color: { ...quantize(composite(color, backing)), a: result[key].color.a },
      origin: value.origin,
      sourcePaths: value.sourcePaths,
      rule: `blender.related.${key}:${value.rule}`,
    };
  };
  const qt = (key: string, role: string) => put(key, ui[`Active.${role}`]);
  for (const key of BLENDER_KEYS) {
    if (/\.space\.(?:back|header)$/.test(key)) qt(key, 'Window');
    if (/\.space\.(?:text|title|header_text)$/.test(key)) qt(key, 'WindowText');
    if (/\.space\.(?:text_hi|header_text_hi)$/.test(key)) qt(key, 'HighlightedText');
    if (/\.space\.gradients\.(?:gradient|high_gradient)$/.test(key)) qt(key, 'Base');
  }
  for (const widget of BLENDER_WIDGETS) {
    const entry = widget.endsWith('wcol_text'),
      tooltip = widget.endsWith('wcol_tooltip');
    for (const [property, role] of Object.entries({
      outline: 'Mid',
      outline_sel: 'Accent',
      inner: entry ? 'Base' : tooltip ? 'ToolTipBase' : 'Button',
      inner_sel: 'Highlight',
      item: 'Accent',
      text: entry ? 'Text' : tooltip ? 'ToolTipText' : 'ButtonText',
      text_sel: 'HighlightedText',
    }))
      qt(`${widget}.${property}`, role);
  }
  for (const [key, role] of Object.entries({
    'user_interface.editor_border': 'Dark',
    'user_interface.editor_outline': 'Mid',
    'user_interface.editor_outline_active': 'Accent',
    'user_interface.panel_header': 'Button',
    'user_interface.panel_back': 'Window',
    'user_interface.panel_title': 'WindowText',
    'user_interface.panel_text': 'WindowText',
    'user_interface.panel_outline': 'Mid',
    'user_interface.panel_active': 'Accent',
    'user_interface.widget_text_cursor': 'Accent',
    'user_interface.wcol_tab.text': 'PlaceholderText',
    'user_interface.wcol_tab.inner_sel': 'Window',
    'user_interface.wcol_tab.text_sel': 'WindowText',
    'regions.asset_shelf.back': 'Window',
    'regions.asset_shelf.header_back': 'Button',
    'regions.channels.back': 'Base',
    'regions.channels.text': 'Text',
    'regions.channels.text_selected': 'HighlightedText',
    'regions.scrubbing.back': 'Button',
    'regions.scrubbing.text': 'ButtonText',
    'regions.sidebars.back': 'Window',
    'regions.sidebars.tab_back': 'Button',
    'outliner.space.back': 'Base',
    'outliner.space.text': 'Text',
    'outliner.space.text_hi': 'HighlightedText',
    'outliner.active': 'Highlight',
    'outliner.selected_highlight': 'Highlight',
    'outliner.selected_object': 'Accent',
    'outliner.active_object': 'Accent',
    'view_3d.object_active': 'Accent',
    'view_3d.object_selected': 'Accent',
    'view_3d.vertex_select': 'Accent',
    'view_3d.edge_select': 'Accent',
    'view_3d.face_select': 'Accent',
    'node_editor.node_backdrop': 'Window',
    'node_editor.node_selected': 'Accent',
    'node_editor.node_active': 'Accent',
    'node_editor.node_outline': 'Mid',
    'text_editor.space.back': 'Base',
    'text_editor.space.text': 'Text',
    'common.anim.playhead': 'Accent',
  }))
    qt(key, role);
  for (const key of [
    'view_3d.grid',
    'view_3d.grid_major',
    'node_editor.grid',
    'dopesheet_editor.grid',
    'graph_editor.grid',
  ])
    put(key, ui['Active.Base'], mix(ui['Active.Base'].color, ui['Active.Text'].color, 0.18));
  for (const [key, role] of Object.entries({
    'user_interface.axis_x': 'normal.red',
    'user_interface.axis_y': 'normal.green',
    'user_interface.axis_z': 'normal.blue',
    'user_interface.axis_w': 'normal.yellow',
    'user_interface.wcol_state.error': 'normal.red',
    'user_interface.wcol_state.warning': 'normal.yellow',
    'user_interface.wcol_state.info': 'normal.blue',
    'user_interface.wcol_state.success': 'normal.green',
    'text_editor.syntax_builtin': 'normal.blue',
    'text_editor.syntax_reserved': 'normal.magenta',
    'text_editor.syntax_special': 'normal.magenta',
    'text_editor.syntax_string': 'normal.green',
    'text_editor.syntax_numbers': 'normal.cyan',
    'text_editor.syntax_comment': 'primary.dim_foreground',
    'node_editor.shader_node': 'normal.green',
    'node_editor.output_node': 'normal.red',
    'node_editor.input_node': 'normal.magenta',
    'node_editor.vector_node': 'normal.blue',
    'node_editor.texture_node': 'normal.yellow',
    'node_editor.geometry_node': 'normal.cyan',
    'common.anim.keyframe_selected': 'normal.yellow',
  }))
    put(key, terminal[role]);
  return result;
}

export function blenderChecks(
  colors: Record<string, Color>,
  options?: BlenderOptions,
): ContrastCheck[] {
  const pairs: [string, string, string][] = [
    ['Properties text', 'properties.space.text', 'properties.space.back'],
    ['Outliner text', 'outliner.space.text', 'outliner.space.back'],
    ['Selected object text', 'outliner.space.text_hi', 'outliner.active'],
    ['Panel text', 'user_interface.panel_text', 'user_interface.panel_back'],
    ['Panel title', 'user_interface.panel_title', 'user_interface.panel_header'],
    ['Viewport text', 'view_3d.space.text', 'view_3d.space.gradients.high_gradient'],
    ['Timeline text', 'dopesheet_editor.space.text', 'dopesheet_editor.space.back'],
    ['Timeline ruler text', 'regions.scrubbing.text', 'regions.scrubbing.back'],
    ['Text editor text', 'text_editor.space.text', 'text_editor.space.back'],
    ['Node text', 'node_editor.space.text', 'node_editor.node_backdrop'],
    ['Header text', 'topbar.space.header_text', 'topbar.space.header'],
  ];
  if (options && options.settings['view_3d.space.gradients.background_type'] !== 'SINGLE_COLOR')
    pairs.push([
      'Viewport text over lower gradient',
      'view_3d.space.text',
      'view_3d.space.gradients.gradient',
    ]);
  for (const widget of BLENDER_WIDGETS) {
    // Scroll bars, curves and progress meters do not render these text fields.
    if (/wcol_(?:scroll|curve|progress)$/.test(widget)) continue;
    pairs.push([`${words(widget.slice(20))} text`, `${widget}.text`, `${widget}.inner`]);
    pairs.push([
      `${words(widget.slice(20))} selected text`,
      `${widget}.text_sel`,
      `${widget}.inner_sel`,
    ]);
  }
  return pairs.map(([label, foreground, background]) => {
    const backing = colors['properties.space.back'];
    const ratio = contrast(colors[foreground], colors[background], backing);
    return {
      id: `blender-${foreground}-${background}`,
      label,
      foreground,
      background,
      backing,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}
