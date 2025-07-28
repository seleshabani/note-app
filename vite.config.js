/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

const dirname = typeof __dirname !== 'undefined'
  ? __dirname
  : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        replaceAttrValues: {
            '#000': 'currentColor',
            '#000000': 'currentColor',
            'black': 'currentColor',
            '#fff': 'currentColor',
            '#ffffff': 'currentColor',
            'white': 'currentColor',
          },
          icon: true, // Supprime width/height si nécessaire
          expandProps: 'start',
          ref: true,
          titleProp: true,
          svgoConfig: {
            plugins: [
              {
                name: 'removeAttrs',
                params: {
                  attrs: ['fill', 'stroke'], // 🔥 supprime tous les fill/stroke inline
                },
              },
            ],
          },
      },
    })
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        // Injecte les variables globales Sass dans tous les fichiers SCSS
        additionalData: `
          @use "@/styles/_variables.scss" as *;
        `
      }
    }
  },

  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook')
          })
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: 'playwright',
            instances: [{ browser: 'chromium' }]
          },
          setupFiles: ['.storybook/vitest.setup.js']
        }
      }
    ]
  }
});
