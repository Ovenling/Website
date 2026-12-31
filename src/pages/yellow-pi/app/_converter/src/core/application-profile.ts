import {
  composite,
  contrast,
  luminance,
  mix,
  parseKdeColor,
  parseQtColor,
  rgba,
  sameColor,
  toHex,
} from './color';
import { gtkColorText, parseGtkColor } from './gtk-color';
import { DESKTOP_DEFAULTS, DESKTOP_ROLES, type DesktopAppFormat } from './desktop-app-profile';
import { indexedColor } from './terminal-profile';
import {
  TEXT_CONTRAST_TARGET,
  fail,
  type Color,
  type ContrastCheck,
  type Format,
  type NativeTheme,
  type Value,
} from './types';

export const APPLICATION_FORMATS = [
  'glow',
  'herdr',
  'halloy',
  'konsole',
  'nchat',
  'pi-agent',
  'rio',
  'rofi',
  'driftwm',
  'walker',
  'ytm-player',
] as const;
export type ApplicationFormat = (typeof APPLICATION_FORMATS)[number];
export const isApplication = (format: Format): format is ApplicationFormat =>
  (APPLICATION_FORMATS as readonly string[]).includes(format);

const ansi = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];
const glow = [
  'document.color',
  'document.background_color',
  'block_quote.color',
  'paragraph.color',
  'heading.color',
  'h1.color',
  'h1.background_color',
  'h2.color',
  'h3.color',
  'h4.color',
  'h5.color',
  'h6.color',
  'text.color',
  'strikethrough.color',
  'emph.color',
  'strong.color',
  'hr.color',
  'item.color',
  'enumeration.color',
  'task.color',
  'list.color',
  'link.color',
  'link_text.color',
  'image.color',
  'image_text.color',
  'code.color',
  'code.background_color',
  'code_block.color',
  'code_block.background_color',
  'table.color',
] as const;
const herdr = [
  'sidebar_bg',
  'panel_bg',
  'active_row_bg',
  'selection_bg',
  'surface0',
  'surface1',
  'surface_dim',
  'overlay0',
  'overlay1',
  'text',
  'subtext0',
  'accent',
  'mauve',
  'green',
  'yellow',
  'red',
  'blue',
  'teal',
  'peach',
] as const;
const halloySections: Record<string, readonly string[]> = {
  general: [
    'background',
    'border',
    'horizontal_rule',
    'horizontal_rule_text',
    'scrollbar',
    'unread_indicator',
    'highlight_indicator',
  ],
  text: [
    'primary',
    'secondary',
    'tertiary',
    'success',
    'error',
    'warning',
    'info',
    'debug',
    'trace',
  ],
  'buttons.primary': [
    'background',
    'background_hover',
    'background_selected',
    'background_selected_hover',
    'border_active',
  ],
  'buttons.secondary': [
    'background',
    'background_hover',
    'background_selected',
    'background_selected_hover',
    'border_active',
  ],
  buffer: [
    'action',
    'background',
    'background_text_input',
    'background_title_bar',
    'border',
    'border_selected',
    'code',
    'highlight',
    'nickname',
    'nickname_offline',
    'selection',
    'timestamp',
    'topic',
    'url',
    'backlog_rule',
    'backlog_rule_text',
    'date_rule',
    'date_rule_text',
  ],
  'buffer.server_messages': [
    'away',
    'change_host',
    'change_mode',
    'change_nick',
    'change_topic',
    'invite',
    'join',
    'join_topic',
    'kick',
    'part',
    'quit',
    'request_topic',
    'monitored_online',
    'monitored_offline',
    'standard_reply_fail',
    'standard_reply_warn',
    'standard_reply_note',
    'wallops',
    'default',
  ],
  formatting: [
    'white',
    'black',
    'blue',
    'green',
    'red',
    'brown',
    'magenta',
    'orange',
    'yellow',
    'lightgreen',
    'cyan',
    'lightcyan',
    'lightblue',
    'pink',
    'grey',
    'lightgrey',
  ],
};
const halloy = Object.entries(halloySections).flatMap(([section, keys]) =>
  keys.map((key) => `${section}.${key}`),
);
const konsole = [
  'Background',
  'BackgroundFaint',
  'BackgroundIntense',
  'Foreground',
  'ForegroundFaint',
  'ForegroundIntense',
  ...Array.from({ length: 8 }, (_, i) => [
    `Color${i}`,
    `Color${i}Faint`,
    `Color${i}Intense`,
  ]).flat(),
];
const nchat = [
  'default_color_bg',
  'default_color_fg',
  'dialog_color_bg',
  'dialog_color_fg',
  'dialog_shaded_color_bg',
  'dialog_shaded_color_fg',
  'entry_color_bg',
  'entry_color_fg',
  'help_color_bg',
  'help_color_fg',
  'history_name_recv_color_bg',
  'history_name_recv_color_fg',
  'history_name_recv_group_color_bg',
  'history_name_recv_group_color_fg',
  'history_name_sent_color_bg',
  'history_name_sent_color_fg',
  'history_text_attachment_color_bg',
  'history_text_attachment_color_fg',
  'history_text_quoted_color_bg',
  'history_text_quoted_color_fg',
  'history_text_reaction_color_bg',
  'history_text_reaction_color_fg',
  'history_text_recv_color_bg',
  'history_text_recv_color_fg',
  'history_text_recv_group_color_bg',
  'history_text_recv_group_color_fg',
  'history_text_sent_color_bg',
  'history_text_sent_color_fg',
  'list_color_bg',
  'list_color_fg',
  'list_color_unread_bg',
  'list_color_unread_fg',
  'listborder_color_bg',
  'listborder_color_fg',
  'status_color_bg',
  'status_color_fg',
  'top_color_bg',
  'top_color_fg',
] as const;
const pi = [
  'accent',
  'border',
  'borderAccent',
  'borderMuted',
  'success',
  'error',
  'warning',
  'muted',
  'dim',
  'text',
  'thinkingText',
  'scrollbarTrack',
  'scrollbarThumb',
  'selectedBg',
  'searchMatchBg',
  'searchMatchText',
  'userMessageBg',
  'userMessageText',
  'customMessageBg',
  'customMessageText',
  'customMessageLabel',
  'toolPendingBg',
  'toolSuccessBg',
  'toolErrorBg',
  'toolTitle',
  'toolOutput',
  'mdHeading',
  'mdLink',
  'mdLinkUrl',
  'mdCode',
  'mdCodeBlock',
  'mdCodeBlockBorder',
  'mdQuote',
  'mdQuoteBorder',
  'mdHr',
  'mdListBullet',
  'toolDiffAdded',
  'toolDiffRemoved',
  'toolDiffContext',
  'syntaxComment',
  'syntaxKeyword',
  'syntaxFunction',
  'syntaxVariable',
  'syntaxString',
  'syntaxNumber',
  'syntaxType',
  'syntaxOperator',
  'syntaxPunctuation',
  'thinkingOff',
  'thinkingMinimal',
  'thinkingLow',
  'thinkingMedium',
  'thinkingHigh',
  'thinkingXhigh',
  'thinkingMax',
  'bashMode',
  'export.pageBg',
  'export.cardBg',
  'export.infoBg',
] as const;
const rio = [
  'background',
  'foreground',
  ...ansi,
  'cursor',
  'vi-cursor',
  'tabs',
  'tabs-active',
  'tab-border',
  'bar',
  'split',
  'split-active',
  'search-match-background',
  'search-match-foreground',
  'search-focused-match-background',
  'search-focused-match-foreground',
  'hint-foreground',
  'hint-background',
  'selection-foreground',
  'selection-background',
  ...['black', 'blue', 'cyan', 'foreground', 'green', 'magenta', 'red', 'white', 'yellow'].map(
    (key) => `dim-${key}`,
  ),
  ...['black', 'blue', 'cyan', 'foreground', 'green', 'magenta', 'red', 'white', 'yellow'].map(
    (key) => `light-${key}`,
  ),
];
const rofi = [
  '*.background',
  '*.background-alt',
  '*.foreground',
  '*.selected-normal-background',
  '*.selected-normal-foreground',
  '*.urgent',
  '*.active',
  'window.background-color',
  'window.border-color',
  'mainbox.background-color',
  'inputbar.background-color',
  'prompt.text-color',
  'entry.text-color',
  'message.background-color',
  'textbox.text-color',
  'listview.background-color',
  'element.normal.normal.background-color',
  'element.normal.normal.text-color',
  'element.alternate.normal.background-color',
  'element.alternate.normal.text-color',
  'element.selected.normal.background-color',
  'element.selected.normal.text-color',
  'element.normal.urgent.text-color',
  'element.normal.active.text-color',
  'scrollbar.handle-color',
] as const;

