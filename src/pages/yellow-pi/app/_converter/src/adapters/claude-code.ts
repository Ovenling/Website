import {
  CLAUDE_BASES,
  CLAUDE_ROLES,
  claudeColor,
  claudeColorText,
  claudeKey,
} from '../core/claude-code-profile';
import { decode } from '../core/input';
import { jsonObject, readJson } from '../core/json-reader';
import {
  fail,
  type ClaudeCodeOptions,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';

export function parseClaudeCode(file: InputFile): NativeTheme {
  const doc = readJson(decode(file), file.name, false);
  if (!jsonObject(doc) || (doc.overrides !== undefined && !jsonObject(doc.overrides)))
    fail('CLAUDE_CODE_THEME', 'A Claude Code theme needs an overrides object.');
  const base = doc.base ?? 'dark';
  if (!(CLAUDE_BASES as readonly unknown[]).includes(base))
    fail('CLAUDE_CODE_BASE', 'Choose a Claude Code dark, light, daltonized, or ANSI base preset.');
  const colors: Record<string, Value> = Object.create(null),
    extras: string[] = [];
  for (const [token, input] of Object.entries(doc.overrides ?? {})) {
    if (!Object.hasOwn(CLAUDE_ROLES, token) || typeof input !== 'string') {
      extras.push(`overrides.${token}`);
      continue;
    }
    try {
      colors[claudeKey(token)] = {
        ...claudeColor(input),
        origin: 'explicit',
        sourcePaths: [`${file.id}:overrides.${token}`],
        rule: 'claude-code.explicit',
      };
    } catch {
      extras.push(`overrides.${token}`);
    }
  }
  if (!Object.keys(colors).length)
    fail(
      'CLAUDE_CODE_EMPTY',
      'This theme has no supported color overrides. Add colors in Claude Code’s /theme editor, then open the saved JSON file.',
    );
  return {
    format: 'claude-code',
    name:
      typeof doc.name === 'string' && doc.name.trim()
        ? doc.name
        : file.name.replace(/\.json$/i, ''),
    description: '',
    variant: String(base).startsWith('light') ? 'light' : 'dark',
    colors,
    claudeCodeOptions: { base: base as ClaudeCodeOptions['base'] },
    diagnostics: [],
    extras,
  };
}
export function serializeClaudeCode(
  name: string,
  colors: Record<string, Value>,
  options: ClaudeCodeOptions,
): string {
  return (
    JSON.stringify(
      {
        name,
        base: options.base,
        overrides: Object.fromEntries(
          Object.entries(colors).map(([key, value]) => [
            key.slice('overrides.'.length),
            claudeColorText(value),
          ]),
        ),
      },
      null,
      2,
    ) + '\n'
  );
}
