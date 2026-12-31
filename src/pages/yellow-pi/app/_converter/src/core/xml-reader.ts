import { LIMITS, fail } from './types';

export interface XmlElement {
  name: string;
  attributes: Map<string, string>;
  children: XmlElement[];
  text: string;
  line: number;
}

/** Bounded theme XML, without DOMParser or resource resolution. Plist mode also
 * reads leaf text and ignores the standard Apple doctype without loading it. */
export function readThemeXml(text: string, file: string, plist = false): XmlElement {
  let offset = 0,
    declarations = 0;
  const lineStarts = [0];
  for (let next = text.indexOf('\n'); next !== -1; next = text.indexOf('\n', next + 1))
    lineStarts.push(next + 1);
  const lineAt = () => {
    let low = 0,
      high = lineStarts.length;
    while (low + 1 < high) {
      const middle = (low + high) >>> 1;
      if (lineStarts[middle] <= offset) low = middle;
      else high = middle;
    }
    return low + 1;
  };
  const stack: XmlElement[] = [];
  let root: XmlElement | undefined;
  let doctype = false;
  const error = (message: string): never =>
    fail(plist ? 'BAT_XML' : 'BLENDER_XML', message, { file, line: lineAt() });
  const count = () => {
    if (++declarations > LIMITS.declarations)
      error('This theme has more than 10,000 XML elements and attributes.');
  };
  const whitespace = () => {
    while (/[ \t\r\n]/.test(text[offset] ?? '') && offset < text.length) offset++;
  };
  const name = () => {
    const match = /^[A-Za-z_][A-Za-z0-9_.:-]*/.exec(text.slice(offset));
    if (!match) error('Expected an XML element or attribute name.');
    offset += match![0].length;
    return match![0];
  };
  const unescape = (input: string) =>
    input.replace(/&([^;]*);|&/g, (entity, code?: string) => {
      const named: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
      if (code && Object.hasOwn(named, code)) return named[code];
      if (code && /^#(?:[0-9]+|x[0-9a-fA-F]+)$/.test(code)) {
        const n = code[1] === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
        if (
          [9, 10, 13].includes(n) ||
          (n >= 32 &&
            n <= 0x10ffff &&
            !(n >= 0xd800 && n <= 0xdfff) &&
            n !== 0xfffe &&
            n !== 0xffff)
        )
          return String.fromCodePoint(n);
      }
      return error(`Unsupported XML entity ${entity}.`);
    });
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/.test(text))
    error('The theme contains an invalid XML character.');
  // The input decoder already enforces UTF-8 and strips a possible BOM.
  if (text.startsWith('<?xml')) {
    const declaration =
      /^<\?xml\s+version\s*=\s*(['"])1\.0\1(?:\s+encoding\s*=\s*(['"])UTF-8\2)?(?:\s+standalone\s*=\s*(['"])(?:yes|no)\3)?\s*\?>/i.exec(
        text,
      );
    if (!declaration) error('Use an XML 1.0 UTF-8 theme.');
    offset = declaration![0].length;
  }
  while (offset < text.length) {
    if (plist && stack.length && text[offset] !== '<') {
      const end = text.indexOf('<', offset);
      if (end < 0) error('The XML theme is incomplete.');
      const value = text.slice(offset, end);
      if (value.includes(']]>')) error('Escape the CDATA closing sequence in XML text.');
      stack.at(-1)!.text += unescape(value);
      offset = end;
      continue;
    }
    whitespace();
    if (offset === text.length) break;
    if (text.startsWith('<!--', offset)) {
      const end = text.indexOf('-->', offset + 4);
      if (end < 0 || text.slice(offset + 4, end).includes('--') || text[end - 1] === '-')
        error('Close the XML comment without an embedded double hyphen.');
      offset = end + 3;
      continue;
    }
    if (plist && text.startsWith('<![CDATA[', offset) && stack.length) {
      const end = text.indexOf(']]>', offset + 9);
      if (end < 0) error('Close the XML CDATA section.');
      stack.at(-1)!.text += text.slice(offset + 9, end);
      offset = end + 3;
      continue;
    }
    if (plist && !root && text.startsWith('<!DOCTYPE', offset)) {
      if (doctype) error('Provide at most one plist doctype.');
      doctype = true;
      const declaration =
        /^<!DOCTYPE\s+plist\s+PUBLIC\s+(["'])-\/\/Apple(?: Computer)?\/\/DTD PLIST 1\.0\/\/EN\1\s+(["'])https?:\/\/www\.apple\.com\/DTDs\/PropertyList-1\.0\.dtd\2\s*>/.exec(
          text.slice(offset),
        );
      if (!declaration)
        error(
          'Only the standard plist doctype is supported; entities and custom DTDs are not loaded.',
        );
      offset += declaration![0].length;
      continue;
    }
    if (text.startsWith('<!', offset) || text.startsWith('<?', offset))
      error(
        'Only theme elements are supported. XML declarations, DTDs and external entities are not loaded.',
      );
    if (text.startsWith('</', offset)) {
      offset += 2;
      const closing = name();
      whitespace();
      if (text[offset++] !== '>' || stack.pop()?.name !== closing)
        error('The XML closing tag does not match its opening tag.');
      continue;
    }
    if (text[offset++] !== '<') error('Unexpected text outside a theme attribute.');
    count();
    const element: XmlElement = {
      name: name(),
      attributes: new Map(),
      children: [],
      text: '',
      line: lineAt(),
    };
    let selfClosing = false;
    while (true) {
      const before = offset;
      whitespace();
      if (text.startsWith('/>', offset)) {
        offset += 2;
        selfClosing = true;
        break;
      }
      if (text[offset] === '>') {
        offset++;
        break;
      }
      if (before === offset) error('Separate XML attributes with whitespace.');
      count();
      const key = name();
      if (element.attributes.has(key)) error(`Duplicate XML attribute ${key}.`);
      whitespace();
      if (text[offset++] !== '=') error('Expected an XML attribute assignment.');
      whitespace();
      const quote = text[offset++];
      if (quote !== '"' && quote !== "'") error('Quote XML attribute values.');
      const end = text.indexOf(quote, offset);
      if (end < 0) error('Close the XML attribute value.');
      const value = text.slice(offset, end);
      if (value.includes('<')) error('Escape angle brackets in XML attributes.');
      element.attributes.set(key, unescape(value));
      offset = end + 1;
    }
    if (stack.length >= LIMITS.depth) error('This XML theme is nested too deeply.');
    if (stack.length) stack.at(-1)!.children.push(element);
    else if (root) error('Provide one XML root element.');
    else root = element;
    if (!selfClosing) stack.push(element);
  }
  if (stack.length || !root) error('The XML theme is incomplete.');
  return root!;
}
