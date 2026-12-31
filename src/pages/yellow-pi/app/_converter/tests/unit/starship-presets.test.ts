import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'smol-toml';
import { convert } from '../../src/core/engine';
import { detect, textFile } from '../../src/core/input';
import { toHex } from '../../src/core/color';
import { ThemeError, type Job } from '../../src/core/types';
import { parseStarship } from '../../src/adapters/starship';

const directory = new URL('../fixtures/starship-presets/', import.meta.url);
const names = readdirSync(directory).filter((name) => name.endsWith('.toml'));
const colorless = new Set([
  'bracketed-segments.toml',
  'nerd-font-symbols.toml',
  'no-empty-icons.toml',
  'no-runtime-versions.toml',
]);
const fixture = (name: string) => textFile(name, readFileSync(new URL(name, directory), 'utf8'));
const job = (name: string, overrides: Record<string, string> = {}): Job => {
  const file = fixture(name);
  return {
    files: [file],
    rootId: file.id,
    options: {
      source: 'auto',
      target: 'starship',
      overrides,
      selection: 'row',
      replaceParent: false,
    },
  };
};

describe('official Starship presets', () => {
  for (const name of names) {
    it(`detects ${name} and handles its explicit color data`, () => {
      const file = fixture(name);
      expect(detect(new TextDecoder().decode(file.bytes)).formats).toEqual(['starship']);
      if (colorless.has(name)) {
        try {
          convert(job(name));
          expect.unreachable('A symbol/layout preset alone has no color palette to convert.');
        } catch (error) {
          expect(error).toBeInstanceOf(ThemeError);
          expect((error as ThemeError).diagnostic.code).toBe('STARSHIP_NO_COLORS');
        }
        return;
      }
      const source = parseStarship(file),
        result = convert(job(name));
      const output = parseStarship(textFile(result.filename, result.text));
      expect(Object.keys(output.colors)).toEqual(Object.keys(source.colors));
      for (const [key, value] of Object.entries(source.colors)) {
        expect(output.colors[key].color, key).toEqual(value.color);
        expect(output.colors[key].nativeLiteral, key).toBe(value.nativeLiteral);
      }
      // Preserve the layout and unrelated module settings, changing only modeled style spans.
      const sourceDoc = structuredClone(source.starshipOptions!.document);
      const resultDoc = parse(result.text, { integersAsBigInt: true });
      for (const [doc, options] of [
        [sourceDoc, source.starshipOptions!],
        [resultDoc, output.starshipOptions!],
      ] as const) {
        for (const style of [...options.styles].sort((a, b) => b.start - a.start)) {
          let parent: Record<string, any> = doc;
          for (const part of style.path.slice(0, -1)) parent = parent[part];
          const key = style.path.at(-1)!,
            text = parent[key] as string;
          parent[key] = text.slice(0, style.start) + '<style>' + text.slice(style.end);
        }
        const selected = (doc.palettes as Record<string, Record<string, string>>)?.[
          options.palette
        ];
        if (selected) for (const key of Object.keys(selected)) selected[key] = '<color>';
      }
      expect(resultDoc).toEqual(sourceDoc);
      for (const field of result.fields) {
        const edited = convert(job(name, { [field.key]: '#123456' }));
        expect(toHex(edited.fields.find((item) => item.key === field.key)!.color), field.key).toBe(
          '#123456',
        );
      }
    });
  }
  it('edits nested Git status, continuation and message styles while preserving prompt text', () => {
    const result = convert(
      job('jetpack.toml', {
        'git_status.ahead.inline0.foreground': '#123456',
        'git_status.ahead.inline1.foreground': '#abcdef',
        'continuation_prompt.inline0.foreground': '#123456',
        'nix_shell.impure_msg.inline0.foreground': '#123456',
      }),
    );
    const doc = parse(result.text) as any;
    expect(doc.git_status.ahead).toBe('[▴│[${count}](bold fg:#123456)│](italic fg:#ABCDEF)');
    expect(doc.continuation_prompt).toBe('[▸▹ ](dimmed fg:#123456)');
    expect(doc.nix_shell.impure_msg).toBe('[⌽](bold dimmed fg:#123456)');
  });
});
