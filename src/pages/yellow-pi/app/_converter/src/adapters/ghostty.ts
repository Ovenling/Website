import { parseTerminalLines, serializeTerminalLines } from './terminal';
import type { InputFile, TerminalOptions, Value } from '../core/types';
export const parseGhostty = (file: InputFile) => parseTerminalLines(file, 'ghostty');
export const serializeGhostty = (
  name: string,
  values: Record<string, Value>,
  options?: TerminalOptions,
) => serializeTerminalLines(name, values, 'ghostty', options);
