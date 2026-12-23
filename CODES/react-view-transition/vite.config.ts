import type { UserConfig, ConfigEnv } from 'vite';
import { defineConfig } from 'vite'
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://cn.vitejs.dev/config/
export default defineConfig((_config: ConfigEnv): UserConfig => {

  // -- 获取当前工作目录路径
  const root = process.cwd();
  const pathResolve = (path: string) => resolve(root, '.', path);

  return {
    resolve: {
      alias: {
        "@": pathResolve('src'),
      },
    },
    plugins: [react(), tailwindcss(),],
  };
});