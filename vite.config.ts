/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:4567',
        changeOrigin: true,
      }
    }
  },
  build: {
    chunkSizeWarningLimit: 600,
  },
  test: {
    // node_modules を別名のディレクトリに置いたときも、パッケージに同梱されたテストを拾わないように、
    // リポジトリのテストだけを対象にする
    include: ['src/**/*.test.ts'],
  },
  plugins: [
    viteStaticCopy({
      targets: [
        {
          src: 'node_modules/three/examples/jsm/libs/draco/**/*',
          dest: 'libs/draco',
          // v3 以降は src のディレクトリ構成ごとコピーするので、先頭の node_modules/three/examples/jsm/libs/draco/ を取り除く
          rename: { stripBase: 6 },
        }
      ]
    })
  ],
})
