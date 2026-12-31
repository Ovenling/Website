import { localThemeFiles } from './compositor-input';
import { completeGtk, serializeGtk } from './gtk';
import { readGtkCss, type GtkDeclaration } from '../core/gtk-css';
import { gtkColorText, gtkExpression, resolveGtk } from '../core/gtk-color';
import { gimpDefaults, GIMP_KEYS, type GraphicsFormat } from '../core/graphics-profile';
import { luminance, rgba } from '../core/color';
import { fail, type InputFile, type NativeTheme, type Value } from '../core/types';

export function parseGraphics(
  format: GraphicsFormat,
  file: InputFile,
  files: InputFile[],
): NativeTheme {
  const local = localThemeFiles(files);
  const read = (input: InputFile): GtkDeclaration[] => {
    let declarations: GtkDeclaration[] = [];
    local.read(input, (text) => {
      declarations = readGtkCss(text, 'gtk3', 'light', (path) => {
        if (/^[a-z][a-z\d+.-]*:|^\/\/|[\\\u0000-\u001f]/i.test(path))
          fail(
            'GRAPHICS_EXTERNAL',
            'CSS imports must reference explicitly supplied local files; URLs and escaped paths are not loaded.',
          );
        return read(local.include(path)!);
      }).declarations.map((item) => ({ ...item, sourceFile: item.sourceFile ?? input.id }));
      for (const item of declarations) {
        void item;
        local.count();
      }
    });
    return declarations;
  };
  const mapped: Record<string, Value> = Object.create(null);
  const declarations = read(file);
  for (const declaration of declarations)
    mapped[declaration.key] = {
      color: rgba(0, 0, 0),
      gtkExpression: gtkExpression(declaration.expression, 'gtk3'),
      origin: 'explicit',
      sourcePaths: [`${declaration.sourceFile}:@${declaration.key}`],
      rule: `${format}.explicit`,
    };
  if (!Object.keys(mapped).length || (format === 'gimp' && !GIMP_KEYS.some((key) => mapped[key])))
    fail(
      'GRAPHICS_PALETTE',
      format === 'gimp'
        ? 'Open GIMP 3 palette CSS containing names such as fg-color and bg-color.'
        : 'Open Inkscape GTK 3 theme CSS containing named colors.',
    );
  // Helpers and includes resolve as inert data. Export flattened colors, never input CSS/assets.
  const background =
    format === 'gimp'
      ? resolveGtk({ ...gimpDefaults('dark'), ...mapped })['bg-color']
      : completeGtk(mapped, 'gtk3', 'light').theme_bg_color.color;
  const variant = luminance(background) > 0.4 ? 'light' : 'dark';
  const scheme = /gray|grey/i.test(file.name) ? 'gray' : variant;
  let colors =
    format === 'gimp'
      ? { ...gimpDefaults(scheme), ...mapped }
      : completeGtk(mapped, 'gtk3', variant);
  const resolved = resolveGtk(colors);
  const paths = (key: string, seen = new Set<string>()): string[] => {
    if (seen.has(key) || !colors[key]) return [];
    seen.add(key);
    const result = [...colors[key].sourcePaths];
    const visit = (expr: import('../core/gtk-color').GtkExpression) => {
      if (expr.kind === 'ref') result.push(...paths(expr.key, seen));
      else if (expr.kind === 'alpha' || expr.kind === 'shade') visit(expr.color);
      else if (expr.kind === 'mix') {
        visit(expr.left);
        visit(expr.right);
      }
    };
    if (colors[key].gtkExpression) visit(colors[key].gtkExpression!);
    return [...new Set(result)];
  };
  colors = Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      {
        ...value,
        color: resolved[key],
        sourcePaths: paths(key),
        gtkExpression: undefined,
      },
    ]),
  );
  return {
    format,
    name: file.name.replace(/\.css$/i, ''),
    description: '',
    variant,
    colors,
    extras: [],
    diagnostics: [
      {
        code: 'GRAPHICS_PALETTE_ONLY',
        severity: 'warning',
        message: `${format === 'gimp' ? 'GIMP 3' : 'Inkscape 1.4'} interface colors only. Named colors and uploaded local imports are flattened; custom widget CSS, icons, image assets, document colors and drawing palettes are not copied. Missing colors use ${format === 'gimp' ? `GIMP Default ${scheme} values` : 'an illustrative GTK baseline; the installed theme can differ'}.`,
      },
    ],
  };
}

