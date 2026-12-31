import type { Snippet } from 'svelte';

export interface ApplicationSurfaceProps {
  c: (key: string) => string;
  token: Snippet<[key: string, text: string, background?: string]>;
}
