import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseAntigravityIde } from '../../src/adapters/antigravity-ide';
import { nativeColorText, parseColorEdit, parseNative } from '../../src/adapters/registry';
import {
  editorColor,
  editorColorText,
  editorKey,
  editorStyle,
} from '../../src/core/editor-profile';
import { colorOpacity } from '../../src/core/color-capabilities';
import { toHex } from '../../src/core/color';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { readJson } from '../../src/core/json-reader';
import { suggestRepair } from '../../src/core/repair';
import { editorExtension, crc32 } from '../../src/core/theme-extension';
import { FORMATS, type Format, type Job } from '../../src/core/types';

const text = readFileSync(new URL('../fixtures/AntigravityIDE.json', import.meta.url), 'utf8');
const fixture = textFile('Harbor.json', text);
const job = (
  file = fixture,
  target: Format = 'antigravity-ide',
  overrides: Record<string, string> = {},
): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});

describe('Antigravity IDE themes', () => {
  it('reads workbench colors, ordered scopes, semantic styles, custom color IDs and alpha', () => {
    expect(detect(text).formats).toEqual(['vscode']);
    const source = parseAntigravityIde(fixture);
    expect(source.editorOptions?.rules[0]).toEqual({
      name: 'Comment',
      scope: ['comment', 'punctuation.definition.comment'],
      foreground: true,
      fontStyle: 'italic',
    });
    expect(source.editorOptions?.semantic).toEqual([
      { selector: 'variable.readonly', shorthand: false, foreground: true, bold: true },
      { selector: 'function:rust', shorthand: true, foreground: true },
    ]);
    expect(source.colors['colors.customExtension.decoration'].color.a).toBe(128 / 255);
    const result = convert(job());
    expect(JSON.parse(result.text).colors['editor.selectionBackground']).toBe('#82AAFF55');
    expect(JSON.parse(result.text).semanticTokenColors['variable.readonly']).toEqual({
      foreground: '#F78C6C',
      bold: true,
    });
    expect(parseAntigravityIde(textFile(result.filename, result.text)).editorOptions).toEqual(
      source.editorOptions,
    );
  });
  it('supports JSONC without stripping comment markers or commas from strings', () => {
    const raw =
      '/* theme */ {"name":"https://example.test/a,}", "colors":{"editor.foreground":"#123",}, // comment\n}';
    const result = parseAntigravityIde(textFile('a.jsonc', raw));
    expect(result.name).toBe('https://example.test/a,}');
    expect(toHex(result.colors[editorKey('editor.foreground')].color)).toBe('#112233');
    expect(readJson('{"__proto__":{"polluted":true}}')).toHaveProperty('__proto__');
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
  it('bridges editor roots and syntax colors when terminal overrides are omitted', () => {
    const result = convert(job(fixture, 'ghostty'));
    const native = parseNative('ghostty', textFile(result.filename, result.text));
    expect(toHex(native.colors.background.color)).toBe('#18212B');
    expect(toHex(native.colors.foreground.color)).toBe('#E4EAF0');
    expect(toHex(native.colors['palette.2'].color)).toBe('#C3E88D');
    expect(toHex(native.colors['palette.4'].color)).toBe('#82AAFF');
  });
  it.each(['#ABC', '#ABCD', '#112233', '#11223344'])('uses RGBA-last semantics for %s', (input) => {
    const color = editorColor(input);
    expect(editorColor(editorColorText(color))).toEqual(color);
    expect(parseColorEdit('antigravity-ide', 'colors.editor.foreground', input).color).toEqual(
      color,
    );
    expect(nativeColorText('antigravity-ide', 'colors.editor.foreground', { color })).toBe(
      editorColorText(color),
    );
  });
  it('preserves transparency when a color is edited', () => {
    const result = convert(
      job(fixture, 'antigravity-ide', { 'colors.editor.selectionBackground': '#12345678' }),
    );
    expect(JSON.parse(result.text).colors['editor.selectionBackground']).toBe('#12345678');
    expect(colorOpacity('antigravity-ide', 'colors.editor.selectionBackground')).toBe('alpha');
  });
  it('loads only uploaded include files, flattens parents and honors default resets', () => {
    const child = textFile(
      'child.json',
      JSON.stringify({
        include: './themes/parent.json',
        colors: { 'editor.foreground': '#123456', 'editor.background': 'default' },
        tokenColors: [{ scope: 'keyword', settings: { foreground: '#FF0000' } }],
      }),
    );
    const parent = textFile(
      'parent.json',
      JSON.stringify({
        type: 'light',
        colors: { 'editor.background': '#123456', 'editor.foreground': '#ABCDEF' },
        tokenColors: [
          { scope: 'keyword', settings: { foreground: '#0000FF', fontStyle: 'italic' } },
        ],
      }),
    );
    expect(() => parseAntigravityIde(child)).toThrow(/Choose parent.json/);
    const source = parseAntigravityIde(child, [child, parent]);
    expect(toHex(source.colors['colors.editor.background'].color)).toBe('#FFFFFF');
    expect(toHex(source.colors['colors.editor.foreground'].color)).toBe('#123456');
    expect(source.editorOptions?.rules).toHaveLength(2);
    expect(source.colors['tokenColors.0.foreground'].sourcePaths).toEqual([
      'parent.json:tokenColors[0].settings.foreground',
    ]);
    expect(editorStyle(source.editorOptions, 'keyword.control.rust')).toEqual({
      foreground: 'tokenColors.1.foreground',
      fontStyle: 'italic',
    });
    const result = convert({ ...job(child), files: [child, parent] });
    expect(JSON.parse(result.text).include).toBeUndefined();
    expect(parseAntigravityIde(textFile(result.filename, result.text)).editorOptions).toEqual(
      source.editorOptions,
    );
    const cyclic = textFile('parent.json', '{"include":"child.json"}');
    expect(() => parseAntigravityIde(child, [child, cyclic])).toThrow(/cycle/);
    expect(() => parseAntigravityIde(child, [child], true)).not.toThrow();
  });
  it('reads a local TextMate dependency using editor color semantics, independently of bat', () => {
    const root = textFile('theme.json', '{"tokenColors":"theme.tmTheme"}');
    const plist = textFile(
      'theme.tmTheme',
      '<plist version="1.0"><dict><key>settings</key><array><dict><key>settings</key><dict><key>foreground</key><string>#ABC</string></dict></dict><dict><key>scope</key><string>comment</string><key>settings</key><dict><key>foreground</key><string>#11223344</string></dict></dict></array></dict></plist>',
    );
    const source = parseAntigravityIde(root, [root, plist]);
    expect(toHex(source.colors['colors.editor.foreground'].color)).toBe('#AABBCC');
    expect(source.colors['tokenColors.0.foreground'].color.a).toBe(68 / 255);
    expect(convert({ ...job(root), files: [root, plist] }).text).toContain('#11223344');
  });
  it('merges inherited semantic properties and previews language-specific syntax', () => {
    const parent = textFile(
      'parent.json',
      JSON.stringify({
        semanticHighlighting: true,
        semanticTokenColors: {
          'function:rust': { foreground: '#112233', bold: true },
          'variable.readonly': '#445566',
        },
      }),
    );
    const child = textFile(
      'child.json',
      JSON.stringify({
        include: 'parent.json',
        semanticTokenColors: {
          'function:rust': '#AABBCC',
          'variable.readonly': { italic: true },
        },
      }),
    );
    const result = convert({ ...job(child), files: [child, parent] });
    const doc = JSON.parse(result.text);
    expect(doc.semanticTokenColors['function:rust']).toEqual({ foreground: '#AABBCC', bold: true });
    expect(doc.semanticTokenColors['variable.readonly']).toEqual({
      foreground: '#445566',
      italic: true,
    });
    expect(editorStyle(result.editorOptions, 'entity.name.function.rust')).toEqual({
      foreground: 'semanticTokenColors.0.foreground',
      fontStyle: 'bold',
    });
  });
  it('adds a foreground to an inherited style-only semantic rule', () => {
    const parent = textFile('parent.json', '{"semanticTokenColors":{"function":{"bold":true}}}');
    const child = textFile(
      'child.json',
      '{"include":"parent.json","semanticTokenColors":{"function":"#123456"}}',
    );
    const result = convert({ ...job(child), files: [child, parent] });
    expect(JSON.parse(result.text).semanticTokenColors.function).toEqual({
      foreground: '#123456',
      bold: true,
    });
  });
  it('keeps scope-less modern rules from replacing editor foreground and uses the last equal scope', () => {
    const file = textFile(
      'a.json',
      JSON.stringify({
        colors: { 'editor.foreground': '#123456' },
        tokenColors: [
          { settings: { foreground: '#FF0000' } },
          { scope: 'string', settings: { foreground: '#00FF00', fontStyle: 'bold' } },
          { scope: 'string', settings: { foreground: '#0000FF', fontStyle: '' } },
        ],
      }),
    );
    const source = parseAntigravityIde(file);
    expect(toHex(source.colors['colors.editor.foreground'].color)).toBe('#123456');
    expect(editorStyle(source.editorOptions, 'string.quoted.rust')).toEqual({
      foreground: 'tokenColors.2.foreground',
      fontStyle: '',
    });
  });
  it.each([
    '{"colors":{"editor.foreground":"red"}}',
    '{"colors":{"editor.foreground":"#12345"}}',
    '{"colors":[]}',
    '{"tokenColors":true}',
    '{"semanticTokenColors":{"type":{"italic":"true"}}}',
    '{"semanticTokenColors":{"bad selector":"#FFFFFF"}}',
    '{"colors":{},"colors":{}}',
    '{"colors":{},"x":1e999}',
    '{"colors":{},"x": (() => 1)()}',
    '{"colors":{},/* open comment',
    '{"colors":{"x;color:red":"#FFFFFF"}}',
  ])('rejects malformed themes as data: %s', (raw) =>
    expect(() => parseAntigravityIde(textFile('a.json', raw))).toThrow(),
  );
  it('previews repairs for muted syntax without modifying the original theme', () => {
    const result = convert(job());
    const check = result.checks.find((c) => c.foreground === 'tokenColors.0.foreground')!;
    expect(check.passes).toBe(false);
    const repair = suggestRepair(result, check.id)!;
    expect(repair).not.toBeNull();
    expect(repair.changes.every((change) => editorColorText(change.after) !== '#FFFFFF')).toBe(
      true,
    );
    const changed = convert(
      job(
        fixture,
        'antigravity-ide',
        Object.fromEntries(repair.changes.map((c) => [c.key, editorColorText(c.after)])),
      ),
    );
    expect(changed.checks.find((c) => c.id === check.id)?.passes).toBe(true);
    expect(JSON.parse(result.text).tokenColors[0].settings.foreground).toBe('#55616D');
  });
  it('packages a deterministic theme-only VSIX with escaped metadata and matching contributions', () => {
    const result = convert(job()),
      bytes = editorExtension('A & B <C> "D"', result.text, result.editorOptions!);
    expect(bytes).toEqual(editorExtension('A & B <C> "D"', result.text, result.editorOptions!));
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
    const view = new DataView(bytes.buffer),
      files: Record<string, string> = {};
    let offset = 0;
    while (view.getUint32(offset, true) === 0x04034b50) {
      expect(view.getUint16(offset + 8, true)).toBe(0);
      const size = view.getUint32(offset + 18, true),
        nameLength = view.getUint16(offset + 26, true);
      const name = new TextDecoder().decode(bytes.slice(offset + 30, offset + 30 + nameLength));
      const data = bytes.slice(offset + 30 + nameLength, offset + 30 + nameLength + size);
      expect(view.getUint32(offset + 14, true)).toBe(crc32(data));
      files[name] = new TextDecoder().decode(data);
      offset += 30 + nameLength + size;
    }
    expect(Object.keys(files)).toEqual([
      '[Content_Types].xml',
      'extension.vsixmanifest',
      'extension/package.json',
      'extension/themes/palette.json',
    ]);
    expect(files['extension.vsixmanifest']).toContain('A &amp; B &lt;C&gt; &quot;D&quot;');
    const pkg = JSON.parse(files['extension/package.json']);
    expect(pkg.contributes.themes).toEqual([
      { label: 'A & B <C> "D"', uiTheme: 'vs-dark', path: './themes/palette.json' },
    ]);
    expect(pkg.main).toBeUndefined();
    expect(pkg.activationEvents).toBeUndefined();
    expect(files['extension/themes/palette.json']).toBe(result.text);
    expect(view.getUint32(offset, true)).toBe(0x02014b50);
    expect(view.getUint32(bytes.length - 22, true)).toBe(0x06054b50);
  });
});
for (const format of FORMATS)
  it(`Antigravity IDE ↔ ${format} verifies the native palette`, () => {
    const result = convert(job(fixture, format));
    expect(fixture.bytes).toEqual(textFile('x', text).bytes);
    expect(
      Object.keys(parseNative(format, textFile(result.filename, result.text)).colors).length,
    ).toBeGreaterThan(0);
    const backFile = textFile(result.filename, result.text);
    const back = convert({ ...job(backFile), options: { ...job().options, source: format } });
    expect(JSON.parse(back.text).colors).toHaveProperty('editor.background');
  });
