import type { Color, ContrastCheck, Conversion } from '../../core/types';

export interface NativePreviewProps {
  result: Conversion;
  inspect: (key: string, background?: string) => void;
  original?: boolean;
  colors?: Record<string, Color>;
  repairCheck?: ContrastCheck | null;
}
