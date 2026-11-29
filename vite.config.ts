import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages는 /<repository>/ 하위에서 제공된다. 개발 서버는 root를 그대로 쓴다.
  base: command === 'build' || isPreview ? '/my-profile-site/' : '/',
  plugins: [react(), tailwindcss()],
}));
