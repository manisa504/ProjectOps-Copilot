import { defineConfig } from 'astro/config';
// For GitHub Pages under a repo path, build with: BASE=/repo-name/ npm run build
export default defineConfig({ base: process.env.BASE || '/', build: { assets: 'assets' } });