export const APPLICATION_KEYS: Record<ApplicationFormat, readonly string[]> = {
  glow,
  herdr,
  halloy,
  konsole,
  nchat,
  'pi-agent': pi,
  rio,
  rofi,
  driftwm: Object.keys(DESKTOP_DEFAULTS.driftwm),
  walker: Object.keys(DESKTOP_DEFAULTS.walker),
  'ytm-player': Object.keys(DESKTOP_DEFAULTS['ytm-player']),
};

function role(format: ApplicationFormat, key: string): string {
  if (Object.hasOwn(DESKTOP_ROLES, format)) return DESKTOP_ROLES[format as DesktopAppFormat][key];
  if (format === 'glow') return GLOW_ROLES[key] ?? 'primary.foreground';
  if (format === 'herdr') {
    if (['surface0', 'surface1', 'active_row_bg', 'selection_bg'].includes(key))
      return 'selection.background';
    if (key === 'surface_dim') return 'primary.background';
    if (['overlay0', 'overlay1', 'subtext0'].includes(key)) return 'primary.dim_foreground';
  }
  if (format === 'halloy') {
    if (key === 'buffer.highlight' || key === 'buffer.selection') return 'selection.background';
    if (key === 'buffer.nickname') return 'normal.magenta';
    if (key === 'buffer.action') return 'normal.cyan';
    if (key === 'buffer.code') return 'normal.green';
  }
  if (format === 'pi-agent') {
    if (['syntaxKeyword', 'mdHeading', 'customMessageLabel'].includes(key)) return 'normal.blue';
    if (['syntaxString', 'mdCode'].includes(key)) return 'normal.green';
    if (['syntaxFunction', 'syntaxType', 'mdLink'].includes(key)) return 'normal.cyan';
    if (key.startsWith('thinking') && key !== 'thinkingText') return 'normal.magenta';
    if (key === 'thinkingText' || key === 'toolOutput') return 'primary.dim_foreground';
  }
  if (format === 'rofi') {
    if (key.includes('urgent')) return 'normal.red';
    if (key.includes('active') || key === 'prompt.text-color') return 'normal.blue';
  }
  if (format === 'konsole') {
    if (key.startsWith('Background')) return 'primary.background';
    if (key.startsWith('Foreground'))
      return key.endsWith('Faint') ? 'primary.dim_foreground' : 'primary.foreground';
    const match = /^Color(\d)(Faint|Intense)?$/.exec(key)!;
    return `${match[2] === 'Intense' ? 'bright' : 'normal'}.${ansi[Number(match[1])]}`;
  }
  if (format === 'rio') {
    if (key === 'background' || key === 'bar') return 'primary.background';
    if (key === 'foreground' || key === 'light-foreground') return 'primary.foreground';
    if (key === 'dim-foreground' || key === 'tabs' || key === 'split')
      return 'primary.dim_foreground';
    if (key === 'tabs-active' || key === 'split-active') return 'normal.blue';
    if (ansi.includes(key)) return `normal.${key}`;
    if (key.startsWith('light-') && ansi.includes(key.slice(6))) return `bright.${key.slice(6)}`;
    if (key.startsWith('dim-') && ansi.includes(key.slice(4))) return `normal.${key.slice(4)}`;
  }
  if (/background|_bg|\.background|Bg$|selectedbg/i.test(key))
    return /select|active|highlight|match/i.test(key)
      ? 'selection.background'
      : 'primary.background';
  if (/foreground|_fg|\.color$|text-color|Text$|text$/i.test(key))
    return /select|match/i.test(key) ? 'selection.text' : 'primary.foreground';
  if (/error|urgent|removed|red/i.test(key)) return 'normal.red';
  if (/success|added|green/i.test(key)) return 'normal.green';
  if (/warn|yellow|orange|peach|bash/i.test(key)) return 'normal.yellow';
  if (/link|blue|info|cyan|teal|accent|cursor|active/i.test(key)) return 'normal.blue';
  if (/mauve|magenta|pink|purple|number/i.test(key)) return 'normal.magenta';
  if (/muted|dim|secondary|tertiary|border|rule|scrollbar|comment|timestamp/i.test(key))
    return 'primary.dim_foreground';
  return 'primary.foreground';
}

