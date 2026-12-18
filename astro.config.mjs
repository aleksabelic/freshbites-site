import { defineConfig } from 'astro/config';

// Keep the old WordPress URLs (/about/, /food/, /locations/, /join-us/, /contact/)
// so existing links and search results keep working.
export default defineConfig({
  site: 'https://freshbites.co',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
