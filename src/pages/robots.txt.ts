// robots.txt is built, not static, so its sitemap links always use the
// address in src/data/site.json. The rules live in src/data/robots.txt.
import rules from '../data/robots.txt?raw';
import { SITE } from '../consts';

export const GET = () =>
  new Response(rules.replaceAll('{{SITE_URL}}', SITE.url), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