// Glamour's color fields share a suffix, but have different visual purposes.
// Keep the title pair together and reserve accents for headings, links and code.
const GLOW_ROLES: Record<string, string> = {
  'document.background_color': 'primary.background',
  'document.color': 'primary.foreground',
  'paragraph.color': 'primary.foreground',
  'text.color': 'primary.foreground',
  'strong.color': 'primary.foreground',
  'emph.color': 'normal.magenta',
  'strikethrough.color': 'primary.dim_foreground',
  'block_quote.color': 'primary.dim_foreground',
  'heading.color': 'normal.blue',
  'h1.color': 'selection.text',
  'h1.background_color': 'selection.background',
  'h2.color': 'normal.blue',
  'h3.color': 'normal.cyan',
  'h4.color': 'normal.cyan',
  'h5.color': 'normal.magenta',
  'h6.color': 'primary.dim_foreground',
  'hr.color': 'primary.dim_foreground',
  'item.color': 'normal.blue',
  'enumeration.color': 'normal.blue',
  'task.color': 'normal.green',
  'list.color': 'primary.foreground',
  'link.color': 'normal.cyan',
  'link_text.color': 'normal.blue',
  'image.color': 'normal.magenta',
  'image_text.color': 'primary.dim_foreground',
  'code.color': 'normal.green',
  'code.background_color': 'primary.background',
  'code_block.color': 'primary.foreground',
  'code_block.background_color': 'primary.background',
  'table.color': 'primary.foreground',
};

