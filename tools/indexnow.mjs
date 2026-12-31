// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver) which URLs exist
// or changed. Bing feeds ChatGPT search, so this also helps AI answers find
// new pages sooner.
//
// Run it by hand after a deploy has gone live, never before: the engines fetch
// the key file from the live site to check ownership.
//
//   npm run indexnow            dry run, prints what would be sent
//   npm run indexnow -- --send  sends every URL in public/sitemap.txt
//   npm run indexnow -- --send /blog/what-is-geo.html /services/seo.html
//
// The key file (public/<32 hex chars>.txt) is public by design. It proves the
// site owner sent the request. It is not a secret or a password.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_HOST, SITE_URL } from './lib/site.mjs';

const HOST = SITE_HOST;
const BASE = SITE_URL;
const root = process.cwd();
const pub = join(root, 'public');

const keyFile = readdirSync(pub).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error('indexnow: no key file found in public/.');
  process.exit(1);
}
const key = readFileSync(join(pub, keyFile), 'utf8').trim();

const args = process.argv.slice(2);
const send = args.includes('--send');
const paths = args.filter((a) => a.startsWith('/'));

let urls;
if (paths.length) {
  urls = paths.map((p) => BASE + p);
} else {
  const list = join(pub, 'sitemap.txt');
  if (!existsSync(list)) {
    console.error('indexnow: public/sitemap.txt not found. Run npm run build first.');
    process.exit(1);
  }
  urls = readFileSync(list, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
}

const body = {
  host: HOST,
  key,
  keyLocation: `${BASE}/${keyFile}`,
  urlList: urls,
};

if (!send) {
  console.log(`indexnow: dry run. ${urls.length} URLs would be sent with key ${keyFile}.`);
  console.log(urls.slice(0, 10).join('\n') + (urls.length > 10 ? '\n...' : ''));
  console.log('Add --send to submit.');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
// 200 and 202 both mean accepted. 403 usually means the key file is not live yet.
console.log(`indexnow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (res.status !== 200 && res.status !== 202) process.exit(1);
