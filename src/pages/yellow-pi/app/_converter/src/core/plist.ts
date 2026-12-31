import { fail } from './types';
import { readThemeXml, type XmlElement } from './xml-reader';

export function plist(node: XmlElement, file: string): unknown {
  const error = (message: string): never => fail('THEME_PLIST', message, { file, line: node.line });
  if (node.attributes.size) error('Unexpected plist attributes.');
  if (node.name === 'dict') {
    if (node.text.trim() || node.children.length % 2)
      error('A plist dictionary needs paired keys and values.');
    const result: Record<string, unknown> = Object.create(null);
    for (let i = 0; i < node.children.length; i += 2) {
      const key = node.children[i];
      if (key.name !== 'key' || key.children.length || key.attributes.size)
        error('Expected a plist key.');
      if (Object.hasOwn(result, key.text)) error(`Duplicate plist key ${key.text}.`);
      result[key.text] = plist(node.children[i + 1], file);
    }
    return result;
  }
  if (node.name === 'array') {
    if (node.text.trim()) error('Unexpected text in a plist array.');
    return node.children.map((child) => plist(child, file));
  }
  if (node.children.length) error('A plist scalar cannot contain other elements.');
  if (node.name === 'string') return node.text;
  if (['true', 'false'].includes(node.name) && !node.text.trim()) return node.name === 'true';
  if (
    ['integer', 'real'].includes(node.name) &&
    node.text.trim() &&
    Number.isFinite(Number(node.text))
  )
    return Number(node.text);
  return error(`Unsupported plist value ${node.name}.`);
}
export function readPlist(text: string, file: string): unknown {
  const root = readThemeXml(text, file, true);
  if (
    root.name !== 'plist' ||
    root.children.length !== 1 ||
    root.text.trim() ||
    [...root.attributes].some(([key, value]) => key !== 'version' || value !== '1.0')
  )
    fail('THEME_PLIST', 'Choose an XML theme property list.', { file });
  return plist(root.children[0], file);
}