export function applicationTemplate(
  format: ApplicationFormat,
  source: NativeTheme,
  terminal: Record<string, Value>,
): NativeTheme {
  const colors: Record<string, Value> = {};
  for (const key of APPLICATION_KEYS[format]) {
    const semantic = role(format, key);
    const value = terminal[semantic] ?? terminal['primary.foreground'];
    colors[key] = {
      ...value,
      color:
        ['halloy', 'rio', 'rofi', 'driftwm', 'walker'].includes(format) ||
        (format === 'konsole' && key === 'Background')
          ? { ...value.color }
          : composite(value.color, { ...terminal['primary.background'].color, a: 1 }),
      cellReference: undefined,
      nativeLiteral: undefined,
      derived: undefined,
      gtkExpression: undefined,
      rule: `${format}.from.${semantic}`,
    };
    const background = { ...terminal['primary.background'].color, a: 1 };
    if (
      format === 'rofi' &&
      ['*.background-alt', 'element.alternate.normal.background-color'].includes(key)
    )
      colors[key].color = mix(background, terminal['primary.foreground'].color, 0.05);
    if (
      semantic === 'primary.dim_foreground' &&
      sameColor(value.color, terminal['primary.foreground'].color)
    )
      colors[key].color = mix(background, colors[key].color, 0.68);
    if (
      (format === 'konsole' && /^Color\dFaint$/.test(key)) ||
      (format === 'rio' && key.startsWith('dim-') && key !== 'dim-foreground')
    )
      colors[key].color = mix(background, colors[key].color, 0.66);
  }
  if (format === 'ytm-player') {
    // Selected rows keep ordinary text, rather than selection.text.
    const background = colors.background.color;
    colors.selected_item.color = mix(background, terminal['selection.background'].color, 0.12);
    colors.selected_item.rule += '.subtle-surface';
    for (const key of ['surface', 'playback_bar_bg']) {
      colors[key].color = mix(background, colors.foreground.color, 0.04);
      colors[key].rule += '.subtle-surface';
    }
    for (const key of [
      'foreground',
      'text',
      'primary',
      'secondary',
      'accent',
      'success',
      'warning',
      'error',
      'muted_text',
      'active_tab',
      'inactive_tab',
      'lyrics_played',
      'lyrics_current',
      'lyrics_upcoming',
    ]) {
      const original = colors[key].color;
      const destination = luminance(background) > 0.4 ? rgba(0, 0, 0) : rgba(1, 1, 1);
      for (
        let step = 1;
        step <= 100 &&
        ['background', 'surface', 'playback_bar_bg', 'selected_item'].some(
          (surface) =>
            (contrast(colors[key].color, colors[surface].color, background) ?? 0) <
            TEXT_CONTRAST_TARGET + 0.05,
        );
        step++
      )
        colors[key].color = mix(original, destination, step / 100);
      if (!sameColor(original, colors[key].color)) colors[key].rule += '.readable';
    }
  }
  if (format === 'herdr') {
    // Herdr uses its primary text on selected rows, not selection.text.
    // Translate selection accents into subtle surfaces rather than copying
    // a saturated selection background with an unrelated foreground.
    const background = colors.panel_bg.color;
    const selection = terminal['selection.background'].color;
    for (const key of ['surface0', 'active_row_bg', 'surface1', 'selection_bg']) {
      colors[key].color = mix(
        background,
        selection,
        key === 'surface1' || key === 'selection_bg' ? 0.2 : 0.12,
      );
      colors[key].rule += '.subtle-surface';
    }
    for (const key of [
      'text',
      'subtext0',
      'overlay0',
      'overlay1',
      'accent',
      'mauve',
      'green',
      'yellow',
      'red',
      'blue',
      'teal',
      'peach',
    ]) {
      const original = colors[key].color;
      const destination = luminance(background) > 0.4 ? rgba(0, 0, 0) : rgba(1, 1, 1);
      const surfaces = [
        'panel_bg',
        'sidebar_bg',
        'surface0',
        'surface1',
        'active_row_bg',
        'selection_bg',
      ];
      for (
        let step = 1;
        step <= 100 &&
        surfaces.some(
          (surface) =>
            (contrast(colors[key].color, colors[surface].color, background) ?? 0) <
            TEXT_CONTRAST_TARGET + 0.05,
        );
        step++
      )
        colors[key].color = mix(original, destination, step / 100);
      if (!sameColor(original, colors[key].color)) colors[key].rule += '.readable';
    }
  }
  if (format === 'glow') {
    // Keep source hues, but move generated text toward a readable foreground.
    // Same-format imports bypass this template and retain the supplied colors.
    for (const key of glow.filter((key) => key.endsWith('.color'))) {
      const background =
        colors[
          key === 'h1.color'
            ? 'h1.background_color'
            : key === 'code.color'
              ? 'code.background_color'
              : key === 'code_block.color'
                ? 'code_block.background_color'
                : 'document.background_color'
        ].color;
      const original = colors[key].color;
      const destination = luminance(background) > 0.4 ? rgba(0, 0, 0) : rgba(1, 1, 1);
      for (
        let step = 1;
        step <= 100 &&
        (contrast(colors[key].color, background, background) ?? 0) < TEXT_CONTRAST_TARGET + 0.05;
        step++
      )
        colors[key].color = mix(original, destination, step / 100);
      if (!sameColor(original, colors[key].color)) colors[key].rule += '.readable';
    }
  }
  return {
    format,
    name: source.name,
    description: '',
    variant: source.variant,
    colors,
    diagnostics: [],
    extras: [],
  };
}

