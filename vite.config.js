import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { chunkSizeWarningLimit: 2000 } }); // relative paths, so that it works in a folder of GitHub Pages
