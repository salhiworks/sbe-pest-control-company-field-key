import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { serviceBusinessEngine } from '@profitstudio/service-business-engine/vite';

/**
 * Preload the two faces every page needs above the fold (Literata roman and italic,
 * latin, the headline face), so text does not reflow when it arrives. The engine writes every
 * page from index.html, so the link reaches them all.
 */
function preloadDisplayFont(): Plugin {
  let base = '/';
  return {
    name: 'hawthorn-preload-display-font',
    apply: 'build',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // The roman (optical sizes) and the italic: the hero headline sets both.
        const fonts = Object.keys(ctx.bundle ?? {}).filter((f) => /literata-latin-opsz-(normal|italic)-[\w-]+\.woff2$/.test(f));
        if (!fonts.length) return html;
        return { html, tags: fonts.map((font) => ({ tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: base + font, crossorigin: '' }, injectTo: 'head' as const })) };
      },
    },
  };
}

// The website's address and whether search engines may index it come from
// .env (SITE_URL, SITE_INDEXING) — never a VITE_ variable, so they stay out
// of the browser bundle. See CUSTOMIZE.md → "In the code".
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      react(),
      preloadDisplayFont(),
      serviceBusinessEngine({
        siteUrl: env.SITE_URL || 'https://www.hawthorn-pest.example/',
        niche: './src/site/niche.ts',
        content: './src/site/content.ts',
        demo: './src/site/demo.ts',
        templates: './src/site/templates.tsx',
        seo: { headline: 'home.headline', intro: 'seo.description', image: 'home.heroImage' },
        requestLink: '/quote/',
        // SITE_INDEXING=off: a staging or rehearsal build (noindex everywhere,
        // no sitemap). Not access control — protect a private address itself.
        indexing: env.SITE_INDEXING !== 'off',
      }),
    ],
    build: { target: 'es2022', cssMinify: true },
  };
});
