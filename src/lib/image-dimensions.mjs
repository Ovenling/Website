import { readFile } from 'node:fs/promises';
import { imageMetadata } from 'astro/assets/utils';

// Public images bypass Astro's asset pipeline. Reserve their space in the generated HTML.
export async function imageDimensions(src) {
  const { width, height } = await imageMetadata(await readFile('public' + src), src);
  return { width, height };
}
