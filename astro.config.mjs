import { defineConfig } from 'astro/config';

// The workflow supplies the repository name for project sites. User sites deploy at /.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.github.io',
  base: process.env.BASE_PATH || '/',
});
