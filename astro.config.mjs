import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import decapCmsOauth from 'astro-decap-cms-oauth';
import vercel from '@astrojs/vercel';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
process.env.OAUTH_GITHUB_CLIENT_ID ??= env.OAUTH_GITHUB_CLIENT_ID;
process.env.OAUTH_GITHUB_CLIENT_SECRET ??= env.OAUTH_GITHUB_CLIENT_SECRET;

export default defineConfig({
  site: 'https://bonface-portfolio.vercel.app',
  output: 'server',
  adapter: vercel(),
  integrations: [sitemap(), decapCmsOauth()],
});