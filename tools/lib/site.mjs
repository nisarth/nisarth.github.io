// The one place that knows the site's address. Change it in
// src/data/site.json. The build config, sitemaps, llms.txt, robots.txt,
// IndexNow, PDFs, and tests all read it from here.
//
// SITE_URL=https://example.com npm run build   tests another address without
// editing anything. Run a normal build afterwards, because the build also
// refreshes the committed sitemap and llms.txt copies in public/.
import { readFileSync } from 'node:fs';

const file = new URL('../../src/data/site.json', import.meta.url);
const raw = process.env.SITE_URL || JSON.parse(readFileSync(file, 'utf8')).url;
const parsed = new URL(raw);
if (parsed.protocol !== 'https:' || parsed.pathname !== '/') {
  throw new Error(`Site address must be https with no path. Got: ${raw}`);
}

/** No trailing slash, for example https://nisarth.github.io */
export const SITE_URL = parsed.origin;
/** Host only, for example nisarth.github.io */
export const SITE_HOST = parsed.host;
