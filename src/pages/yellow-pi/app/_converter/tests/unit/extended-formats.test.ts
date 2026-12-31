import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { cavaColor, cavaGradient, parseCava } from '../../src/adapters/cava';
import { emacsColor, parseEmacs } from '../../src/adapters/emacs';
import { parseFoot } from '../../src/adapters/foot';
import { nativeColorText, parseNative } from '../../src/adapters/registry';
import { toHex, parseQtColor, sameColor } from '../../src/core/color';
import { derivedPalette } from '../../src/core/derived-palette';
import { convert, readability } from '../../src/core/engine';
import { CAVA_KEYS, FOOT_KEYS, EMACS_KEYS } from '../../src/core/extended-profiles';
import { readLisp } from '../../src/core/emacs-reader';
import { decode, detect, safeFilename, textFile } from '../../src/core/input';
import { suggestRepair } from '../../src/core/repair';
import {
  FORMATS,
  emptyOverrides,
  type Format,
  type InputFile,
  type Job,
} from '../../src/core/types';
import {
  emptyHistory,
  recordAdjustment,
  travelHistory,
} from '../../src/session/adjustment-history';
import { cava, emacs, foot } from '../fixtures/extended';
import { butterlight, midnight } from '../fixtures/themes';

const job = (file: InputFile, target: Format, overrides: Record<string, string> = {}): Job => ({
  files: [file],
  rootId: file.id,
  options: { source: 'auto', target, overrides, selection: 'row', replaceParent: false },
});
const hex = (theme: ReturnType<typeof parseFoot>, key: string) => toHex(theme.colors[key].color);

describe('Cava colors', () => {
  it('reads full configurations, preserves both gradient directions, and excludes audio settings', () => {
    const parsed = parseCava(cava),
      result = convert(job(cava, 'cava'));
    expect(detect(decode(cava)).formats).toEqual(['cava']);
    expect(Object.keys(parsed.colors)).toEqual(CAVA_KEYS);
    expect(parsed.cavaOptions).toEqual({
      gradient: true,
      horizontalGradient: true,
      blendDirection: 'right',
    });
    expect(hex(parsed, 'gradient_color_3')).toBe('#EFC45B');
    expect(result.text).not.toContain('[general]');
    expect(result.text).toContain("horizontal_gradient_color_2 = '#33AAEE'");
    expect(result.checks).toEqual([]);
  });
  it('preserves terminal references and inactive/omitted stops through editing and re-export', () => {
    const file = textFile(
      'config',
      "[color]\nforeground=cyan\nbackground=default\ngradient=0\ngradient_color_4='#112233'\n",
    );
    const result = convert(job(file, 'cava'));
    expect(result.text).toContain("foreground = 'cyan'");
    expect(result.text).toContain("background = 'default'");
    expect(result.text).not.toContain('gradient_color_1');
    expect(result.text).toContain("gradient_color_4 = '#112233'");
    const changed = convert(job(file, 'cava', { foreground: '#336699' }));
    expect(changed.fields.find((f) => f.key === 'foreground')?.nativeLiteral).toBeUndefined();
    expect(changed.fields.find((f) => f.key === 'foreground')?.originalNativeLiteral).toBe('cyan');
    expect(convert(job(file, 'cava', { foreground: 'default' })).text).toContain(
      "foreground = 'default'",
    );
  });
  it('interpolates enabled stops and retains the eighth native declaration', () => {
    const file = textFile(
      'config',
      '[color]\ngradient=1\n' +
        Array.from(
          { length: 8 },
          (_, i) => `gradient_color_${i + 1}='#${i === 7 ? 'FF0000' : 'FFFFFF'}'`,
        ).join('\n'),
    );
    const result = convert(job(file, 'cava'));
    expect(result.text).toContain("gradient_color_8 = '#FF0000'");
    const colors = Object.fromEntries(result.fields.map((f) => [f.key, f.color]));
    expect(toHex(cavaGradient(colors, 'gradient_color_', 1))).toBe('#FFFFFF');
    expect(
      toHex(
        cavaGradient(
          {
            foreground: parseQtColor('#FFFFFF'),
            gradient_color_1: parseQtColor('#000000'),
            gradient_color_2: parseQtColor('#FFFFFF'),
          },
          'gradient_color_',
          0.5,
        ),
      ),
    ).toBe('#808080');
  });
  it.each([
    '[color]\ngradient=1',
    "[color]\ngradient=1\ngradient_color_1='#112233'\ngradient_color_3='#334455'",
    '[color]\nhorizontal_gradient=yes',
    '[color]\nblend_direction=center',
    '[color]\ntheme=other',
    "[color]\nforeground='#80112233'",
    "[color]\ngradient_color_1='red'",
    '[color]\nforeground="unterminated',
  ])('rejects malformed or unresolved native input %s', (text) =>
    expect(() => parseCava(textFile('Bad.conf', text))).toThrow(),
  );
  it('rejects deleting an active stop in the middle, but allows removing the last stop', () => {
    expect(() => convert(job(cava, 'cava', { gradient_color_2: '' }))).toThrow(/consecutive/);
    expect(convert(job(cava, 'cava', { gradient_color_3: '' })).text).not.toContain(
      'gradient_color_3',
    );
    expect(cavaColor('default', 'background').color.a).toBe(0);
  });
});