export function completeApplication(
  format: ApplicationFormat,
  mapped: Record<string, Value>,
): Record<string, Value> {
  if (Object.hasOwn(DESKTOP_DEFAULTS, format))
    return Object.fromEntries(
      Object.entries(DESKTOP_DEFAULTS[format as DesktopAppFormat]).map(([key, color]) => [
        key,
        mapped[key] ?? value(parseQtColor(color), `${format}.default`),
      ]),
    );
  const background = Object.entries(mapped).find(
    ([key, value]) => role(format, key) === 'primary.background' && value.color.a > 0,
  )?.[1];
  const dark = background
    ? luminance(background.color) < 0.5
    : !Object.values(mapped).some((value) => luminance(value.color) > 0.75);
  const defaults: Record<string, Value> = {
    'primary.background': value(parseQtColor(dark ? '#15171C' : '#F7F5F0'), `${format}.default`),
    'primary.foreground': value(parseQtColor(dark ? '#E7E5E4' : '#1C1917'), `${format}.default`),
    'primary.dim_foreground': value(
      parseQtColor(dark ? '#8D93A1' : '#6B6862'),
      `${format}.default`,
    ),
    'selection.background': value(parseQtColor(dark ? '#315E7D' : '#C7DCF0'), `${format}.default`),
    'selection.text': value(parseQtColor(dark ? '#FFFFFF' : '#17212A'), `${format}.default`),
    'normal.red': value(parseQtColor('#D75F5F'), `${format}.default`),
    'normal.green': value(parseQtColor('#5FAF78'), `${format}.default`),
    'normal.yellow': value(parseQtColor('#D7AF5F'), `${format}.default`),
    'normal.blue': value(parseQtColor('#5F87D7'), `${format}.default`),
    'normal.magenta': value(parseQtColor('#AF87D7'), `${format}.default`),
    'normal.cyan': value(parseQtColor('#5FAFAF'), `${format}.default`),
    'normal.black': value(parseQtColor('#202225'), `${format}.default`),
    'normal.white': value(parseQtColor('#D7D7D7'), `${format}.default`),
    'bright.black': value(parseQtColor('#6B6B6B'), `${format}.default`),
    'bright.red': value(parseQtColor('#FF6B76'), `${format}.default`),
    'bright.green': value(parseQtColor('#86D98B'), `${format}.default`),
    'bright.yellow': value(parseQtColor('#FFE184'), `${format}.default`),
    'bright.blue': value(parseQtColor('#82B8FF'), `${format}.default`),
    'bright.magenta': value(parseQtColor('#D39BFF'), `${format}.default`),
    'bright.cyan': value(parseQtColor('#7BDADA'), `${format}.default`),
    'bright.white': value(parseQtColor('#FFFFFF'), `${format}.default`),
  };
  const completed = Object.fromEntries(
    APPLICATION_KEYS[format].map((key) => [key, mapped[key] ?? defaults[role(format, key)]]),
  );
  const inherit = (key: string, parent: string) => {
    if (!mapped[key])
      completed[key] = {
        ...completed[parent],
        origin: 'inherited',
        rule: `${format}.inherits.${parent}`,
      };
  };
  if (format === 'glow') {
    for (const key of [
      'paragraph.color',
      'text.color',
      'strong.color',
      'list.color',
      'code_block.color',
      'table.color',
    ])
      inherit(key, 'document.color');
    inherit('code.background_color', 'document.background_color');
    inherit('code_block.background_color', 'document.background_color');
  }
  if (format === 'konsole') {
    for (const key of APPLICATION_KEYS.konsole) {
      if (/Faint$|Intense$/.test(key)) inherit(key, key.replace(/Faint$|Intense$/, ''));
    }
  }
  if (format === 'nchat') {
    for (const key of APPLICATION_KEYS.nchat) {
      if (
        !key.startsWith('default_') &&
        (!mapped[key] || mapped[key].nativeLiteral === 'default')
      ) {
        const parent = key.endsWith('_bg') ? 'default_color_bg' : 'default_color_fg';
        completed[key] = {
          ...completed[parent],
          origin: mapped[key]?.origin ?? 'inherited',
          nativeLiteral: 'default',
          rule: `nchat.inherits.${parent}`,
        };
      }
    }
  }
  if (format === 'rio') {
    for (const key of rio.filter((key) => key.startsWith('dim-'))) {
      if (!mapped[key])
        completed[key] = {
          ...completed[key.slice(4)],
          color: mix(rgba(0, 0, 0), completed[key.slice(4)].color, 0.66),
          origin: 'inherited',
          rule: `rio.dim.${key.slice(4)}`,
        };
    }
    inherit('light-foreground', 'foreground');
  }
  if (format === 'halloy') {
    for (const key of APPLICATION_KEYS.halloy) {
      if (mapped[key] || key.startsWith('formatting.')) continue;
      completed[key] =
        key.startsWith('buffer.server_messages.') && mapped['buffer.server_messages.default']
          ? {
              ...mapped['buffer.server_messages.default'],
              origin: 'inherited',
              rule: 'halloy.server-message.default',
            }
          : value(rgba(0, 0, 0, 0), 'halloy.transparent-default');
    }
  }
  if (format === 'herdr') {
    inherit('active_row_bg', 'surface0');
    inherit('selection_bg', 'surface1');
  }
  if (format === 'pi-agent') {
    for (const [key, parent] of Object.entries({
      scrollbarTrack: 'muted',
      scrollbarThumb: 'text',
      searchMatchBg: 'selectedBg',
      searchMatchText: 'text',
      thinkingMax: 'thinkingXhigh',
    }))
      inherit(key, parent);
  }
  if (format === 'rofi') {
    inherit('*.background-alt', '*.background');
    for (const key of APPLICATION_KEYS.rofi.filter((key) => !key.startsWith('*.'))) {
      const parent = key.includes('selected.normal')
        ? key.endsWith('text-color')
          ? '*.selected-normal-foreground'
          : '*.selected-normal-background'
        : key.includes('urgent')
          ? '*.urgent'
          : key.includes('active')
            ? '*.active'
            : key === 'element.alternate.normal.background-color'
              ? '*.background-alt'
              : key.endsWith('background-color')
                ? '*.background'
                : '*.foreground';
      inherit(key, parent);
    }
  }
  return completed;
}

