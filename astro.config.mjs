import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://emmanueledurante.com',
  // Download during build; browsers fetch these fonts from our own domain.
  fonts: [
    {
      name: 'Instrument Sans',
      cssVariable: '--local-instrument-sans',
      provider: fontProviders.google(),
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      formats: ['woff2'],
    },
    {
      name: 'Geist Mono',
      cssVariable: '--local-geist-mono',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      formats: ['woff2'],
    },
  ],
});
