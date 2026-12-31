import type { CompositorSpec } from './compositor-profile';

export const SWAY_PARTS = ['border', 'background', 'text', 'indicator', 'child_border'] as const;
// sway 793a1f0 / scroll a774a06: config.c and commands/client.c.
export const SWAY_CLIENTS = {
  focused: ['#4c7899', '#285577', '#ffffff', '#2e9ef4', '#285577'],
  focused_inactive: ['#333333', '#5f676a', '#ffffff', '#484e50', '#5f676a'],
  unfocused: ['#333333', '#222222', '#888888', '#292d2e', '#222222'],
  urgent: ['#2f343a', '#900000', '#ffffff', '#900000', '#900000'],
  focused_tab_title: ['#333333', '#5f676a', '#ffffff'],
};
export const SCROLL_CLIENTS = {
  ...SWAY_CLIENTS,
  pinned: ['#beeeef', '#000000', '#ffffff', '#efeebe', '#beeeef'],
  pinned_focused: ['#6e8eef', '#000000', '#ffffff', '#efeebe', '#6e8eef'],
  selected: ['#009000', '#000000', '#ffffff', '#00b000', '#00b000'],
  selected_focused: ['#009090', '#000000', '#ffffff', '#00b000', '#009090'],
  sticky: ['#beeeef', '#000000', '#ffffff', '#efeebe', '#beeeef'],
  sticky_focused: ['#6e8eef', '#000000', '#ffffff', '#efeebe', '#6e8eef'],
};
export const SCROLL_SINGLE_COLORS = {
  jump_labels_color: ['#159e3080', 'text'],
  jump_labels_background: ['#00000000', 'surface'],
  workspace_labels_color: ['#a54242', 'text'],
  workspace_labels_background: ['#00000000', 'surface'],
  'default_decoration.shadow_color': ['#00000070', 'shadow'],
  'default_decoration.dim_color': ['#00000040', 'dim'],
} satisfies CompositorSpec;
function clientSpecs(clients: Record<string, string[]>): CompositorSpec {
  return Object.fromEntries(
    Object.entries(clients).flatMap(([state, defaults]) => {
      const active = state === 'focused' || state.endsWith('_focused');
      return defaults.map((color, i) => [
        `client.${state}.${SWAY_PARTS[i]}`,
        [
          color,
          i === 2
            ? active
              ? 'activeFg'
              : 'inactiveFg'
            : i === 1
              ? state === 'urgent'
                ? 'urgent'
                : active
                  ? 'activeBg'
                  : 'inactiveBg'
              : state === 'urgent'
                ? 'urgent'
                : active
                  ? 'activeBorder'
                  : 'inactiveBorder',
        ],
      ]);
    }),
  );
}
export const SWAY_SPEC: CompositorSpec = {
  'output.*.background': ['#000000', 'desktop'],
  ...clientSpecs(SWAY_CLIENTS),
};
export const SCROLL_SPEC: CompositorSpec = {
  'output.*.background': ['#000000', 'desktop'],
  ...clientSpecs(SCROLL_CLIENTS),
  ...SCROLL_SINGLE_COLORS,
};
// Native swaybar / scrollbar colors are imported only when the source supplies a bar.
// A conversion from another format does not add a bar to the user's configuration.
export const SWAY_BAR_COLORS = {
  background: ['#000000'],
  statusline: ['#ffffff'],
  separator: ['#666666'],
  focused_background: ['#000000'],
  focused_statusline: ['#ffffff'],
  focused_separator: ['#666666'],
  focused_workspace: ['#4c7899', '#285577', '#ffffff'],
  active_workspace: ['#333333', '#5f676a', '#ffffff'],
  inactive_workspace: ['#333333', '#222222', '#888888'],
  urgent_workspace: ['#2f343a', '#900000', '#ffffff'],
  binding_mode: ['#2f343a', '#900000', '#ffffff'],
};
export const BAR_PARTS = ['border', 'background', 'text'] as const;
export function swayBarDefaults(prefix: string): Record<string, string> {
  return Object.fromEntries(
    Object.entries(SWAY_BAR_COLORS).flatMap(([key, colors]) =>
      colors.map((color, i) => [
        `${prefix}.${key}${colors.length === 1 ? '' : `.${BAR_PARTS[i]}`}`,
        color,
      ]),
    ),
  );
}
export function swayLabel(key: string): string | undefined {
  if (key === 'output.*.background') return 'Desktop background';
  if (/^output\.\d+\.background$/.test(key))
    return `Output ${Number(key.split('.')[1]) + 1} background`;
  if (key in SCROLL_SINGLE_COLORS)
    return (
      {
        jump_labels_color: 'Jump label text',
        jump_labels_background: 'Jump label background',
        workspace_labels_color: 'Workspace label text',
        workspace_labels_background: 'Workspace label background',
        'default_decoration.shadow_color': 'Window shadow',
        'default_decoration.dim_color': 'Inactive window dimming',
      } as Record<string, string>
    )[key];
  if (!/^client\.|^bar\.\d+\./.test(key)) return;
  return key
    .replace(/^client\./, '')
    .replace(/^bar\.(\d+)\.colors\./, (_, index) => `Bar ${+index + 1} `)
    .replace(/child_border$/, 'window border')
    .replace(/\.border$/, ' title border')
    .replace(/\.background$/, ' background')
    .replace(/\.text$/, ' text')
    .replace(/\.indicator$/, ' split indicator')
    .replace(/[._]/g, ' ')
    .replace(/^./, (c) => c.toUpperCase());
}
