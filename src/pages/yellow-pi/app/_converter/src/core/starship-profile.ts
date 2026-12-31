import { ANSI_NAMES } from './alacritty-profile';
import { parseQtColor } from './color';
import { fixedTerminal, indexedColor, terminalValue } from './terminal-profile';
import type { Value } from './types';

export const STARSHIP_BACKDROP = '#1e1e2e';
export const STARSHIP_TEXT = '#cdd6f4';
export function starshipSurfaceKey(keys: string[], foreground = false): string | undefined {
  const names = foreground
    ? ['yp_foreground', 'foreground', 'fg', 'fg0']
    : ['yp_background', 'background', 'bg', 'bg0'];
  return names.map((name) => 'palette.' + name).find((key) => keys.includes(key));
}
export function starshipTerminal(colors: Record<string, Value>): Record<string, Value> {
  const mapped: Record<string, Value> = Object.create(null);
  for (const foreground of [false, true]) {
    const key = starshipSurfaceKey(Object.keys(colors), foreground);
    mapped[foreground ? 'primary.foreground' : 'primary.background'] = key
      ? fixedTerminal(colors[key])
      : terminalValue(
          parseQtColor(foreground ? STARSHIP_TEXT : STARSHIP_BACKDROP),
          'starship.illustrative-terminal',
        );
  }
  const promptRoles: Record<string, string[]> = {
    blue: ['directory.style.foreground'],
    magenta: ['git_branch.style.foreground'],
    yellow: ['cmd_duration.style.foreground', 'git_status.style.foreground'],
    green: ['character.success_symbol.inline0.foreground'],
    red: ['character.error_symbol.inline0.foreground'],
  };
  for (let i = 0; i < 16; i++) {
    const name = ANSI_NAMES[i % 8],
      alias = `${i >= 8 ? 'bright_' : ''}${name}`;
    const keys = [
      `palette.yp_${alias}`,
      `palette.${alias}`,
      `palette.${alias.replace('magenta', 'purple')}`,
      `palette.${alias.replace('_', '-')}`,
      ...(i < 8 ? (promptRoles[name] ?? []) : []),
    ];
    const key = keys.find((key) => colors[key]?.color.a === 1);
    mapped[`${i < 8 ? 'normal' : 'bright'}.${name}`] = key
      ? fixedTerminal(colors[key])
      : terminalValue(indexedColor(i), 'starship.illustrative-ansi');
  }
  return mapped;
}
