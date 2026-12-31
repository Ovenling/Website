import { parseBat, serializeBat } from './bat';
import type { InputFile } from '../core/types';

// Both applications read syntect TextMate plists, with different rendering
// semantics handled by their profiles and separate preview components.
export const parseCodex = (file: InputFile) => parseBat(file, 'codex');
export const serializeCodex = serializeBat;
