// Fails if the built site points at any address other than the configured one
// (src/data/site.json). Run after a build, above all after a domain change.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { SITE_URL } from '../lib/site.mjs';

const dist = join(process.cwd(), 'dist');
// Every address this site has had. Add the old one here when it changes.
const KNOWN = ['https://nisarth.github.io'];
const stale = KNOWN.filter((u) => u !== SITE_URL);

const walk = (d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const rel = (f) => '/' + relative(dist, f).split(sep).join('/');
const problems = [];
let canonicals = 0;

for (const f of walk(dist)) {
  if (!/\.(html|xml|txt|json|js)$/.test(f)) continue;
  const text = readFileSync(f, 'utf8');
  for (const u of stale) {
    const n = text.split(u).length - 1;
    if (n) problems.push(`${rel(f)}: ${n} link(s) to the old address ${u}`);
  }
  if (!f.endsWith('.html')) continue;
  const canonical = (text.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (!canonical || canonical.startsWith('/')) continue;
  canonicals++;
  const want = SITE_URL + (rel(f) === '/index.html' ? '/' : rel(f));
  if (canonical !== want) problems.push(`${rel(f)}: canonical is ${canonical}, expected ${want}`);
  const og = (text.match(/<meta property="og:url" content="([^"]+)"/) || [])[1];
  if (og && og !== want) problems.push(`${rel(f)}: og:url is ${og}`);
}
for (const line of readFileSync(join(dist, 'sitemap.txt'), 'utf8').trim().split('\n')) {
  const path = line.startsWith(SITE_URL + '/') ? line.slice(SITE_URL.length) : null;
  if (path === null) problems.push(`sitemap.txt: ${line} is not on ${SITE_URL}`);
  else if (!existsSync(join(dist, path === '/' ? 'index.html' : path))) problems.push(`sitemap.txt: ${line} does not exist`);
}
if (!readFileSync(join(dist, 'robots.txt'), 'utf8').includes(`Sitemap: ${SITE_URL}/sitemap.xml`))
  problems.push('robots.txt: sitemap line is wrong');

console.log(`address: ${SITE_URL}, canonicals checked: ${canonicals}`);
problems.forEach((p) => console.log('  ' + p));
console.log(problems.length ? `FAIL ${problems.length} problem(s)` : 'PASS every address matches');
process.exit(problems.length ? 1 : 0);