export function resolveApplicationDefaults(
  format: ApplicationFormat,
  values: Record<string, Value>,
) {
  if (format !== 'nchat') return;
  for (const [key, field] of Object.entries(values)) {
    if (field.nativeLiteral === 'default' && !key.startsWith('default_'))
      field.color = {
        ...values[key.endsWith('_bg') ? 'default_color_bg' : 'default_color_fg'].color,
      };
  }
}

const value = (color: Color, rule: string, sourcePaths: string[] = []): Value => ({
  color,
  origin: sourcePaths.length ? 'explicit' : 'inherited',
  sourcePaths,
  rule,
});

export function applicationTerminal(source: NativeTheme): Record<string, Value> {
  const mapped: Record<string, Value> = {};
  for (const [key, color] of Object.entries(source.colors)) {
    const semantic = role(source.format as ApplicationFormat, key);
    if (
      !mapped[semantic] ||
      (mapped[semantic].origin !== 'explicit' && color.origin === 'explicit')
    )
      mapped[semantic] = { ...color, nativeLiteral: undefined };
  }
  const primary: Record<ApplicationFormat, string[]> = {
    driftwm: ['decorations.bg_color', 'decorations.fg_color'],
    walker: ['window_bg_color', 'theme_fg_color'],
    'ytm-player': ['background', 'foreground'],
    glow: ['document.background_color', 'document.color'],
    herdr: ['panel_bg', 'text'],
    halloy: ['general.background', 'text.primary'],
    konsole: ['Background', 'Foreground'],
    nchat: ['default_color_bg', 'default_color_fg'],
    'pi-agent': ['userMessageBg', 'text'],
    rio: ['background', 'foreground'],
    rofi: ['*.background', '*.foreground'],
  };
  for (const [i, key] of primary[source.format as ApplicationFormat].entries()) {
    const semantic = i === 0 ? 'primary.background' : 'primary.foreground';
    if (source.colors[key].origin === 'explicit' || mapped[semantic]?.origin !== 'explicit')
      mapped[semantic] = { ...source.colors[key], nativeLiteral: undefined };
  }
  return mapped;
}

