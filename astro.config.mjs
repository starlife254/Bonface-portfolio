import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import decapCmsOauth from 'astro-decap-cms-oauth';

export default defineConfig({
  site: 'https://bonface-portfolio.vercel.app',
  integrations: [sitemap(), decapCmsOauth()],
});