describe('Foot palettes', () => {
  it('retains Foot dim-amount=0 as disabled dimming', () => {
    const file = textFile('Undimmed.ini', '[colors-dark]\nregular1=CC8844\n[tweak]\ndim-amount=0');
    const result = convert(job(file, 'foot'));
    expect(toHex(result.fields.find((field) => field.key === 'dim1')!.color)).toBe('#CC8844');
    expect(result.text).toContain('dim-amount=0');
    expect(() =>
      parseFoot(textFile('Invalid.ini', '[colors-dark]\n[tweak]\ndim-amount=')),
    ).toThrow();
  });
  it('selects embedded light and dark palettes, preserving native pairs, indexed and ARGB colors', () => {
    const dark = parseFoot(foot),
      light = parseFoot(foot, 'light');
    expect(detect(decode(foot)).formats).toEqual(['foot']);
    expect(dark.availableVariants).toEqual(['dark', 'light']);
    expect(hex(dark, 'background')).toBe('#121824');
    expect(hex(light, 'background')).toBe('#FAF8F2');
    expect(hex(dark, 'indexed.42')).toBe('#587795');
    expect(light.colors['indexed.42']).toBeUndefined();
    expect(hex(dark, 'csd.border-color')).toBe('#804D94E5');
    const j = job(foot, 'foot');
    j.options.sourceVariant = 'light';
    const result = convert(j);
    expect(result.text).toContain('[colors-light]');
    expect(result.text).not.toContain('[colors-dark]');
    expect(result.text).toContain('color=ff28354a');
  });
  it('accepts legacy sections, cursor pairs, palette aliases and declaration order', () => {
    const file = textFile(
      'foot.ini',
      '[colors]\nbackground=ffffff\nforeground=202020\nregular1=112233\n1=334455\n0x09=aabbcc\n[cursor]\ncolor=112233 445566',
    );
    const result = convert(job(file, 'foot'));
    expect(result.text).toContain('regular1=334455');
    expect(result.text).toContain('bright1=aabbcc');
    expect(result.text).toContain('cursor=112233 445566');
    expect(result.text).toContain('[colors-light]');
    expect(result.fields.length).toBe(FOOT_KEYS.length);
  });
  it('keeps native inherited cursor, selection, and dim colors responsive to edits and repairs', () => {
    const file = textFile(
      'foot.ini',
      '[colors-dark]\nbackground=121824\nforeground=cccccc\nregular4=333333',
    );
    const before = convert(job(file, 'foot')),
      changed = convert(job(file, 'foot', { foreground: '#FFFFFF', regular4: '#336699' }));
    expect(toHex(changed.fields.find((f) => f.key === 'cursor.background')!.color)).toBe('#FFFFFF');
    expect(changed.text).not.toContain('\ncursor=');
    expect(changed.text).not.toContain('\ndim4=');
    expect(
      sameColor(
        before.fields.find((f) => f.key === 'dim4')!.color,
        changed.fields.find((f) => f.key === 'dim4')!.color,
      ),
    ).toBe(false);
    const preview = derivedPalette(before.fields, {
      foreground: parseQtColor('#FFFFFF'),
      regular4: parseQtColor('#336699'),
    });
    for (const key of ['cursor.background', 'selection-background', 'dim4'])
      expect(preview[key]).toEqual(changed.fields.find((f) => f.key === key)!.color);
    const fixed = convert(job(file, 'foot', { 'cursor.background': 'AA44BB' }));
    expect(fixed.text).toContain('cursor=121824 aa44bb');
  });
  it('preserves transparency, named sixel slots and an explicit dim palette', () => {
    const result = convert(
      job(
        textFile(
          'foot.ini',
          '[colors-dark]\nbackground=121824\nforeground=eeeeee\nalpha=0.5\nflash-alpha=0.7\ndim4=445566\nsixel15=abcdef',
        ),
        'foot',
      ),
    );
    expect(result.text).toContain('dim4=445566');
    expect(result.text).toContain('sixel15=abcdef');
    expect(result.fields.find((f) => f.key === 'background')!.color.a).toBeLessThan(1);
    expect(result.checks.find((c) => c.label === 'Terminal text')?.ratio).toBeNull();
  });
  it.each([
    '[colors-dark]\nforeground=#ffffff',
    '[colors-dark]\nbackground=ff112233',
    '[colors-dark]\nalpha=2',
    '[colors-dark]\ncursor=ffffff',
    '[colors-dark]\nregular8=112233',
    '[colors-dark]\n256=112233',
    '[colors-dark]\nalpha-mode=invalid',
    '[colors-dark]\nforeground=eeeeee\n[csd]\ncolor=abcdef',
    'include=~/other.ini\n[colors-dark]\nforeground=ffffff',
  ])('rejects invalid native data and includes %s', (text) =>
    expect(() => parseFoot(textFile('Bad.ini', text))).toThrow(),
  );
});

