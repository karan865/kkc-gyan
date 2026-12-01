// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { AstroPWAIntegration as AstroPWA } from '@vite-pwa/astro';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { BRAND_NAME, BRAND_SHORT, SITE_URL } from './src/site/lib/brand-config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  devToolbar: { enabled: false },
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        page.endsWith('/') &&
        (page.endsWith('.in/') ||
          page.includes('/exams/') ||
          page.includes('/exam/') ||
          (page.includes('/mock/') &&
            !page.includes('/mock/test/') &&
            !page.includes('/mock/result/') &&
            !page.includes('/mock/review/') &&
            !page.includes('/mock/instructions/'))),
    }),
    AstroPWA({
      registerType: 'autoUpdate',
      injectRegister: 'script',
      manifest: {
        name: BRAND_NAME,
        short_name: BRAND_SHORT,
        description:
          'Free mock tests, previous year questions and daily practice for SSC, JPSC and more.',
        theme_color: '#6d28d9',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      generateSW: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,woff}'],
        navigateFallback: null,
        ignoreURLParametersMatching: [/.*/],
        runtimeCaching: [
          {
            urlPattern: /\/data\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'question-bank-v1',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
        ],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
  },
});
