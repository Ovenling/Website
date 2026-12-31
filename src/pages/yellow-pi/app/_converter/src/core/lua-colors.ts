import { LIMITS, fail } from './types';
export type LuaData = string | number | boolean | null | undefined | LuaTable;
export interface LuaTable {
  [key: string]: LuaData;
}
type Token = { text: string; kind: 'string' | 'word' | 'number' | 'symbol'; line: number };
/** Read literal Lua configuration data without evaluating functions or control flow. */
export function readLuaColors(
  text: string,
  config: (table: LuaData) => void,
  include: (name: string) => LuaData,
  hooks?: {
    functions: Record<string, (args: LuaData[]) => LuaData>;
    assign: (path: string, value: LuaData) => void;
  },
): LuaData {
  const tokens: Token[] = [];
  let i = 0,
    line = 1;
  const bad = (message: string): never =>
    fail(hooks ? 'NEOVIM_LUA' : 'HYPRLAND_LUA', message, { line });
  function longString(start: number): { value: string; end: number } | undefined {
    const open = /^\[(=*)\[/.exec(text.slice(start));
    if (!open) return;
    const ending = ']' + open[1] + ']',
      from = start + open[0].length,
      end = text.indexOf(ending, from);
    if (end < 0) bad('Unterminated Lua long string.');
    return { value: text.slice(from, end).replace(/^\r?\n/, ''), end: end + ending.length };
  }
  const push = (s: string, kind: Token['kind']) => {
    tokens.push({ text: s, kind, line });
    if (tokens.length > LIMITS.declarations * 32) bad('Too many Lua tokens.');
  };
  while (i < text.length) {
    const c = text[i];
    if (c === '\n') {
      push('\n', 'symbol');
      i++;
      line++;
      continue;
    }
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (text.startsWith('--', i)) {
      const long = longString(i + 2);
      if (long) {
        line += (text.slice(i, long.end).match(/\n/g) ?? []).length;
        i = long.end;
      } else while (i < text.length && text[i] !== '\n') i++;
      continue;
    }
    const long = longString(i);
    if (long) {
      push(long.value, 'string');
      line += (text.slice(i, long.end).match(/\n/g) ?? []).length;
      i = long.end;
      continue;
    }
    if (c === '"' || c === "'") {
      const quote = c;
      let value = '';
      i++;
      while (i < text.length && text[i] !== quote) {
        if (text[i] === '\\') {
          i++;
          const escapes: Record<string, string> = {
            n: '\n',
            r: '\r',
            t: '\t',
            '\\': '\\',
            '"': '"',
            "'": "'",
            a: '\x07',
            b: '\b',
            f: '\f',
            v: '\v',
          };
          if (Object.hasOwn(escapes, text[i])) value += escapes[text[i++]];
          else if (text[i] === 'x' && /^[\da-f]{2}$/i.test(text.slice(i + 1, i + 3))) {
            value += String.fromCharCode(parseInt(text.slice(i + 1, i + 3), 16));
            i += 3;
          } else if (/\d/.test(text[i] ?? '')) {
            const digits = /^\d{1,3}/.exec(text.slice(i))![0];
            if (+digits > 255) bad('Invalid Lua byte escape.');
            value += String.fromCharCode(+digits);
            i += digits.length;
          } else if (text[i] === '\n') {
            value += '\n';
            line++;
            i++;
          } else bad('Unsupported Lua string escape in color configuration.');
        } else {
          if (text[i] === '\n') bad('Newline in a Lua quoted string.');
          value += text[i++];
        }
      }
      if (i >= text.length) bad('Unterminated Lua string.');
      i++;
      push(value, 'string');
      continue;
    }
    const number = /^(?:0[xX][\da-fA-F]+|\d+(?:\.(?!\.)\d*)?(?:[eE][+-]?\d+)?)/.exec(text.slice(i));
    if (number) {
      push(number[0], 'number');
      i += number[0].length;
      continue;
    }
    const word = /^[A-Za-z_][\w]*/.exec(text.slice(i));
    if (word) {
      push(word[0], 'word');
      i += word[0].length;
      continue;
    }
    if (text.startsWith('..', i)) {
      push('..', 'symbol');
      i += 2;
    } else {
      push(c, 'symbol');
      i++;
    }
  }
  let at = 0;
  const vars: LuaTable = Object.create(null);
  const calls = new WeakMap<LuaTable, string>();
  const is = (s: string) => tokens[at]?.text === s && tokens[at]?.kind !== 'string';
  const nl = () => {
    while (is('\n') || is(';')) at++;
  };
  const need = (s: string) => {
    if (!is(s)) bad(`Expected “${s}” in Lua configuration.`);
    at++;
  };
  function skipBlock() {
    if (hooks)
      bad(
        'Computed Lua themes must first be exported as literal highlight definitions. Functions, loops and conditions are not executed.',
      );
    let depth = 1;
    at++;
    while (at < tokens.length && depth) {
      if (
        tokens[at]?.text === 'hl' &&
        tokens[at + 1]?.text === '.' &&
        tokens[at + 2]?.text === 'config'
      )
        bad(
          'Colors inside functions, loops, or conditions must be exported as literal hl.config settings first.',
        );
      if (tokens[at].kind === 'word') {
        if (['function', 'if', 'for', 'while', 'repeat'].includes(tokens[at].text)) depth++;
        else if (['end', 'until'].includes(tokens[at].text)) depth--;
      }
      at++;
    }
    if (depth) bad('Unclosed Lua control block.');
  }
  function expr(depth = 0): LuaData {
    if (depth > LIMITS.depth) bad('Lua data nesting exceeds 32 levels.');
    nl();
    const token = tokens[at];
    if (!token) bad('Missing Lua value.');
    let value: LuaData;
    if (is('{')) {
      at++;
      const table: LuaTable = Object.create(null);
      let index = 1;
      nl();
      while (!is('}')) {
        if (at >= tokens.length) bad('Unclosed Lua table.');
        let key: string;
        if (is('[')) {
          at++;
          const entry = expr(depth + 1);
          if (typeof entry !== 'string' && typeof entry !== 'number')
            bad('Use literal Lua table keys.');
          key = String(entry);
          need(']');
          need('=');
        } else if (tokens[at].kind === 'word' && tokens[at + 1]?.text === '=') {
          key = tokens[at++].text;
          at++;
        } else key = String(index++);
        table[key] = expr(depth + 1);
        nl();
        if (is(',') || is(';')) {
          at++;
          nl();
        } else if (!is('}')) bad('Expected a comma between Lua table fields.');
      }
      at++;
      value = table;
    } else if (token.kind === 'string') {
      value = token.text;
      at++;
    } else if (token.kind === 'number') {
      value = Number(token.text);
      at++;
    } else if (is('-')) {
      at++;
      const n = expr(depth + 1);
      value = typeof n === 'number' ? -n : undefined;
    } else if (is('(')) {
      at++;
      value = expr(depth + 1);
      need(')');
    } else if (is('function')) {
      skipBlock();
      value = undefined;
    } else if (token.kind === 'word') {
      let path = token.text;
      at++;
      value =
        token.text === 'true'
          ? true
          : token.text === 'false'
            ? false
            : token.text === 'nil'
              ? null
              : vars[token.text];
      if (token.text === 'require' && (is('(') || tokens[at]?.kind === 'string')) {
        const parens = is('(');
        if (parens) at++;
        const name = expr(depth + 1);
        if (parens) need(')');
        if (typeof name !== 'string') bad('Use a literal local module name for theme includes.');
        value = include(name as string);
      }
      while (is('.') || is('[')) {
        let key: LuaData;
        if (is('.')) {
          at++;
          key = tokens[at++]?.text;
        } else {
          at++;
          key = expr(depth + 1);
          need(']');
        }
        path += '.' + String(key);
        value =
          value && typeof value === 'object' && typeof key === 'string' ? value[key] : undefined;
      }
      if (hooks && Object.hasOwn(hooks.functions, path)) {
        const callable: LuaTable = Object.create(null);
        calls.set(callable, path);
        value = callable;
      }
      if (
        hooks &&
        value &&
        typeof value === 'object' &&
        calls.has(value) &&
        (tokens[at]?.kind === 'string' || is('{'))
      ) {
        value = hooks.functions[calls.get(value)!]([expr(depth + 1)]);
      } else if (is('(')) {
        const callable = value && typeof value === 'object' ? calls.get(value) : undefined;
        const args: LuaData[] = [];
        at++;
        nl();
        while (!is(')')) {
          args.push(expr(depth + 1));
          nl();
          if (is(',')) {
            at++;
            continue;
          }
          if (!is(')')) bad('Unsupported computed Lua expression; use literal colors.');
        }
        at++;
        if (hooks && !callable)
          bad(
            'Unknown Lua function in theme. Import literal highlight definitions; code is not executed.',
          );
        value = callable ? hooks!.functions[callable](args) : undefined;
      }
    } else bad('Unsupported Lua expression; use literal colors or a local palette table.');
    if (is('..')) {
      at++;
      const right = expr(depth + 1);
      if (
        (typeof value === 'string' ? value.length : 0) +
          (typeof right === 'string' ? right.length : 0) >
        LIMITS.file
      )
        bad('Expanded Lua color text exceeds 1 MiB.');
      value =
        (typeof value === 'string' || typeof value === 'number') &&
        (typeof right === 'string' || typeof right === 'number')
          ? String(value) + String(right)
          : undefined;
    }
    return value;
  }
  function skipStatement() {
    let depth = 0;
    while (at < tokens.length) {
      if (is('function')) {
        skipBlock();
        continue;
      }
      if (depth === 0 && (is('\n') || is(';'))) break;
      if (is('(') || is('{') || is('[')) {
        if (++depth > LIMITS.depth) bad('Lua nesting exceeds 32 levels.');
      }
      if (is(')') || is('}') || is(']')) depth--;
      at++;
    }
  }
  let returned: LuaData;
  while (at < tokens.length) {
    nl();
    if (at >= tokens.length) break;
    if (['if', 'for', 'while', 'function', 'repeat', 'do'].some(is)) {
      skipBlock();
      continue;
    }
    if (is('return')) {
      at++;
      returned = expr();
      skipStatement();
      continue;
    }
    if (is('local')) at++;
    if (is('function')) {
      skipBlock();
      continue;
    }
    if (
      tokens[at]?.text === 'hl' &&
      tokens[at + 1]?.text === '.' &&
      tokens[at + 2]?.text === 'config'
    ) {
      at += 3;
      const parens = is('(');
      if (parens) at++;
      const table = expr();
      if (parens) need(')');
      config(table);
      continue;
    }
    if (is('require')) {
      expr();
      continue;
    }
    if (tokens[at]?.kind === 'word' && tokens[at + 1]?.text === '=') {
      const name = tokens[at].text;
      at += 2;
      // A computed non-color local remains unresolved. Color consumers reject it.
      vars[name] = expr();
      if (!is('\n') && !is(';') && at < tokens.length) {
        vars[name] = undefined;
        skipStatement();
      }
      continue;
    }
    if (hooks && tokens[at]?.kind === 'word') {
      const start = at;
      let path = tokens[at++].text;
      while (is('.') && tokens[at + 1]?.kind === 'word') {
        at++;
        path += '.' + tokens[at++].text;
      }
      if (is('=')) {
        at++;
        hooks.assign(path, expr());
      } else {
        at = start;
        expr();
      }
      if (!is('\n') && !is(';') && at < tokens.length) bad('Unsupported Lua theme statement.');
      continue;
    }
    skipStatement();
    if (is('\n') || is(';')) at++;
  }
  return returned;
}
