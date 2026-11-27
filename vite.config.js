import { defineConfig } from "vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const publicRoot = resolve(projectRoot, "src/public");

export default defineConfig({
  root: publicRoot,
  base: "/goit-js-hw-09/",
  build: {
    outDir: resolve(projectRoot, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(publicRoot, "index.html"),
        gallery: resolve(publicRoot, "01-gallery.html"),
        form: resolve(publicRoot, "02-form.html"),
      },
    },
  },
});