describe('Emacs Custom themes', () => {
  it('folds let palettes, quasiquotes, display conditions, inheritance and decoration colors', () => {
    const source = parseEmacs(emacs),
      light = parseEmacs(emacs, 'light');
    expect(detect(decode(emacs)).formats).toEqual(['emacs']);
    expect(source.availableVariants).toEqual(['dark', 'light']);
    expect(hex(source, 'default.background')).toBe('#121824');
    expect(hex(light, 'default.background')).toBe('#FAF8F2');
    expect(hex(source, 'my-face.background')).toBe('#365880');
    expect(hex(source, 'my-face.underline')).toBe('#FFD700');
    expect(hex(source, 'font-lock-comment-face.foreground')).toBe('#8C8C8C');
    expect(source.emacsOptions?.styles['font-lock-keyword-face'].weight).toBe('bold');
    const result = convert(job(emacs, 'emacs'));
    expect(result.text).toContain(':underline (:color "#FFD700")');
    expect(result.text).toContain(':weight bold');
    expect(result.filename).toBe('palette-theme.el');
    expect(result.fields.length).toBe(EMACS_KEYS.length + 4);
  });
  it('uses X11 names rather than CSS names and rejects alpha', () => {
    expect(toHex(emacsColor('gray'))).toBe('#BEBEBE');
    expect(toHex(emacsColor('green'))).toBe('#00FF00');
    expect(toHex(emacsColor('Light Goldenrod Yellow'))).toBe('#FAFAD2');
    for (const text of ['#123', '#112233', '#123456789', '#123456789ABC'])
      expect(emacsColor(text).a).toBe(1);
    for (const text of ['transparent', '#80112233', 'currentColor'])
      expect(() => emacsColor(text)).toThrow();
  });
  it('accepts apply/mapcar palette constructors and a legacy ANSI vector', () => {
    const text = `(deftheme demo)
      (let ((faces '((default "#FFFFFF" "#101020") (font-lock-keyword-face "#3344AA" "#101020"))))
        (apply #'custom-theme-set-faces 'demo
          (mapcar (lambda (face) (list (car face) (list (list t (list :foreground (cadr face) :background (nth 2 face)))))) faces)))
      (custom-theme-set-variables 'demo '(ansi-color-names-vector ["black" "red" "green" "yellow" "blue" "magenta" "cyan" "white"]))`;
    const source = parseEmacs(textFile('demo-theme.el', text));
    expect(hex(source, 'font-lock-keyword-face.foreground')).toBe('#3344AA');
    expect(hex(source, 'ansi-color-red.foreground')).toBe('#FF0000');
  });
  it('flattens inverse video and preserves unknown face colors', () => {
    const valid = textFile(
      'theme.el',
      `(deftheme demo)
      (custom-theme-set-faces 'demo
        '(default ((t (:foreground "white" :background "black"))))
        '(package-special-face ((t (:foreground "red" :background "blue" :inverse-video t)))))`,
    );
    expect(() => readLisp(decode(valid))).not.toThrow();
    expect(hex(parseEmacs(valid), 'package-special-face.foreground')).toBe('#0000FF');
    const result = convert(job(valid, 'emacs'));
    expect(result.text).toContain('package-special-face');
    expect(result.text).not.toContain('inverse-video');
  });
  it('ignores unrelated startup forms and rejects executable reader macros', () => {
    const safe = `(shell-command "touch /tmp/should-not-exist")\n${decode(emacs)}`;
    expect(parseEmacs(textFile('theme.el', safe)).name).toBe('palette');
    expect(() => readLisp('#.(shell-command "echo unsafe")')).toThrow(/reader/);
    expect(() => readLisp('('.repeat(40) + 'x' + ')'.repeat(40))).toThrow(/32 levels/);
  });
  it('rejects unresolved colors and inheritance in syntactically valid Lisp', () => {
    for (const [specs, message] of [
      [
        '`(default ((t (:foreground ,(shell-command-to-string "echo red")))))',
        /unsupported Lisp expression/,
      ],
      ["'(a ((t (:inherit b)))) '(b ((t (:inherit a))))", /cycle/],
      ["'(a ((t (:inherit missing-package-face))))", /unknown face/],
      ['\'(default ((t (:foreground "#80AABBCC"))))', /opaque/],
    ] as const) {
      const text = `(deftheme bad)(custom-theme-set-faces 'bad ${specs})`;
      expect(() => readLisp(text)).not.toThrow();
      expect(() => parseEmacs(textFile('bad.el', text))).toThrow(message);
    }
  });
  it('inherits common style faces and updates inherited surfaces after a default edit', () => {
    const file = textFile(
      'theme.el',
      `(deftheme demo)(custom-theme-set-faces 'demo
      '(default ((t (:foreground "white" :background "black"))))
      '(custom ((t (:inherit bold :foreground "gold")))))`,
    );
    const source = parseEmacs(file);
    expect(source.emacsOptions?.styles.custom.weight).toBe('bold');
    const result = convert(job(file, 'emacs', { 'default.background': '#142538' }));
    for (const key of [
      'custom.background',
      'font-lock-keyword-face.background',
      'minibuffer-prompt.background',
    ])
      expect(toHex(result.fields.find((f) => f.key === key)!.color)).toBe('#142538');
  });
  it('bounds computed palette strings before they can expand without limit', () => {
    const bindings = [
      '(v0 "xxxxxxxxxxxxxxxx")',
      ...Array.from({ length: 25 }, (_, i) => `(v${i + 1} (concat v${i} v${i}))`),
    ];
    const file = textFile(
      'theme.el',
      '(deftheme huge)(let* (' +
        bindings.join(' ') +
        ") (custom-theme-set-faces 'huge `(default ((t (:foreground ,v25))))))",
    );
    expect(() => readLisp(decode(file))).not.toThrow();
    expect(() => parseEmacs(file)).toThrow(/too large/);
  });
  it('uses a matching, safe native theme symbol and discovery filename', () => {
    const j = job(emacs, 'emacs');
    j.options.name = '123 colors / My Theme';
    const result = convert(j);
    expect(result.filename).toBe('yellow-pi-123-colors-my-theme-theme.el');
    expect(result.text).toContain("(provide-theme 'yellow-pi-123-colors-my-theme)");
    expect(safeFilename('user', 'emacs')).toBe('yellow-pi-user-theme.el');
  });
});

