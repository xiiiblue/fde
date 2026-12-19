import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  base: '/fde',
  trailingSlash: 'always',
  build: { format: 'directory' },
  server: { port: 4332 },
});