export function applicationColor(
  input: string | number,
  format: ApplicationFormat,
  key: string,
): Color {
  if (typeof input === 'number') {
    if (Object.hasOwn(DESKTOP_DEFAULTS, format))
      fail('APPLICATION_COLOR', 'This native format requires a literal color string.');
    if (!Number.isInteger(input) || input < 0 || input > 255)
      fail('APPLICATION_COLOR', 'Palette indices must be integers between 0 and 255.');
    return indexedColor(input);
  }
  const text = input.trim();
  if (
    format === 'ytm-player' &&
    /^rgb\(/i.test(text) &&
    (text.match(/\d+/g) ?? []).some((n) => Number(n) > 255)
  )
    fail('APPLICATION_COLOR', 'RGB components must be integers between 0 and 255.');
  if (format === 'driftwm' && !/^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(text))
    fail('APPLICATION_COLOR', 'DriftWM requires #RRGGBB or #RRGGBBAA.', { nativePath: key });
  if (
    format === 'ytm-player' &&
    !/^#[\da-f]{6}$/i.test(text) &&
    !/^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/i.test(text)
  )
    fail(
      'APPLICATION_COLOR',
      'Use literal #RRGGBB or rgb(r,g,b) ytm-player colors. Runtime ANSI colors are not resolved.',
      { nativePath: key },
    );
  if (
    (format === 'glow' || format === 'pi-agent' || format === 'nchat') &&
    /^\d{1,3}$/.test(text)
  ) {
    const index = Number(text);
    if (index <= 255) return indexedColor(index);
  }
  if (format === 'konsole') return parseKdeColor(text);
  if (format === 'nchat') {
    if (/^0x[\da-f]{6}$/i.test(text)) return parseQtColor('#' + text.slice(2));
    const names = [...ansi, 'gray', ...ansi.map((name) => `bright_${name}`)];
    const index = names.indexOf(text.toLowerCase());
    if (index >= 0) return indexedColor(index > 8 ? index - 1 : index);
  }
  if (
    (format === 'rio' ||
      format === 'rofi' ||
      format === 'halloy' ||
      format === 'driftwm' ||
      format === 'walker') &&
    /^#[\da-f]{8}$/i.test(text)
  ) {
    return rgba(
      parseInt(text.slice(1, 3), 16) / 255,
      parseInt(text.slice(3, 5), 16) / 255,
      parseInt(text.slice(5, 7), 16) / 255,
      parseInt(text.slice(7, 9), 16) / 255,
    );
  }
  try {
    const color = parseGtkColor(text, 'gtk4');
    if (!['halloy', 'rio', 'rofi', 'driftwm', 'walker'].includes(format) && color.a !== 1)
      fail('APPLICATION_ALPHA', `${format} does not support alpha in this color field.`);
    return color;
  } catch {
    fail('APPLICATION_COLOR', `Invalid ${format} color for ${key}.`, { nativePath: key });
  }
}

export function applicationColorText(format: ApplicationFormat, color: Color): string {
  if (format === 'walker') return gtkColorText(color);
  const rgb = toHex({ ...color, a: 1 });
  if (format === 'konsole')
    return [color.r, color.g, color.b].map((part) => Math.round(part * 255)).join(',');
  if (format === 'nchat') return '0x' + rgb.slice(1).toLowerCase();
  if (['rio', 'rofi', 'halloy', 'driftwm', 'walker'].includes(format) && color.a < 1)
    return (
      rgb +
      Math.round(color.a * 255)
        .toString(16)
        .padStart(2, '0')
        .toUpperCase()
    );
  return rgb;
}

export function applicationLabel(key: string): string {
  return key
    .replace(/^\*\./, '')
    .replaceAll('.', ' › ')
    .replaceAll('_', ' ')
    .replaceAll('-', ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (letter) => letter.toUpperCase());
}

const PAIRS: Partial<Record<ApplicationFormat, [string, string, string][]>> = {
  driftwm: [['Title bar', 'decorations.fg_color', 'decorations.bg_color']],
  walker: [
    ['Launcher text', 'theme_fg_color', 'window_bg_color'],
    ['Error message', 'error_fg_color', 'error_bg_color'],
  ],
  'ytm-player': [
    ['Main text', 'text', 'background'],
    ['Secondary text', 'muted_text', 'background'],
    ['Selected track', 'text', 'selected_item'],
    ['Playback text', 'text', 'playback_bar_bg'],
    ['Current lyrics', 'lyrics_current', 'background'],
    ['Upcoming lyrics', 'lyrics_upcoming', 'background'],
  ],
  glow: [
    ['Document text', 'document.color', 'document.background_color'],
    ['Heading', 'h1.color', 'h1.background_color'],
    ['Inline code', 'code.color', 'code.background_color'],
    ['Code block', 'code_block.color', 'code_block.background_color'],
    ['Section heading', 'h2.color', 'document.background_color'],
    ['Link text', 'link_text.color', 'document.background_color'],
    ['Link URL', 'link.color', 'document.background_color'],
  ],
  herdr: [
    ['Main text', 'text', 'panel_bg'],
    ['Secondary text', 'subtext0', 'sidebar_bg'],
    ['Active workspace', 'text', 'active_row_bg'],
    ['Active workspace detail', 'subtext0', 'active_row_bg'],
    ['Inactive tab', 'subtext0', 'surface0'],
    ['Active tab', 'panel_bg', 'accent'],
  ],
  halloy: [
    ['Primary text', 'text.primary', 'general.background'],
    ['Buffer text', 'text.primary', 'buffer.background'],
    ['Input text', 'text.primary', 'buffer.background_text_input'],
  ],
  konsole: [
    ['Terminal text', 'Foreground', 'Background'],
    ['Faint text', 'ForegroundFaint', 'Background'],
    ['Intense text', 'ForegroundIntense', 'Background'],
  ],
  nchat: [
    ['Default text', 'default_color_fg', 'default_color_bg'],
    ['Entry text', 'entry_color_fg', 'entry_color_bg'],
    ['Status text', 'status_color_fg', 'status_color_bg'],
  ],
  'pi-agent': [
    ['User message', 'userMessageText', 'userMessageBg'],
    ['Custom message', 'customMessageText', 'customMessageBg'],
    ['Tool output', 'toolOutput', 'toolPendingBg'],
    ['Search match', 'searchMatchText', 'searchMatchBg'],
  ],
  rio: [
    ['Terminal text', 'foreground', 'background'],
    ['Selected text', 'selection-foreground', 'selection-background'],
    ['Search match', 'search-match-foreground', 'search-match-background'],
    ['Focused match', 'search-focused-match-foreground', 'search-focused-match-background'],
    ['Hint', 'hint-foreground', 'hint-background'],
  ],
  rofi: [
    ['Launcher text', '*.foreground', '*.background'],
    [
      'Selected result',
      'element.selected.normal.text-color',
      'element.selected.normal.background-color',
    ],
    ['Normal result', 'element.normal.normal.text-color', 'element.normal.normal.background-color'],
  ],
};

export function applicationChecks(
  format: ApplicationFormat,
  colors: Record<string, Color>,
  values: Record<string, Value> = {},
): ContrastCheck[] {
  const unknown = (key: string): boolean => {
    if (!values[key]?.nativeLiteral) return false;
    if (format === 'nchat' && !key.startsWith('default_'))
      return !!values[key.endsWith('_bg') ? 'default_color_bg' : 'default_color_fg']?.nativeLiteral;
    return true;
  };
  return (PAIRS[format] ?? []).map(([label, foreground, background], index) => {
    const backing = colors[background].a < 1 ? rgba(0, 0, 0, 0) : colors[background];
    const ratio =
      unknown(foreground) || unknown(background)
        ? null
        : contrast(colors[foreground], colors[background], backing);
    return {
      id: `${format}-${index}`,
      label,
      foreground,
      background,
      backing,
      ratio,
      passes: ratio === null ? null : ratio >= TEXT_CONTRAST_TARGET,
    };
  });
}

export function applicationVariant(format: ApplicationFormat, colors: Record<string, Value>) {
  const key =
    format === 'driftwm'
      ? 'decorations.bg_color'
      : format === 'walker'
        ? 'window_bg_color'
        : format === 'konsole'
          ? 'Background'
          : format === 'glow'
            ? 'document.background_color'
            : format === 'halloy'
              ? 'general.background'
              : format === 'herdr'
                ? 'panel_bg'
                : format === 'nchat'
                  ? 'default_color_bg'
                  : format === 'pi-agent'
                    ? 'userMessageBg'
                    : format === 'rofi'
                      ? '*.background'
                      : 'background';
  return luminance(colors[key].color) > 0.4 ? 'light' : 'dark';
}
