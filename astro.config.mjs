// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { AstroPWAIntegration as AstroPWA } from '@vite-pwa/astro';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  site: 'https://YOUR-DOMAIN.in',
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
        name: 'SSC CGL Practice',
        short_name: 'SSC Practice',
        description:
          'Practice 4,500+ bilingual SSC CGL & JPSC questions with full-length timed mock tests and spaced revision.',
        theme_color: '#0f172a',
        background_color: '#0f172a',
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
        'react-native': 'react-native-web',
        '@react-native-async-storage/async-storage': path.resolve(
          __dirname,
          'src/shims/async-storage.ts'
        ),
        'react-native-safe-area-context': path.resolve(__dirname, 'src/shims/safe-area.tsx'),
      },
      extensions: ['.web.tsx', '.web.ts', '.tsx', '.ts', '.web.js', '.js', '.jsx', '.json'],
    },
    define: {
      __DEV__: JSON.stringify(process.env.NODE_ENV !== 'production'),
      global: 'globalThis',
    },
    optimizeDeps: {
      include: ['react-native-web'],
    },
    ssr: {
      noExternal: ['react-native-web'],
    },
  },
});
