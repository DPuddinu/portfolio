import { defineConfig, fontProviders } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';
import compress from 'astro-compress';
import compressor from 'astro-compressor';
import robotsTxt from 'astro-robots-txt';

import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://dpuddinu.vercel.app',
  trailingSlash: 'always',
  fonts: [
    {
      name: 'Geist',
      cssVariable: '--font-geist',
      provider: fontProviders.local(),
      options: { variants: [{ src: ['./src/assets/fonts/Geist-Regular.woff'], weight: 400 }] }
    },
    {
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      provider: fontProviders.local(),
      fallbacks: ['Consolas', 'monospace'],
      options: { variants: [{ src: ['./src/assets/fonts/GeistMono-Light.woff'], weight: 300 }] }
    },
    {
      name: 'Afacad Flux',
      cssVariable: '--font-afacad-flux',
      provider: fontProviders.local(),
      options: { variants: [{ src: ['./src/assets/fonts/AfacadFlux.ttf'], weight: '100 1000' }] }
    }
  ],
  vite: { plugins: [tailwind()] },
  integrations: [compress(), sitemap(), compressor(), robotsTxt()],

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  },

  adapter: vercel({
    webAnalytics: {
      enabled: true
    }
  })
});
