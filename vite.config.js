/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vite.dev/config/
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [vue()],
  // 组件库打包配置
  build: {
    lib: {
      entry: path.resolve(dirname, 'src/lib/index.js'),
      name: 'MyVue3UiLib',
      fileName: (format) => `my-vue3-ui-lib.${format}.js`,
      formats: ['es', 'umd']
    },
    rollupOptions: {
      // 不把 Vue 打进库里，由使用方提供
      external: ['vue'],
      output: {
        globals: {
          vue: 'Vue'
        }
      }
    }
  },
  test: {
    projects: [
      // 单元测试：Node 环境，不依赖 Playwright，npm run test 默认跑这个
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/lib/**/*.spec.js', 'src/lib/**/*.test.js'],
          environment: 'happy-dom'
        }
      },
      // Storybook 测试：浏览器环境，需先 npx playwright install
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
            provider: playwright({}),
            instances: [{ browser: 'chromium' }]
          },
          setupFiles: ['.storybook/vitest.setup.js']
        }
      }
    ]
  }
});