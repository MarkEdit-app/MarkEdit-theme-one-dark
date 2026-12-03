import { defineConfig } from 'vite';
import { defaultViteConfig } from 'markedit-vite';

const config = defaultViteConfig({ copyDistFile: false });

export default defineConfig({
  ...config,
  build: {
    ...config.build,
    emptyOutDir: false, // Keep the hand-authored CSS release when rebuilding legacy JavaScript
  },
});
