import { LIMITS, fail } from './types';
export interface KdlNode {
  name: string;
  args: string[];
  props: Record<string, string>;
  children: KdlNode[];
  line: number;
}
type Token = { value: string; kind: 'word' | 'string' | 'punct'; line: number };
/** Data-only KDL reader. No include I/O or evaluation. Handles slash-dash and nested comments. */
export function parseKdl(text: string): KdlNode[] {
  const tokens: Token[] = [];
  let i = 0,
    line = 1;
  const bad = (message: string): never => fail('KDL_SYNTAX', message, { line });
  const push = (value: string, kind: Token['kind'] = 'punct') => {
    tokens.push({ value, kind, line });
    if (tokens.length > LIMITS.declarations * 32) bad('Too many KDL tokens.');
  };
  while (i < text.length) {
    const c = text[i];
    if (c === '\n') {
      push('\n');
      line++;
      i++;
      continue;
    }
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (text.startsWith('//', i)) {
      while (i < text.length && text[i] !== '\n') i++;
      continue;
    }
    if (text.startsWith('/*', i)) {
      i += 2;
      let depth = 1;
      while (i < text.length && depth) {
        if (text.startsWith('/*', i)) {
          if (++depth > LIMITS.depth) bad('KDL comments exceed 32 levels.');
          i += 2;
        } else if (text.startsWith('*/', i)) {
          depth--;
          i += 2;
        } else {
          if (text[i] === '\n') line++;
          i++;
        }
      }
      if (depth) bad('Unterminated KDL comment.');
      continue;
    }
    if (text.startsWith('/-', i)) {
      push('/-');
      i += 2;
      continue;
    }
    if (c === '\\') {
      i++;
      while (/[ \t\r]/.test(text[i] ?? '')) i++;
      if (text.startsWith('//', i)) while (i < text.length && text[i] !== '\n') i++;
      if (text[i] !== '\n') bad('Expected a newline after a KDL continuation.');
      i++;
      line++;
      continue;
    }
    const raw = /^(?:r(#{0,16})|([#]{1,16}))"/.exec(text.slice(i));
    if (raw) {
      const hashes = raw[1] ?? raw[2],
        end = '"' + hashes,
        start = i + raw[0].length,
        close = text.indexOf(end, start);
      if (close < 0) bad('Unterminated KDL raw string.');
      const value = text.slice(start, close);
      push(value, 'string');
      line += (value.match(/\n/g) ?? []).length;
      i = close + end.length;
      continue;
    }
    if (c === '"') {
      const start = i++;
      let value = '';
      while (i < text.length && text[i] !== '"') {
        if (text[i] === '\\') {
          const escape = text[++i];
          const map: Record<string, string> = {
            n: '\n',
            r: '\r',
            t: '\t',
            b: '\b',
            f: '\f',
            '"': '"',
            '\\': '\\',
            '/': '/',
          };
          if (escape === 'u' && text[i + 1] === '{') {
            const end = text.indexOf('}', i + 2),
              hex = text.slice(i + 2, end);
            if (end < 0 || !/^[\da-f]{1,6}$/i.test(hex) || parseInt(hex, 16) > 0x10ffff)
              bad('Invalid KDL Unicode escape.');
            value += String.fromCodePoint(parseInt(hex, 16));
            i = end + 1;
          } else if (Object.hasOwn(map, escape)) {
            value += map[escape];
            i++;
          } else bad('Unsupported KDL string escape.');
        } else {
          if (text[i] === '\n') line++;
          value += text[i++];
        }
      }
      if (i >= text.length) bad(`Unterminated KDL string at offset ${start}.`);
      i++;
      push(value, 'string');
      continue;
    }
    if ('{};=()'.includes(c)) {
      push(c);
      i++;
      continue;
    }
    const start = i;
    while (
      i < text.length &&
      !/[\s{};=()"\\]/.test(text[i]) &&
      !text.startsWith('//', i) &&
      !text.startsWith('/*', i) &&
      !text.startsWith('/-', i)
    )
      i++;
    if (i === start) bad('Invalid KDL token.');
    push(text.slice(start, i), 'word');
  }
  let at = 0,
    count = 0;
  const is = (value: string) => tokens[at]?.kind === 'punct' && tokens[at].value === value;
  const separators = () => {
    while (is('\n') || is(';')) at++;
  };
  const value = (): string => {
    if (is('(')) {
      at++;
      if (!tokens[at] || tokens[at].kind === 'punct') bad('Expected a KDL type annotation.');
      at++;
      if (!is(')')) bad('Unclosed KDL type annotation.');
      at++;
    }
    const token = tokens[at++];
    if (!token || token.kind === 'punct') bad('Expected a KDL value.');
    return token.value;
  };
  function node(depth: number): KdlNode {
    if (depth > LIMITS.depth) bad('KDL nesting exceeds 32 levels.');
    if (++count > LIMITS.declarations) bad('This file has more than 10,000 KDL nodes.');
    const start = tokens[at];
    const name = value(),
      args: string[] = [],
      props: Record<string, string> = Object.create(null);
    let children: KdlNode[] = [];
    while (at < tokens.length && !is('\n') && !is(';') && !is('}')) {
      let ignored = false;
      if (is('/-')) {
        ignored = true;
        at++;
        while (is('\n')) at++;
      }
      if (is('{')) {
        at++;
        const parsed = nodes(depth + 1, true);
        if (!ignored) {
          children = parsed;
          if (at < tokens.length && !is('\n') && !is(';') && !is('}'))
            bad('Separate KDL nodes with a newline or semicolon.');
          break;
        }
        continue;
      }
      const entry = value();
      if (is('=')) {
        at++;
        const v = value();
        if (!ignored) {
          if (Object.hasOwn(props, entry)) bad('Duplicate KDL property.');
          props[entry] = v;
        }
      } else if (!ignored) args.push(entry);
    }
    return { name, args, props, children, line: start.line };
  }
  function nodes(depth: number, nested = false): KdlNode[] {
    const result: KdlNode[] = [];
    separators();
    while (at < tokens.length && !is('}')) {
      let ignored = false;
      if (is('/-')) {
        ignored = true;
        at++;
        while (is('\n')) at++;
      }
      const parsed = node(depth);
      if (!ignored) result.push(parsed);
      separators();
    }
    if (nested) {
      if (!is('}')) bad('Unclosed KDL children block.');
      at++;
    } else if (is('}')) bad('Unexpected closing KDL brace.');
    return result;
  }
  return nodes(0);
}
