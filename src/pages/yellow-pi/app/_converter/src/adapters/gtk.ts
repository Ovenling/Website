import { decode } from '../core/input';
import { readGtkCss } from '../core/gtk-css';
import {
  gtkExpression,
  gtkLit,
  gtkRef,
  resolveGtk,
  gtkColorText,
  type GtkExpression,
} from '../core/gtk-color';
import {
  GTK_BASE,
  GTK_COPIES,
  GTK_ROLES,
  gtkKey,
  type GtkFormat,
  type GtkRole,
} from '../core/gtk-profile';
import { luminance, parseQtColor, rgba } from '../core/color';
import { fail, type InputFile, type NativeTheme, type Value, type Variant } from '../core/types';

export function completeGtk(
  mapped: Record<string, Value>,
  format: GtkFormat,
  variant: Variant,
): Record<string, Value> {
  const values: Record<string, Value> = { ...mapped };
  const defaults = GTK_BASE(variant);
  const ref = (role: GtkRole) => gtkRef(gtkKey(format, role));
  for (const role of Object.keys(GTK_ROLES) as GtkRole[]) {
    const key = gtkKey(format, role);
    if (values[key]) continue;
    const [legacy, modern] = GTK_ROLES[role];
    const aliases =
      format === 'gtk4'
        ? [`@${modern.replaceAll('-', '_')}`, `@${legacy}`]
        : [modern.replaceAll('-', '_')];
    const alias = aliases.find((k) => k !== key && values[k]);
    let expression: GtkExpression;
    if (alias) expression = gtkRef(alias);
    else if (role === 'accentBg' && mapped[gtkKey(format, 'selectedBg')])
      expression = ref('selectedBg');
    else if (role === 'accentFg' && mapped[gtkKey(format, 'selectedFg')])
      expression = ref('selectedFg');
    else if (Object.hasOwn(defaults, role))
      expression = gtkLit(parseQtColor(defaults[role as keyof typeof defaults]));
    else if (GTK_COPIES[role]) expression = ref(GTK_COPIES[role]!);
    else
      expression = {
        kind: 'mix',
        left: ref(role === 'buttonHoverBg' ? 'buttonBg' : 'windowBg'),
        right: ref('windowFg'),
        amount: role === 'mutedFg' ? 0.62 : role === 'border' ? 0.25 : 0.1,
      };
    values[key] = {
      color: rgba(0, 0, 0),
      gtkExpression: expression,
      origin: 'inherited',
      sourcePaths: alias ? values[alias].sourcePaths : [],
      rule: alias ? `gtk.alias.${alias}` : `gtk.fallback.${role}`,
    };
  }
  const resolved = resolveGtk(values);
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, { ...value, color: resolved[key] }]),
  );
}
export function parseGtk(file: InputFile, format: GtkFormat, requested?: Variant): NativeTheme {
  const text = decode(file);
  const marker = /^\/\* Yellow Pi GTK [34] colors; (light|dark) \*\//.exec(text.trimStart());
  let variant =
    requested ??
    (marker?.[1] as Variant | undefined) ??
    (/dark/i.test(file.name) ? 'dark' : 'light');
  const { declarations, variants } = readGtkCss(text, format, variant);
  const raw = new Map<string, (typeof declarations)[number]>();
  for (const item of declarations) {
    const previous = raw.get(item.key);
    if (
      !previous ||
      Number(item.important) > Number(previous.important) ||
      (item.important === previous.important && item.specificity >= previous.specificity)
    )
      raw.set(item.key, item);
  }
  const mapped: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  const known = new Set(Object.keys(GTK_ROLES).map((role) => gtkKey(format, role as GtkRole)));
  for (const [key, item] of raw) {
    try {
      mapped[key] = {
        color: rgba(0, 0, 0),
        gtkExpression: gtkExpression(item.expression, format),
        origin: 'explicit',
        sourcePaths: [`${file.id}:${format === 'gtk3' ? '@' + key : key}`],
        rule: 'gtk.explicit',
      };
    } catch (error) {
      // CSS custom properties can contain non-color data. Required/native color
      // variables fail rather than silently being replaced by a fallback.
      if (!key.startsWith('--') || known.has(key) || /-color$/.test(key))
        fail('GTK_COLOR', (error as Error).message, {
          file: file.name,
          line: item.line,
          nativePath: key,
        });
      extras.push(key);
    }
  }
  // A declared non-color variable is different from an absent variable: a
  // var() fallback cannot turn its invalid color value into a supported color.
  const nonColors = new Set(extras);
  const checkReference = (expression: GtkExpression): void => {
    if (expression.kind === 'ref') {
      if (nonColors.has(expression.key))
        fail('GTK_COLOR', `${expression.key} does not contain a supported color.`, {
          file: file.name,
          line: raw.get(expression.key)!.line,
          nativePath: expression.key,
        });
      if (expression.fallback) checkReference(expression.fallback);
    } else if (expression.kind === 'alpha' || expression.kind === 'shade')
      checkReference(expression.color);
    else if (expression.kind === 'mix') {
      checkReference(expression.left);
      checkReference(expression.right);
    }
  };
  for (const value of Object.values(mapped)) checkReference(value.gtkExpression!);
  if (!Object.keys(mapped).length)
    fail(
      'GTK_PALETTE',
      'No supported named colors or global color variables were found. Open a palette CSS file.',
    );
  let colors = completeGtk(mapped, format, variant);
  if (!variants && !requested && !marker) {
    variant = luminance(colors[gtkKey(format, 'windowBg')].color) > 0.4 ? 'light' : 'dark';
    colors = completeGtk(mapped, format, variant);
  }
  return {
    format,
    name: file.name.replace(/\.css$/i, ''),
    description: '',
    variant,
    colors,
    diagnostics: [],
    extras,
    availableVariants: variants,
  };
}

