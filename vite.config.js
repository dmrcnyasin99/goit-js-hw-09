
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src/public',
  base: '/goit-js-hw-09/',
  build: {
    outDir: '../../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: 'src/public/index.html',
        gallery: 'src/public/01-gallery.html',
        form: 'src/public/02-form.html',
      },
    },
  },
});
