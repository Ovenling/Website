import { LIMITS, fail } from './types';

export const jsonObject = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

/** JSON/JSONC data only. Bound nesting and declarations before constructing
 * objects, preserve string contents, and reject ambiguous duplicate keys. */
export function readJson(text: string, file = 'theme.json', comments = true): unknown {
  let offset = 0,
    declarations = 0;
  const error = (message: string): never =>
    fail('THEME_JSON', message, { file, line: text.slice(0, offset).split('\n').length });
  const space = () => {
    while (offset < text.length) {
      if (/\s/.test(text[offset])) {
        offset++;
        continue;
      }
      if (comments && text.startsWith('//', offset)) {
        const end = text.indexOf('\n', offset + 2);
        offset = end < 0 ? text.length : end;
      } else if (comments && text.startsWith('/*', offset)) {
        const end = text.indexOf('*/', offset + 2);
        if (end < 0) error('Close the JSON comment.');
        offset = end + 2;
      } else break;
    }
  };
  const string = (): string => {
    const start = offset++;
    while (offset < text.length) {
      const char = text[offset++];
      if (char === '\\') {
        offset++;
        continue;
      }
      if (char === '"') {
        try {
          return JSON.parse(text.slice(start, offset));
        } catch {
          error('Invalid JSON string.');
        }
      }
    }
    return error('Close the JSON string.');
  };
  const value = (depth: number): unknown => {
    if (depth > LIMITS.depth) error('This JSON theme is nested too deeply.');
    if (++declarations > LIMITS.declarations) error('This JSON theme has too many values.');
    space();
    const char = text[offset];
    if (char === '"') return string();
    if (char === '{' || char === '[') {
      offset++;
      const object: Record<string, unknown> = Object.create(null),
        array: unknown[] = [];
      const closing = char === '{' ? '}' : ']';
      space();
      if (text[offset] === closing) {
        offset++;
        return char === '{' ? object : array;
      }
      while (offset < text.length) {
        space();
        if (char === '{') {
          if (text[offset] !== '"') error('Quote JSON property names.');
          const key = string();
          if (Object.hasOwn(object, key)) error(`Duplicate JSON property ${key}.`);
          space();
          if (text[offset++] !== ':') error('Expected a colon after the JSON property.');
          object[key] = value(depth + 1);
        } else array.push(value(depth + 1));
        space();
        if (text[offset] === closing) {
          offset++;
          return char === '{' ? object : array;
        }
        if (text[offset++] !== ',') error('Separate JSON values with commas.');
        space();
        if (comments && text[offset] === closing) {
          offset++;
          return char === '{' ? object : array;
        }
      }
      return error('Close the JSON object or array.');
    }
    const literal = /^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(
      text.slice(offset),
    );
    if (!literal) return error('Expected a JSON value.');
    offset += literal[0].length;
    const parsed = JSON.parse(literal[0]);
    if (typeof parsed === 'number' && !Number.isFinite(parsed)) error('Use a finite JSON number.');
    return parsed;
  };
  const parsed = value(0);
  space();
  if (offset !== text.length) error('Unexpected text after the JSON theme.');
  return parsed;
}
