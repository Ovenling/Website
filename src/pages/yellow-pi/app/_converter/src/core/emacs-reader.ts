import { LIMITS, fail } from './types';

export type Lisp = string | number | { symbol: string } | { vector: Lisp[] } | Lisp[];
export const symbol = (name: string): Lisp => ({ symbol: name });
export const symbolName = (value: Lisp | undefined): string | undefined =>
  value && typeof value === 'object' && 'symbol' in value ? value.symbol : undefined;
export const list = (value: Lisp | undefined): Lisp[] => (Array.isArray(value) ? value : []);
export const nil = (value: Lisp | undefined) =>
  value === undefined || symbolName(value) === 'nil' || (Array.isArray(value) && !value.length);

/** A bounded reader, not the Emacs evaluator. No reader macros can execute code. */
export function readLisp(text: string): Lisp[] {
  let pos = 0,
    nodes = 0;
  const error = (message: string): never =>
    fail('EMACS_SYNTAX', message, { line: text.slice(0, pos).split('\n').length });
  function skip() {
    while (pos < text.length) {
      if (/\s/.test(text[pos])) pos++;
      else if (text[pos] === ';') {
        while (pos < text.length && text[pos] !== '\n') pos++;
      } else break;
    }
  }
  function read(depth = 0): Lisp {
    skip();
    if (depth > LIMITS.depth) error('Emacs expressions exceed 32 levels.');
    if (++nodes > LIMITS.declarations * 12)
      error('This Emacs theme contains too many expressions.');
    const char = text[pos++];
    if (char === undefined) error('Unexpected end of Emacs theme.');
    if (char === '(' || char === '[') {
      const items: Lisp[] = [],
        end = char === '(' ? ')' : ']';
      skip();
      while (text[pos] !== end) {
        if (pos >= text.length) error(`Missing ${end}.`);
        items.push(read(depth + 1));
        skip();
      }
      pos++;
      return char === '(' ? items : { vector: items };
    }
    if (char === ')' || char === ']') error('Unexpected closing delimiter.');
    if (char === '"') {
      let value = '';
      while (pos < text.length) {
        const c = text[pos++];
        if (c === '"') return value;
        if (c !== '\\') {
          value += c;
          continue;
        }
        const escaped = text[pos++];
        if (escaped === undefined) error('Unfinished string escape.');
        if (escaped === '\n') continue;
        if (escaped === 'n') value += '\n';
        else if (escaped === 't') value += '\t';
        else if (escaped === 'r') value += '\r';
        else if (escaped === 'u' || escaped === 'U') {
          const width = escaped === 'u' ? 4 : 8,
            hex = text.slice(pos, pos + width);
          if (!new RegExp(`^[0-9a-f]{${width}}$`, 'i').test(hex) || parseInt(hex, 16) > 0x10ffff)
            error('Invalid Unicode string escape.');
          value += String.fromCodePoint(parseInt(hex, 16));
          pos += width;
        } else value += escaped;
      }
      error('Unterminated string.');
    }
    if (char === "'" || char === '`' || char === ',') {
      const name =
        char === "'"
          ? 'quote'
          : char === '`'
            ? 'quasiquote'
            : text[pos] === '@'
              ? (pos++, 'unquote-splicing')
              : 'unquote';
      return [symbol(name), read(depth + 1)];
    }
    if (char === '#') {
      if (text[pos] === "'") {
        pos++;
        return [symbol('function'), read(depth + 1)];
      }
      error('Unsupported Lisp reader syntax. Theme imports never evaluate reader macros.');
    }
    let name = char;
    while (pos < text.length && !/[\s()[\]"'`,;]/.test(text[pos])) {
      const c = text[pos++];
      name += c === '\\' && pos < text.length ? text[pos++] : c;
    }
    if (/^[+-]?\d+(?:\.\d+)?$/.test(name)) return Number(name);
    return symbol(name);
  }
  const forms: Lisp[] = [];
  skip();
  while (pos < text.length) {
    forms.push(read());
    skip();
  }
  return forms;
}

export interface EmacsThemeData {
  name: string;
  description: string;
  background?: 'light' | 'dark';
  faces: Map<string, Lisp[]>;
  ansi?: Lisp[];
}
type Env = Map<string, Lisp>;

/** Fold only pure data constructors used by Custom themes. All other forms stay inert. */
export function readEmacsTheme(text: string): EmacsThemeData {
  const forms = readLisp(text),
    faces = new Map<string, Lisp[]>(),
    globals: Env = new Map(),
    functions = new Map<string, Lisp[]>();
  const data: EmacsThemeData = { name: '', description: '', faces };
  let operations = 0,
    declarations = 0;
  function unsupported(
    message = 'This theme computes colors with an unsupported Lisp expression. Use a Custom theme with literal colors or local palette bindings.',
  ): never {
    return fail('EMACS_EXPRESSION', message);
  }
  const step = (depth: number) => {
    if (++operations > 200000 || depth > LIMITS.depth)
      fail('EMACS_LIMIT', 'Emacs theme expressions exceed the conversion limit.');
  };
  const truth = (value: Lisp) => !nil(value);
  const boundedList = (items: Lisp[]): Lisp[] => {
    if (items.length > LIMITS.declarations)
      fail('EMACS_LIMIT', 'A computed palette list is too large.');
    return items;
  };
  const joinStrings = (parts: string[]): string => {
    if (parts.reduce((n, s) => n + s.length, 0) > LIMITS.file)
      fail('EMACS_LIMIT', 'A computed palette string is too large.');
    return parts.join('');
  };
  function dataEqual(a: Lisp, b: Lisp, depth: number): boolean {
    step(depth);
    if (a === b) return true;
    if (typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) || Array.isArray(b))
      return (
        Array.isArray(a) &&
        Array.isArray(b) &&
        a.length === b.length &&
        a.every((value, i) => dataEqual(value, b[i], depth + 1))
      );
    if ('symbol' in a || 'symbol' in b)
      return 'symbol' in a && 'symbol' in b && a.symbol === b.symbol;
    return dataEqual(a.vector, b.vector, depth + 1);
  }
  function quasi(value: Lisp, env: Env, depth: number, level = 1): Lisp {
    step(depth);
    if (!Array.isArray(value)) {
      if (typeof value === 'object' && 'vector' in value)
        return { vector: list(quasi(value.vector, env, depth + 1, level)) };
      return value;
    }
    const head = symbolName(value[0]);
    if (head === 'unquote' && level === 1) return evaluate(value[1], env, depth + 1);
    if (head === 'quasiquote') return [value[0], quasi(value[1], env, depth + 1, level + 1)];
    if (head === 'unquote') return [value[0], quasi(value[1], env, depth + 1, level - 1)];
    const out: Lisp[] = [];
    for (const item of value) {
      if (Array.isArray(item) && symbolName(item[0]) === 'unquote-splicing' && level === 1) {
        const x = evaluate(item[1], env, depth + 1);
        if (!Array.isArray(x)) unsupported();
        boundedList(x);
        out.push(...x);
      } else out.push(quasi(item, env, depth + 1, level));
    }
    return boundedList(out);
  }
  function bind(bindings: Lisp, env: Env, sequential: boolean, depth: number): Env {
    const child = new Map(env);
    for (const binding of list(bindings)) {
      const pair = list(binding),
        name = symbolName(pair[0] ?? binding);
      if (!name) unsupported();
      child.set(name, evaluate(pair[1] ?? symbol('nil'), sequential ? child : env, depth + 1));
    }
    return child;
  }
  function call(fn: Lisp, args: Lisp[], env: Env, depth: number): Lisp {
    step(depth);
    let body =
      Array.isArray(fn) && symbolName(fn[0]) === 'lambda'
        ? fn.slice(1)
        : functions.get(symbolName(fn) ?? '');
    if (!body) unsupported();
    const params = list(body[0]);
    if (params.length !== args.length) unsupported();
    const child = new Map(env);
    params.forEach((p, i) => {
      const name = symbolName(p);
      if (!name) unsupported();
      child.set(name, args[i]);
    });
    let result: Lisp = symbol('nil');
    for (const expr of body.slice(1)) result = evaluate(expr, child, depth + 1);
    return result;
  }
  function evaluate(expr: Lisp, env: Env, depth = 0): Lisp {
    step(depth);
    if (typeof expr === 'string' || typeof expr === 'number') return expr;
    if (!Array.isArray(expr)) {
      if ('vector' in expr) return expr;
      if (expr.symbol === 'nil' || expr.symbol === 't' || expr.symbol.startsWith(':')) return expr;
      if (env.has(expr.symbol)) return env.get(expr.symbol)!;
      return unsupported(
        `Cannot resolve palette value “${expr.symbol}” without executing Emacs code.`,
      );
    }
    if (!expr.length) return expr;
    const op = symbolName(expr[0]),
      args = expr.slice(1);
    if (op === 'quote' || op === 'function') return args[0];
    if (op === 'quasiquote') return quasi(args[0], env, depth + 1);
    if (op === 'let' || op === 'let*') {
      const child = bind(args[0], env, op === 'let*', depth);
      let result: Lisp = symbol('nil');
      for (const v of args.slice(1)) result = evaluate(v, child, depth + 1);
      return result;
    }
    if (op === 'if')
      return evaluate(
        truth(evaluate(args[0], env, depth + 1)) ? args[1] : (args[2] ?? symbol('nil')),
        env,
        depth + 1,
      );
    if (op === 'cond') {
      for (const clause of args.map(list))
        if (truth(evaluate(clause[0], env, depth + 1)))
          return evaluate(clause.at(-1)!, env, depth + 1);
      return symbol('nil');
    }
    if (op === 'and' || op === 'or') {
      let result: Lisp = symbol(op === 'and' ? 't' : 'nil');
      for (const arg of args) {
        result = evaluate(arg, env, depth + 1);
        if ((op === 'and') !== truth(result)) break;
      }
      return result;
    }
    if (op === 'mapcar') {
      const fn = evaluate(args[0], env, depth + 1),
        seq = evaluate(args[1], env, depth + 1),
        items = Array.isArray(seq)
          ? seq
          : typeof seq === 'object' && 'vector' in seq
            ? seq.vector
            : unsupported();
      return boundedList(items).map((item) => call(fn, [item], env, depth + 1));
    }
    if (op === 'lambda') return expr;
    const values = args.map((arg) => evaluate(arg, env, depth + 1));
    if (op === 'list') return boundedList(values);
    if (op === 'vector') return { vector: boundedList(values) };
    if (op === 'append')
      return values.reduce<Lisp[]>(
        (out, value) =>
          boundedList([
            ...out,
            ...(Array.isArray(value) ? boundedList(value) : nil(value) ? [] : unsupported()),
          ]),
        [],
      );
    if (op === 'cons') return boundedList([values[0], ...list(values[1])]);
    if (op === 'car') return list(values[0])[0] ?? symbol('nil');
    if (op === 'cdr') return list(values[0]).slice(1);
    if (op === 'cadr') return list(values[0])[1] ?? symbol('nil');
    if (op === 'nth' && typeof values[0] === 'number')
      return list(values[1])[values[0]] ?? symbol('nil');
    if (op === 'concat' && values.every((value) => typeof value === 'string'))
      return joinStrings(values);
    if (op === 'format' && typeof values[0] === 'string') {
      let i = 1,
        offset = 0,
        result = '';
      for (const match of values[0].matchAll(/%[%sd]/g)) {
        const part =
          match[0] === '%%'
            ? '%'
            : typeof values[i] === 'string' || typeof values[i] === 'number'
              ? String(values[i++])
              : unsupported();
        result = joinStrings([result, values[0].slice(offset, match.index), part]);
        offset = match.index! + 2;
      }
      return joinStrings([result, values[0].slice(offset)]);
    }
    if (op === 'equal' || op === 'eq' || op === 'string=')
      return symbol(dataEqual(values[0], values[1], depth + 1) ? 't' : 'nil');
    if (op === 'not' || op === 'null') return symbol(nil(values[0]) ? 't' : 'nil');
    if (op && functions.has(op)) return call(symbol(op), values, env, depth + 1);
    return unsupported();
  }
  function themeCall(op: string, args: Lisp[]) {
    const theme = symbolName(args[0]);
    if (!theme || (data.name && theme !== data.name))
      unsupported('An Emacs file must define one Custom color theme.');
    data.name ||= theme;
    if (op === 'custom-theme-set-faces')
      for (const spec of args.slice(1)) {
        const pair = list(spec),
          face = symbolName(pair[0]);
        if (!face || !Array.isArray(pair[1]))
          unsupported('Expected a face name and display specifications.');
        if (++declarations > LIMITS.declarations)
          fail('DECLARATION_LIMIT', 'This theme has more than 10,000 faces.');
        faces.set(face, pair[1]);
      }
    else
      for (const spec of args.slice(1).map(list))
        if (symbolName(spec[0]) === 'ansi-color-names-vector') {
          const value = spec[1];
          const vector =
            typeof value === 'object' && !Array.isArray(value) && 'vector' in value
              ? value.vector
              : list(value);
          if (vector.length !== 8)
            unsupported('ansi-color-names-vector must contain eight colors.');
          data.ansi = vector;
        }
  }
  function containsFaces(expr: Lisp): boolean {
    return (
      Array.isArray(expr) &&
      (symbolName(expr[0]) === 'custom-theme-set-faces' || expr.some(containsFaces))
    );
  }
  function statement(expr: Lisp, env: Env, depth = 0): void {
    step(depth);
    if (!Array.isArray(expr) || !expr.length) return;
    const op = symbolName(expr[0]),
      args = expr.slice(1);
    if (op === 'deftheme') {
      const name = symbolName(args[0]);
      if (!name || (data.name && data.name !== name))
        unsupported('An Emacs file must define one Custom color theme.');
      data.name = name;
      if (typeof args[1] === 'string') data.description = args[1];
      for (let i = 1; i < args.length - 1; i++)
        if (symbolName(args[i]) === ':background-mode') {
          const v = symbolName(evaluate(args[i + 1], env, depth + 1));
          if (v === 'light' || v === 'dark') data.background = v;
        }
    } else if (op === 'let' || op === 'let*') {
      const child = bind(args[0], env, op === 'let*', depth);
      for (const form of args.slice(1)) statement(form, child, depth + 1);
    } else if (op === 'progn' || op === 'eval-and-compile') {
      for (const form of args) statement(form, env, depth + 1);
    } else if (op === 'defvar' || op === 'defconst' || op === 'setq') {
      const pairs = op === 'setq' ? args : args.slice(0, 2);
      for (let i = 0; i < pairs.length; i += 2) {
        const name = symbolName(pairs[i]);
        if (!name) unsupported();
        try {
          env.set(name, evaluate(pairs[i + 1] ?? symbol('nil'), env, depth + 1));
        } catch {
          /* Unresolved non-color settings stay inert; using them later is an error. */
        }
      }
    } else if (op === 'defun') {
      const name = symbolName(args[0]);
      if (name)
        functions.set(
          name,
          args.slice(1).filter((arg, i) => i === 0 || typeof arg !== 'string'),
        );
    } else if (op === 'custom-theme-set-faces' || op === 'custom-theme-set-variables')
      themeCall(
        op,
        args.map((arg) => evaluate(arg, env, depth + 1)),
      );
    else if (op === 'apply') {
      const fn = symbolName(evaluate(args[0], env, depth + 1));
      if (fn === 'custom-theme-set-faces' || fn === 'custom-theme-set-variables') {
        const values = args.slice(1).map((arg) => evaluate(arg, env, depth + 1));
        themeCall(fn, [...values.slice(0, -1), ...list(values.at(-1))]);
      } else if (containsFaces(expr)) unsupported();
    } else if (op === 'if' || op === 'when' || op === 'unless') {
      if (!containsFaces(expr)) return;
      const condition = truth(evaluate(args[0], env, depth + 1));
      const active =
        op === 'if'
          ? [condition ? args[1] : (args[2] ?? symbol('nil'))]
          : condition === (op === 'when')
            ? args.slice(1)
            : [];
      for (const form of active) statement(form, env, depth + 1);
    } else if (containsFaces(expr)) unsupported();
    // require, provide, custom-autoload, load-path changes and arbitrary startup code never run.
  }
  for (const form of forms) statement(form, globals);
  if (!data.name || !faces.size)
    fail(
      'SOURCE_MISMATCH',
      'Use an Emacs Custom theme defining colors with custom-theme-set-faces.',
    );
  return data;
}
