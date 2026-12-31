import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseClaudeCode } from '../../src/adapters/claude-code';
import { parseCodex } from '../../src/adapters/codex';
import { nativeColorText, parseColorEdit, parseNative } from '../../src/adapters/registry';
import { CLAUDE_BASES, CLAUDE_ROLES, claudeColor } from '../../src/core/claude-code-profile';
import { codexColor, codexDiffKey } from '../../src/core/codex-profile';
import { batColor, batStyle } from '../../src/core/bat-profile';
import { colorOpacity } from '../../src/core/color-capabilities';
import { toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import { FORMATS, type Format, type InputFile, type Job } from '../../src/core/types';
import { butterlight } from '../fixtures/themes';

const fixture = (name: string) =>
  textFile(name, readFileSync(new URL('../fixtures/' + name, import.meta.url), 'utf8'));
const claude = fixture('ClaudeCode.json'),
  codex = fixture('Codex.tmTheme');
const job = (
  file: InputFile,
  source: Format | 'auto',
  target: Format,
  overrides: Record<string, string> = {},
): Job => ({
  files: [file],
  rootId: file.id,
  options: { source, target, overrides, selection: 'row', replaceParent: false },
});
const custom = (overrides: object, base = 'dark') =>
  textFile('custom.json', JSON.stringify({ base, overrides }));

describe('Claude Code custom themes', () => {
  it('detects JSON overrides and preserves sparse presets and ANSI references', () => {
    expect(detect(new TextDecoder().decode(claude.bytes)).formats).toEqual(['claude-code']);
    const input = parseClaudeCode(claude);
    expect(Object.keys(input.colors)).toHaveLength(11);
    const output = convert(job(claude, 'auto', 'claude-code'));
    expect(JSON.parse(output.text)).toEqual(JSON.parse(new TextDecoder().decode(claude.bytes)));
    expect(output.fields.find((f) => f.key === 'overrides.warning')?.nativeLiteral).toBe(
      'ansi:yellow',
    );
    expect(output.fields.find((f) => f.key === 'overrides.text')?.sourcePaths).toEqual([
      `${claude.id}:overrides.text`,
    ]);
  });
  it.each(CLAUDE_BASES)('keeps the %s base without inventing overrides', (base) => {
    const result = convert(job(custom({ claude: '#abc' }, base), 'auto', 'claude-code'));
    expect(result.claudeCodeOptions?.base).toBe(base);
    expect(result.variant).toBe(base.startsWith('light') ? 'light' : 'dark');
    expect(JSON.parse(result.text).overrides).toEqual({ claude: '#AABBCC' });
  });
  it.each([
    ['#a1b', '#AA11BB'],
    ['rgb(1, 2, 255)', '#0102FF'],
    ['ansi256(196)', '#FF0000'],
    ['ansi:cyanBright', '#00FFFF'],
  ])('reads native color %s', (input, hex) => {
    expect(toHex(claudeColor(input).color)).toBe(hex);
  });
  it.each([
    '#abcd',
    '#11223344',
    'rgba(1,2,3,0.5)',
    'rgb(256,0,0)',
    'ansi256(256)',
    'ansi:purple',
    'red',
  ])('rejects unsupported color edits %s', (input) => {
    expect(() => parseColorEdit('claude-code', 'overrides.text', input)).toThrow();
  });
  it('ignores unknown and invalid native entries, but rejects empty and malformed themes', () => {
    const theme = parseClaudeCode(
      custom({ text: '#fff', wrongToken: '#123', error: '#bad-color', success: false }),
    );
    expect(Object.keys(theme.colors)).toEqual(['overrides.text']);
    expect(theme.extras).toHaveLength(3);
    expect(() => parseClaudeCode(custom({}))).toThrow(/no supported color overrides/);
    expect(() => parseClaudeCode(custom({ text: '#fff' }, 'custom:parent'))).toThrow(/base preset/);
    expect(() =>
      parseClaudeCode(textFile('x.json', '{"overrides":{"text":"#fff","text":"#000"}}')),
    ).toThrow(/Duplicate/);
    expect(() => parseClaudeCode(textFile('x.json', '{"overrides":{"text":"#fff",}}'))).toThrow();
    expect(() =>
      parseClaudeCode(textFile('x.json', '{/* comment */ "overrides":{"text":"#fff"}}')),
    ).toThrow();
  });
  it('changes ANSI tokens into fixed RGB on edit and does not offer opacity', () => {
    expect(colorOpacity('claude-code', 'overrides.text')).toBe('none');
    expect(nativeColorText('claude-code', 'overrides.warning', claudeColor('ansi256(123)'))).toBe(
      'ansi256(123)',
    );
    const result = convert(job(claude, 'auto', 'claude-code', { 'overrides.warning': '#ABCDEF' }));
    expect(JSON.parse(result.text).overrides.warning).toBe('#ABCDEF');
  });
  it('repairs known message backgrounds without claiming to know the terminal background', () => {
    const result = convert(
      job(
        custom({ text: '#222222', userMessageBackground: '#222222', error: 'ansi:red' }),
        'auto',
        'claude-code',
      ),
    );
    expect(result.checks).toHaveLength(1);
    expect(result.checks[0].passes).toBe(false);
    const repair = suggestRepair(result, result.checks[0].id)!;
    expect(repair.checks.every((c) => c.passes)).toBe(true);
    expect(JSON.parse(result.text).overrides.text).toBe('#222222');
  });
});

describe('Codex syntax themes', () => {
  it('reads and re-exports TextMate scopes, styles and custom diff backgrounds', () => {
    const result = convert(job(codex, 'codex', 'codex'));
    const native = parseCodex(textFile(result.filename, result.text));
    expect(native.batOptions).toEqual(result.batOptions);
    expect(codexDiffKey(result.batOptions, 'inserted')).toBe('rules.4.background');
    expect(codexDiffKey(result.batOptions, 'deleted')).toBe('rules.5.background');
    expect(
      batStyle(native.batOptions, ['source.rust', 'comment.line.double-slash.rust']),
    ).toMatchObject({ foreground: 'rules.0.foreground', fontStyle: 'italic' });
    expect(native.colors['settings.gutterForeground']).toBeUndefined();
  });
  it('distinguishes ANSI foreground markers from literal diff RGB backgrounds', () => {
    expect(codexColor('#01020300', 'rules.0.foreground')).toEqual(batColor('#01020300'));
    expect(toHex(codexColor('#01020300', 'rules.0.background').color)).toBe('#010203');
    expect(codexColor('#11223301', 'rules.0.foreground').color.a).toBe(0);
    expect(toHex(codexColor('#11223301', 'rules.0.background').color)).toBe('#112233');
    expect(toHex(codexColor('#abc', 'rules.0.foreground').color)).toBe('#0A0B0C');
    expect(colorOpacity('codex', 'rules.0.background')).toBe('none');
    const result = convert(
      job(codex, 'codex', 'codex', {
        'rules.4.background': '#01020300',
        'rules.0.foreground': '#01000000',
      }),
    );
    expect(
      parseCodex(textFile('edited.tmTheme', result.text)).colors['rules.4.background']
        .nativeLiteral,
    ).toBe('#01020300');
    expect(result.checks.find((c) => c.foreground === 'rules.0.foreground')?.passes).toBeNull();
  });
  it('prefers markup backgrounds and falls back to diff scopes without using the global background', () => {
    expect(
      codexDiffKey(
        {
          rules: [
            { scope: 'diff.inserted', background: true },
            { scope: 'markup.inserted', foreground: true },
          ],
          settings: {},
          metadata: {},
        },
        'inserted',
      ),
    ).toBe('rules.0.background');
    expect(codexDiffKey({ rules: [], settings: {}, metadata: {} }, 'inserted')).toBeUndefined();
  });
  it('creates syntax and diff colors without pretending to recolor the terminal UI', () => {
    const result = convert(job(butterlight, 'auto', 'codex'));
    expect(result.fields).toHaveLength(20);
    expect(result.fields.find((f) => f.key === 'settings.caret')).toBeUndefined();
    expect(result.checks.every((c) => c.background.startsWith('rules.'))).toBe(true);
  });
  it('preserves imported bat syntax when converting to Codex', () => {
    const bat = fixture('Bat.tmTheme');
    const source = parseNative('bat', bat);
    const result = convert(job(bat, 'bat', 'codex'));
    expect(result.batOptions).toEqual(source.batOptions);
    expect(result.fields.find((f) => f.key === 'rules.0.foreground')?.color).toEqual(
      source.colors['rules.0.foreground'].color,
    );
    const back = convert(job(textFile(result.filename, result.text), 'codex', 'bat'));
    expect(back.batOptions).toEqual(source.batOptions);
    for (const [key, value] of Object.entries(source.colors))
      expect(back.fields.find((field) => field.key === key)?.color).toEqual(value.color);
  });
});

for (const [source, file] of [
  ['claude-code', claude],
  ['codex', codex],
] as const)
  for (const target of FORMATS)
    it(`${source} ↔ ${target} verifies exported colors`, () => {
      const result = convert(job(file, source, target));
      expect(result.text).toBe(convert(job(file, source, target)).text);
      expect(
        Object.keys(parseNative(target, textFile(result.filename, result.text)).colors).length,
      ).toBeGreaterThan(0);
      const back = convert(job(textFile(result.filename, result.text), target, source));
      expect(back.fields.length).toBeGreaterThan(0);
    });
it('maps all documented Claude Code tokens from another palette', () => {
  const result = convert(job(butterlight, 'auto', 'claude-code'));
  expect(result.fields).toHaveLength(Object.keys(CLAUDE_ROLES).length);
  expect(result.fields).toHaveLength(62);
  expect(result.fields.every((f) => f.color.a === 1)).toBe(true);
});