// An original color override sheet. Keep widget geometry and assets in the
// installed GTK theme; explicitly bind surfaces because named colors alone do
// not recolor GTK 3's compiled Adwaita stylesheet.
export function serializeGtk(
  name: string,
  values: Record<string, Value>,
  format: GtkFormat,
  variant: Variant,
): string {
  const lines = [
    `/* Yellow Pi GTK ${format === 'gtk3' ? '3' : '4'} colors; ${variant} */`,
    `/* ${name.replace(/\*\//g, '').replace(/[\r\n]/g, ' ')} */`,
  ];
  const variables: string[] = [];
  for (const key of Object.keys(values).sort()) {
    if (!/^(?:@|--)?[A-Za-z_][\w-]*$/.test(key)) fail('GTK_NAME', 'Invalid CSS color name.');
    const color = gtkColorText(values[key].color);
    if (format === 'gtk4' && key.startsWith('--')) variables.push(`  ${key}: ${color};`);
    else lines.push(`@define-color ${key.replace(/^@/, '')} ${color};`);
  }
  if (variables.length) lines.push('', ':root {', ...variables, '}');
  const c = (role: GtkRole) =>
    format === 'gtk3' ? `@${gtkKey(format, role)}` : `var(${gtkKey(format, role)})`;
  const rule = (selector: string, declarations: string) =>
    lines.push('', `${selector} { ${declarations} }`);
  const pair = (bg: GtkRole, fg: GtkRole) => `background-color: ${c(bg)}; color: ${c(fg)};`;
  rule('window, .background', pair('windowBg', 'windowFg'));
  rule('window:backdrop', pair('unfocusedBg', 'unfocusedFg'));
  rule(
    'headerbar, .titlebar',
    `${pair('headerBg', 'headerFg')} background-image: none; border-color: ${c('headerBorder')};`,
  );
  rule('headerbar:backdrop, .titlebar:backdrop', `background-color: ${c('headerBackdrop')};`);
  rule(
    format === 'gtk3'
      ? 'entry, textview text, treeview.view, iconview.view, .view'
      : 'entry, textview text, listview, gridview, columnview, .view',
    `${pair('viewBg', 'viewFg')} background-image: none;`,
  );
  rule('entry', `border-color: ${c('entryBorder')};`);
  rule('entry:focus, button:focus', `outline-color: ${c('focus')}; border-color: ${c('focus')};`);
  rule('list', pair('viewBg', 'viewFg'));
  rule('.sidebar, .sidebar list', pair('sidebarBg', 'sidebarFg'));
  rule('.card, .boxed-list', pair('cardBg', 'cardFg'));
  rule(
    'button',
    `${pair('buttonBg', 'buttonFg')} background-image: none; border-color: ${c('border')}; text-shadow: none; box-shadow: none;`,
  );
  rule('button:hover', pair('buttonHoverBg', 'buttonHoverFg'));
  rule('button.flat', `background-color: transparent; border-color: transparent;`);
  rule('button.suggested-action, button:checked, switch:checked', pair('accentBg', 'accentFg'));
  rule('button.destructive-action', pair('destructiveBg', 'destructiveFg'));
  rule(
    'check:checked, radio:checked, progressbar progress, scale highlight',
    `background-color: ${c('accentBg')}; border-color: ${c('accentBg')}; color: ${c('accentFg')};`,
  );
  rule(
    'row:selected, .view:selected, textview text selection, entry selection',
    pair('selectedBg', 'selectedFg'),
  );
  rule('row:selected label', `color: ${c('selectedFg')}; opacity: 1;`);
  rule('.dim-label', `color: ${c('mutedFg')}; opacity: 1;`);
  rule('button:disabled, entry:disabled', pair('disabledBg', 'mutedFg'));
  rule('separator', `background-color: ${c('border')};`);
  rule(format === 'gtk3' ? 'frame > border' : 'frame', `border-color: ${c('border')};`);
  rule(
    format === 'gtk3' ? 'popover, popover.background' : 'popover > contents',
    pair('popoverBg', 'popoverFg'),
  );
  rule('tooltip', pair('tooltipBg', 'tooltipFg'));
  rule('tooltip label', `color: ${c('tooltipFg')};`);
  for (const [selector, role] of [
    ['link, link:link', 'link'],
    ['link:visited', 'visitedLink'],
    ['.accent', 'accent'],
    ['.success', 'success'],
    ['.warning', 'warning'],
    ['.error', 'error'],
  ] as [string, GtkRole][])
    rule(selector, `color: ${c(role)};`);
  return lines.join('\n') + '\n';
}
