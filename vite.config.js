import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/~maisali/Web-kehitys-Syksy-2026/Viikko_5/wsk-react-app-week5/',
});