export function serializeGraphics(
  format: GraphicsFormat,
  name: string,
  values: Record<string, Value>,
  variant: 'light' | 'dark',
) {
  if (format === 'inkscape')
    return (
      `/* Yellow Pi Inkscape interface colors */\n${serializeGtk(name, values, 'gtk3', variant)}\n` +
      [
        '#InkRuler { background-color: @theme_bg_color; color: @theme_fg_color; }',
        '#InkRuler.page { color: @theme_base_color; }',
        '#InkRuler.selection.border { color: @theme_selected_bg_color; }',
        '#ToolToolbar, #tool-toolbar, #commands-toolbar { background-color: @theme_bg_color; color: @theme_fg_color; }',
        'notebook > header { background-color: @headerbar_bg_color; color: @headerbar_fg_color; }',
        'notebook > header tab:checked { background-color: @theme_selected_bg_color; color: @theme_selected_fg_color; }',
        'menubar, menu { background-color: @popover_bg_color; color: @popover_fg_color; }',
        'menuitem:hover { background-color: @theme_selected_bg_color; color: @theme_selected_fg_color; }',
        '',
      ].join('\n')
    );
  const lines = [
    `/* Yellow Pi GIMP 3 interface colors; ${variant} */`,
    `/* ${name.replace(/\*\//g, '').replace(/[\r\n]/g, ' ')} */`,
  ];
  for (const [key, value] of Object.entries(values).sort(([a], [b]) => a.localeCompare(b))) {
    if (!/^[A-Za-z_][\w-]*$/.test(key)) fail('GTK_NAME', 'Invalid CSS color name.');
    lines.push(`@define-color ${key} ${gtkColorText(value.color)};`);
  }
  // Original override bindings, using GIMP's actual CSS nodes. Geometry stays in the installed theme.
  lines.push(
    '',
    'window, .background, GimpDock, .dialog-vbox, menubar, menu, statusbar, notebook stack { background-color: @bg-color; color: @fg-color; }',
    'label, button, entry, menuitem, GimpDock { color: @fg-color; }',
    '.dim-label, GimpDisplayShell { color: @dimmed-fg-color; }',
    '*:disabled { color: @disabled-fg-color; }',
    'button:disabled, button:disabled image { color: @disabled-button-color; }',
    'button, combobox button, toolbar, GimpSpinScale entry progress { background-image: none; background-color: @widget-bg-color; border-color: @border-color; }',
    'button:hover, menuitem:hover { background-color: @hover-color; }',
    'button:checked, toolbutton button.flat:checked { background-color: @selected-color; }',
    '.view, .view row, textview text, entry, GimpView { background-color: @extreme-bg-color; color: @fg-color; }',
    '.view:selected, .view row:selected { background-color: @extreme-selected-color; color: @fg-color; }',
    'entry selection, textview text selection, .view selection { background-color: @fg-color; color: @bg-color; }',
    'entry, spinbutton, notebook header tab { border-color: @strong-border-color; }',
    'combobox button, check, radio { border-color: @stronger-border-color; }',
    'headerbar, notebook header, scrolledwindow { background-image: none; background-color: @bg-color; border-color: @edge-border-color; color: @fg-color; }',
    'scrollbar trough { background-color: @scrollbar-trough-color; }',
    'scrollbar slider, scale highlight { background-image: none; background-color: @scrollbar-slider-color; border-color: @border-color; }',
    'GimpRuler { background-color: @ruler-color; color: @fg-color; }',
    'tooltip, tooltip label { background-color: @bg-color; color: @fg-color; }',
    '',
  );
  return lines.join('\n');
}
