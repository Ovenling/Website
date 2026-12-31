import { defineConfig } from 'astro/config';
import { satteri, satteriCreateHighlightFn } from '@astrojs/markdown-satteri';
import svelte from '@astrojs/svelte';
import { imageDimensions } from './src/lib/image-dimensions.mjs';

const highlightCode = await satteriCreateHighlightFn('shiki');
const highlightFencedCode = {
  name: 'docs-code-highlight',
  element: {
    filter: ['pre'],
    visit(node, context) {
      const code = node.children?.find((child) => child.type === 'element' && child.tagName === 'code');
      const classes = code?.properties?.className;
      // Reparsed raw HTML keeps the code class but drops Satteri's language metadata.
      const language = Array.isArray(classes) && classes.find((value) => value.startsWith('language-'));
      if (language) return highlightCode(context.textContent(code), language.slice('language-'.length));
    },
  },
};

export default defineConfig({
  site: 'https://ovenl.ing',
  output: 'static',
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  server: { port: 3000 },
  devToolbar: { enabled: false },
  // Yellow π supplies its own document head, so Svelte must load its component styles.
  integrations: [svelte({ emitCss: false })],
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: { rawHtml: true },
      hastPlugins: [highlightFencedCode, {
        name: 'docs-image-dimensions',
        element: {
          filter: ['img'],
          async visit(node, context) {
            const { src, width, height } = node.properties;
            if (!src?.startsWith('/images/') || width || height) return;
            const size = await imageDimensions(src);
            context.setProperty(node, 'width', size.width);
            context.setProperty(node, 'height', size.height);
          },
        },
      }, {
        name: 'docs-video-playback',
        element: {
          filter: ['video'],
          visit(node, context) {
            context.setProperty(node, 'controls', true);
            context.setProperty(node, 'muted', true);
            context.setProperty(node, 'autoPlay', null);
          },
        },
      }],
    }),
  },
  vite: {
    worker: { format: 'iife' },
  },
});
