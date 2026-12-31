import { toCss } from '../../core/color';
import { GTK_ROLES, gtkKey, type GtkFormat, type GtkRole } from '../../core/gtk-profile';
import type { Color } from '../../core/types';
export const gtkStyle = (colors: Record<string, Color>, format: GtkFormat) =>
  (Object.keys(GTK_ROLES) as GtkRole[])
    .map((role) => `--gtk-${role}:${toCss(colors[gtkKey(format, role)])}`)
    .join(';');
