import { decode } from '../core/input';
import { jsonObject, readJson } from '../core/json-reader';
import { readPlist } from '../core/plist';
import { completeEditor, editorColor, editorColorText, editorKey } from '../core/editor-profile';
import { luminance } from '../core/color';
import {
  LIMITS,
  fail,
  type EditorOptions,
  type EditorSemanticRule,
  type EditorTokenRule,
  type InputFile,
  type NativeTheme,
  type Value,
} from '../core/types';

export function parseAntigravityIde(
  file: InputFile,
  files: InputFile[] = [file],
  replaceParent = false,
  format: 'antigravity-ide' | 'vscode' = 'antigravity-ide',
): NativeTheme {
  const colors: Record<string, Value> = Object.create(null);
  const options: EditorOptions = { type: 'dark', rules: [], semantic: [] };
  const extras: string[] = [],
    visiting = new Set<string>();
  const semantics = new Map<string, { rule: EditorSemanticRule; value?: Value }>();
  let name = file.name.replace(/\.jsonc?$/i, ''),
    description = '',
    inherits: string | undefined;
  let explicitType = false;
  const error = (message: string, input = file, nativePath?: string): never =>
    fail('EDITOR_THEME', message, { file: input.name, nativePath });
  const add = (key: string, raw: unknown, input: InputFile, path: string) => {
    if (typeof raw !== 'string')
      return error('A theme color must be a hexadecimal string.', input, path);
    let color;
    try {
      color = editorColor(raw);
    } catch {
      return error(`Invalid color at ${path}.`, input, path);
    }
    colors[key] = {
      color,
      origin: input.id === file.id ? 'explicit' : 'inherited',
      sourcePaths: [`${input.id}:${path}`],
      rule: 'antigravity-ide.explicit',
    };
  };
  const parent = (path: unknown, input: InputFile): InputFile | undefined => {
    if (typeof path !== 'string' || !path.trim() || /[\u0000-\u001f]/.test(path))
      return error('A theme reference must be a local filename.', input);
    const basename = path.replaceAll('\\', '/').split('/').at(-1)!;
    const matches = files.filter((candidate) => candidate.name === basename);
    if (matches.length > 1)
      fail('DUPLICATE_PARENT', `More than one uploaded file is named ${basename}.`);
    if (!matches.length && !replaceParent)
      fail('MISSING_PARENT', `Choose ${basename} to include its theme colors.`, {
        file: input.name,
        nativePath: path,
      });
    return matches[0];
  };
  const tokens = (raw: unknown, input: InputFile, legacy = false) => {
    if (!Array.isArray(raw))
      return error('tokenColors must contain an array of rules.', input, 'tokenColors');
    raw.forEach((entry, index) => {
      if (!jsonObject(entry) || !jsonObject(entry.settings))
        return error('Each token rule needs settings.', input, `tokenColors[${index}]`);
      const rule: EditorTokenRule = {};
      if (entry.scope !== undefined) {
        if (
          !(
            typeof entry.scope === 'string' ||
            (Array.isArray(entry.scope) && entry.scope.every((item) => typeof item === 'string'))
          )
        )
          return error('A token scope must be text or an array of text scopes.', input);
        rule.scope = entry.scope as string | string[];
      }
      if (typeof entry.name === 'string') rule.name = entry.name;
      const i = options.rules.length,
        path = legacy ? `settings[${index}].settings` : `tokenColors[${index}].settings`;
      // Legacy global settings supply editor colors; a scope-less rule in modern
      // tokenColors does not replace editor.foreground/background in VS Code.
      const legacyGlobals: Record<string, string> = {
        foreground: 'editor.foreground',
        background: 'editor.background',
        caret: 'editorCursor.foreground',
        selection: 'editor.selectionBackground',
        inactiveSelection: 'editor.inactiveSelectionBackground',
        selectionHighlightColor: 'editor.selectionHighlightBackground',
        findMatchHighlight: 'editor.findMatchHighlightBackground',
        currentFindMatchHighlight: 'editor.findMatchBackground',
        hoverHighlight: 'editor.hoverHighlightBackground',
        wordHighlight: 'editor.wordHighlightBackground',
        wordHighlightStrong: 'editor.wordHighlightStrongBackground',
        findRangeHighlight: 'editor.findRangeHighlightBackground',
        referenceHighlight: 'peekViewEditor.matchHighlightBackground',
        lineHighlight: 'editor.lineHighlightBackground',
        rangeHighlight: 'editor.rangeHighlightBackground',
        invisibles: 'editorWhitespace.foreground',
        guide: 'editorIndentGuide.background1',
        activeGuide: 'editorIndentGuide.activeBackground1',
      };
      if (legacy && !entry.scope) {
        for (const [property, id] of Object.entries(legacyGlobals))
          if (entry.settings[property] !== undefined)
            add(editorKey(id), entry.settings[property], input, `${path}.${property}`);
        if (entry.settings.findMatchHighlight !== undefined)
          add(
            editorKey('peekViewResult.matchHighlightBackground'),
            entry.settings.findMatchHighlight,
            input,
            `${path}.findMatchHighlight`,
          );
        for (const key of Object.keys(entry.settings))
          if (/^ansi(?:Bright)?(?:Black|Red|Green|Yellow|Blue|Magenta|Cyan|White)$/.test(key))
            add(editorKey(`terminal.${key}`), entry.settings[key], input, `${path}.${key}`);
        return;
      }
      for (const property of ['foreground', 'background'] as const) {
        if (entry.settings[property] !== undefined) {
          add(
            `tokenColors.${i}.${property}`,
            entry.settings[property],
            input,
            `${path}.${property}`,
          );
          rule[property] = true;
        }
      }
      if (entry.settings.fontStyle !== undefined) {
        if (typeof entry.settings.fontStyle !== 'string')
          return error('A fontStyle must be text.', input, path);
        rule.fontStyle = entry.settings.fontStyle;
      }
      for (const key of Object.keys(entry.settings))
        if (!['foreground', 'background', 'fontStyle'].includes(key)) extras.push(`${path}.${key}`);
      options.rules.push(rule);
      if (options.rules.length > LIMITS.declarations)
        fail('DECLARATION_LIMIT', 'Too many theme rules.');
    });
  };
  const load = (input: InputFile, depth: number) => {
    if (depth >= LIMITS.inheritance)
      fail('INHERITANCE_DEPTH', 'Theme inheritance is limited to eight files.');
    if (visiting.has(input.id))
      fail('INHERITANCE_CYCLE', 'These themes include each other in a cycle.');
    visiting.add(input.id);
    const doc = readJson(decode(input), input.name);
    if (
      !jsonObject(doc) ||
      (!doc.colors && !doc.tokenColors && !doc.semanticTokenColors && !doc.include && !doc.settings)
    )
      return error('Choose an Antigravity IDE / VS Code color theme JSON file.', input);
    if (doc.include !== undefined) {
      if (input.id === file.id && typeof doc.include === 'string') inherits = doc.include;
      const dependency = parent(doc.include, input);
      if (dependency) load(dependency, depth + 1);
    }
    if (doc.type !== undefined) {
      if (!['light', 'dark', 'hcLight', 'hcDark'].includes(String(doc.type)))
        return error('Unknown theme type.', input, 'type');
      options.type = doc.type as EditorOptions['type'];
      explicitType = true;
    }
    if (input.id === file.id) {
      if (typeof doc.name === 'string') name = doc.name;
      if (typeof doc.description === 'string') description = doc.description;
    }
    if (doc.colors !== undefined) {
      if (!jsonObject(doc.colors)) return error('colors must be an object.', input, 'colors');
      for (const [id, raw] of Object.entries(doc.colors)) {
        if (!/^[\w-]+(?:\.[\w-]+)*$/.test(id))
          return error('Invalid workbench color identifier.', input, id);
        if (raw === null) continue;
        if (raw === 'default') delete colors[editorKey(id)];
        else add(editorKey(id), raw, input, `colors.${id}`);
      }
    }
    if (doc.settings !== undefined) tokens(doc.settings, input, true);
    if (typeof doc.tokenColors === 'string') {
      if (input.id === file.id && !inherits) inherits = doc.tokenColors;
      const dependency = parent(doc.tokenColors, input);
      if (dependency) {
        const plist = readPlist(decode(dependency), dependency.name);
        if (!jsonObject(plist))
          return error('Expected a TextMate theme property list.', dependency);
        tokens(plist.settings, dependency, true);
      }
    } else if (doc.tokenColors !== undefined) tokens(doc.tokenColors, input);
    if (doc.semanticHighlighting !== undefined) {
      if (typeof doc.semanticHighlighting !== 'boolean')
        return error('semanticHighlighting must be true or false.', input);
      options.semanticHighlighting = !!options.semanticHighlighting || doc.semanticHighlighting;
    }
    if (doc.semanticTokenColors !== undefined) {
      if (!jsonObject(doc.semanticTokenColors))
        return error('semanticTokenColors must be an object.', input);
      for (const [selector, raw] of Object.entries(doc.semanticTokenColors)) {
        if (!/^([\w-]+|\*)(\.[\w-]+)*(?::[\w-]+)?$/.test(selector))
          return error('Invalid semantic token selector.', input, selector);
        if (typeof raw !== 'string' && !jsonObject(raw))
          return error('A semantic token needs a color or style object.', input, selector);
        // Merge each style property across includes; move a repeated selector
        // after its peers so equal-specificity rules retain native precedence.
        const previous = semantics.get(selector);
        const rule: EditorSemanticRule = {
          ...previous?.rule,
          selector,
          shorthand: typeof raw === 'string',
        };
        let value = previous?.value;
        const settings = typeof raw === 'string' ? { foreground: raw } : raw;
        if (settings.foreground !== undefined) {
          add(
            'semantic-input',
            settings.foreground,
            input,
            `semanticTokenColors.${selector}.foreground`,
          );
          value = colors['semantic-input'];
          delete colors['semantic-input'];
          rule.foreground = true;
        }
        if (settings.fontStyle !== undefined) {
          if (typeof settings.fontStyle !== 'string')
            return error('A semantic fontStyle must be text.', input, selector);
          rule.fontStyle = settings.fontStyle;
          for (const flag of ['bold', 'italic', 'underline', 'strikethrough'] as const)
            delete rule[flag];
        }
        for (const property of ['bold', 'italic', 'underline', 'strikethrough'] as const) {
          if (settings[property] === undefined) continue;
          if (typeof settings[property] !== 'boolean')
            return error(`Semantic ${property} must be true or false.`, input, selector);
          rule[property] = settings[property] as boolean;
        }
        if (
          rule.fontStyle !== undefined ||
          ['bold', 'italic', 'underline', 'strikethrough'].some((key) => Object.hasOwn(rule, key))
        )
          rule.shorthand = false;
        semantics.delete(selector);
        semantics.set(selector, { rule, value });
      }
    }
    for (const key of Object.keys(doc))
      if (
        ![
          'name',
          '$schema',
          'type',
          'description',
          'include',
          'colors',
          'settings',
          'tokenColors',
          'semanticTokenColors',
          'semanticHighlighting',
        ].includes(key)
      )
        extras.push(key);
    visiting.delete(input.id);
  };
  load(file, 0);
  for (const { rule, value } of semantics.values()) {
    const index = options.semantic.length;
    const canonical: EditorSemanticRule = { selector: rule.selector, shorthand: rule.shorthand };
    if (value) canonical.foreground = true;
    if (rule.fontStyle !== undefined) canonical.fontStyle = rule.fontStyle;
    for (const key of ['bold', 'italic', 'underline', 'strikethrough'] as const)
      if (rule[key] !== undefined) canonical[key] = rule[key];
    options.semantic.push(canonical);
    if (value) colors[`semanticTokenColors.${index}.foreground`] = value;
  }
  if (!explicitType && colors[editorKey('editor.background')])
    options.type = luminance(colors[editorKey('editor.background')].color) > 0.4 ? 'light' : 'dark';
  const light = options.type === 'light' || options.type === 'hcLight';
  return {
    format,
    name,
    description,
    inherits,
    variant: light ? 'light' : 'dark',
    colors: completeEditor(colors, light),
    editorOptions: options,
    diagnostics: [],
    extras,
  };
}

