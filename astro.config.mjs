import { defineConfig, fontProviders } from 'astro/config';
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

// Derive legacy raster and ICO assets from the canonical SVG on every build.
function brandIcons() {
  return {
    name: 'brand-icons',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const svg = await readFile(new URL('favicon.svg', dir));
        const png = (size) => sharp(svg).resize(size, size).png().toBuffer();
        for (const [file, size] of [['favicon-48.png', 48], ['favicon-192.png', 192], ['apple-touch-icon.png', 180]]) {
          await writeFile(new URL(file, dir), await png(size));
        }
        const sizes = [16, 32, 48];
        const images = await Promise.all(sizes.map(png));
        const directory = Buffer.alloc(6 + 16 * sizes.length);
        directory.writeUInt16LE(1, 2);
        directory.writeUInt16LE(sizes.length, 4);
        let offset = directory.length;
        images.forEach((image, i) => {
          const entry = 6 + 16 * i;
          directory[entry] = directory[entry + 1] = sizes[i];
          directory.writeUInt16LE(1, entry + 4);
          directory.writeUInt16LE(32, entry + 6);
          directory.writeUInt32LE(image.length, entry + 8);
          directory.writeUInt32LE(offset, entry + 12);
          offset += image.length;
        });
        await writeFile(new URL('favicon.ico', dir), Buffer.concat([directory, ...images]));
      },
    },
  };
}

export default defineConfig({
  site: 'https://emmanueledurante.com',
  integrations: [brandIcons()],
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
