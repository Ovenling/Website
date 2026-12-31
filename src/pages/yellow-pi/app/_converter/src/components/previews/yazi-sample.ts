import type { Conversion } from '../../core/types';
// Resolve the small fixed file sample against common literal/glob rules. Rules
// themselves are retained unchanged; arbitrary patterns are never executed.
export function yaziSampleRule(result: Conversion, name: string): string {
  const filetype = result.tuiOptions?.document.filetype as { rules?: unknown[] } | undefined;
  const rules = filetype?.rules ?? [];
  const matches = (pattern: string) => {
    if (pattern.length > 1024 || /[{}[\]\\]/.test(pattern)) return false;
    let states = new Set([0]);
    for (const character of pattern) {
      const next = new Set<number>();
      for (const offset of states) {
        if (character === '*') for (let i = offset; i <= name.length; i++) next.add(i);
        else if (offset < name.length && (character === '?' || character === name[offset]))
          next.add(offset + 1);
      }
      states = next;
    }
    return states.has(name.length);
  };
  const i = rules.findIndex(
    (rule: any) =>
      rule &&
      typeof rule === 'object' &&
      !rule.is &&
      !rule.mime &&
      typeof (rule.url ?? rule.name) === 'string' &&
      matches(rule.url ?? rule.name),
  );
  return i < 0 ? '' : `filetype.rules.${i}`;
}