export function serializeAntigravityIde(
  name: string,
  colors: Record<string, Value>,
  options: EditorOptions,
): string {
  const doc: Record<string, unknown> = {
    name,
    type: options.type,
    colors: Object.fromEntries(
      Object.entries(colors)
        .filter(([key]) => key.startsWith('colors.'))
        .map(([key, value]) => [key.slice(7), editorColorText(value.color)]),
    ),
    tokenColors: options.rules.map((rule, i) => ({
      ...(rule.name === undefined ? {} : { name: rule.name }),
      ...(rule.scope === undefined ? {} : { scope: rule.scope }),
      settings: {
        ...(rule.foreground
          ? { foreground: editorColorText(colors[`tokenColors.${i}.foreground`].color) }
          : {}),
        ...(rule.background
          ? { background: editorColorText(colors[`tokenColors.${i}.background`].color) }
          : {}),
        ...(rule.fontStyle === undefined ? {} : { fontStyle: rule.fontStyle }),
      },
    })),
  };
  if (options.semanticHighlighting !== undefined)
    doc.semanticHighlighting = options.semanticHighlighting;
  if (options.semantic.length)
    doc.semanticTokenColors = Object.fromEntries(
      options.semantic.map((rule, i) => {
        const { selector, shorthand, foreground, ...style } = rule;
        const color = foreground
          ? editorColorText(colors[`semanticTokenColors.${i}.foreground`].color)
          : undefined;
        return [
          selector,
          shorthand ? color : { ...(color ? { foreground: color } : {}), ...style },
        ];
      }),
    );
  return JSON.stringify(doc, null, 2) + '\n';
}