describe('all seven formats', () => {
  const alacritty = textFile(
    'Terminal.toml',
    readFileSync(new URL('../fixtures/terminal.toml', import.meta.url), 'utf8'),
  );
  const btop = textFile(
    'Terminal.theme',
    readFileSync(new URL('../fixtures/terminal.theme', import.meta.url), 'utf8'),
  );
  for (const source of [butterlight, midnight, btop, alacritty, cava, emacs, foot])
    for (const target of FORMATS)
      it(`converts ${source.name} to ${target} and verifies the complete export`, () => {
        const bytes = new Uint8Array(source.bytes),
          j = job(source, target),
          result = convert(j);
        expect(result.text).toBe(convert(j).text);
        expect(source.bytes).toEqual(bytes);
        expect(result.fields.length).toBeGreaterThanOrEqual(
          target === 'prism'
            ? 14
            : target === 'gimp'
              ? 17
              : target === 'driftwm' || target === 'walker'
                ? 5
                : target === 'lazygit' || target === 'fuzzel'
                  ? 12
                  : target === 'herdr'
                    ? 17
                    : target === 'fastfetch' || target === 'niri'
                      ? 13
                      : 18,
        );
        // Brave Origin uses the same native manifest as Brave.
        expect(detect(result.text).formats).toContain(
          target === 'antigravity-ide'
            ? 'vscode'
            : target === 'brave-origin'
              ? 'brave'
              : target === 'codex'
                ? 'bat'
                : target,
        );
        const reimport = parseNative(target, textFile(result.filename, result.text));
        for (const field of result.fields)
          expect(sameColor(field.color, reimport.colors[field.key].color), field.key).toBe(true);
      });
  for (const [source, target, key] of [
    [cava, 'cava', 'foreground'],
    [emacs, 'emacs', 'default.foreground'],
    [foot, 'foot', 'foreground'],
  ] as const)
    it(`edits ${target} colors with isolated undo/redo and comparison originals`, () => {
      const j = job(source, target),
        before = convert(j);
      j.options.overrides = { [key]: '#ABCDEF' };
      const after = convert(j);
      expect(toHex(after.fields.find((f) => f.key === key)!.color)).toBe('#ABCDEF');
      expect(after.fields.find((f) => f.key === key)!.original).toEqual(
        before.fields.find((f) => f.key === key)!.color,
      );
      const initial = { overrides: emptyOverrides(), selection: 'row' as const, target },
        next = { ...initial, overrides: { ...initial.overrides, [target]: { [key]: '#ABCDEF' } } };
      const undo = travelHistory(recordAdjustment(emptyHistory(), initial, next), 'undo')!;
      expect(undo.state).toEqual(initial);
      expect(travelHistory(undo.history, 'redo')!.state).toEqual(next);
    });
  it('undoes palette selection together with its discarded adjustments', () => {
    const before = {
        overrides: { ...emptyOverrides(), foot: { foreground: '#ABCDEF' } },
        selection: 'row' as const,
        target: 'foot' as const,
        sourceVariant: 'dark' as const,
      },
      after = { ...before, sourceVariant: 'light' as const, overrides: emptyOverrides() };
    const undo = travelHistory(recordAdjustment(emptyHistory(), before, after), 'undo')!;
    expect(undo.state).toEqual(before);
    expect(travelHistory(undo.history, 'redo')!.state).toEqual(after);
  });
  for (const [source, target] of [
    [foot, 'foot'],
    [emacs, 'emacs'],
  ] as const)
    it(`applies ${target} repairs with the exact proposed preview palette`, () => {
      const j = job(source, target);
      j.options.overrides = {
        [target === 'foot' ? 'foreground' : 'default.foreground']: '#454545',
      };
      const before = convert(j),
        check = before.checks.find((c) => c.passes === false)!;
      expect(check).toBeDefined();
      const repair = suggestRepair(before, check.id);
      expect(repair).not.toBeNull();
      Object.assign(
        j.options.overrides,
        Object.fromEntries(
          repair!.changes.map((change) => [
            change.key,
            nativeColorText(target, change.key, { color: change.after }),
          ]),
        ),
      );
      const after = convert(j);
      expect(after.checks).toEqual(repair!.checks);
      expect(
        readability(target, Object.fromEntries(after.fields.map((f) => [f.key, f.color]))),
      ).toEqual(after.checks);
    });
});
