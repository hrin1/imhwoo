import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { wgslVitePlugin } from "@vgpu/wgsl/loader-vite";

export default defineConfig({
  base: '/imhwoo/',
  plugins: [react(), wgslVitePlugin()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});