import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';
import { AstroPWAIntegration } from '@vite-pwa/astro';

export default defineConfig({
  integrations: [
    preact(),
    AstroPWAIntegration({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Oremos · OFS',
        short_name: 'Oremos',
        description: 'Oremos con el Hermano Francisco y la Hermana Clara',
        theme_color: '#6e3b1f',
        background_color: '#f8f3e8',
        display: 'standalone',
        lang: 'es',
        icons: [
          {
            src: '/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,css,js,svg,png,woff2}'],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
