import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  plugins:[react(),tailwindcss()],
  base:'/township/viewer/',
  publicDir:false,
  css:{postcss:{plugins:[]}},
  build:{outDir:'../public/township/viewer',emptyOutDir:true,target:'es2020',chunkSizeWarningLimit:1800}
});
