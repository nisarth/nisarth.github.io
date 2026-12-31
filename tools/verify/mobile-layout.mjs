// Opens every built page at phone width and reports sideways scrolling,
// console errors, failed local requests, and images with no size set.
// Serves dist/ itself, so no preview server is needed. Takes under a minute.
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, sep, extname } from 'node:path';
import { chromium } from 'playwright';

const dist = join(process.cwd(), 'dist');
const TYPES = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.json': 'application/json', '.woff2': 'font/woff2', '.webp': 'image/webp', '.avif': 'image/avif',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
};
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = join(dist, path === '/' ? 'index.html' : path);
  if (!file.startsWith(dist) || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const walk = (d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []
  );
// blog-post.html redirects at once, and the google file is a verification token.
const SKIP = /^(blog-post|google[0-9a-f]+)\.html$/;
const queue = walk(dist).map((f) => relative(dist, f).split(sep).join('/')).filter((p) => !SKIP.test(p));
const total = queue.length;
const problems = [];

const browser = await chromium.launch();
async function worker() {
  const page = await browser.newPage({ viewport: { width: 360, height: 780 } });
  let notes = [];
  page.on('console', (m) => m.type() === 'error' && notes.push('console: ' + m.text().slice(0, 120)));
  page.on('pageerror', (e) => notes.push('script error: ' + e.message.slice(0, 120)));
  page.on('response', (r) => r.status() >= 400 && notes.push(`${r.status()} ${new URL(r.url()).pathname}`));
  while (queue.length) {
    const path = queue.shift();
    notes = [];
    await page.goto(`${base}/${path}`, { waitUntil: 'load' });
    const found = await page.evaluate(() => {
      const out = [];
      const w = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth > w + 1) {
        const el = [...document.querySelectorAll('body *')].find((e) => e.getBoundingClientRect().right > w + 1);
        out.push(`sideways scroll (${document.documentElement.scrollWidth}px): ${el ? el.tagName + '.' + el.className : '?'}`);
      }
      const unsized = [...document.images].filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length;
      if (unsized) out.push(`${unsized} image(s) with no width and height`);
      return out;
    });
    const all = [...notes, ...found];
    if (all.length) problems.push(`  ${path}: ${all.join(' | ')}`);
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
server.close();

console.log(`pages checked at 360px: ${total}`);
problems.sort().forEach((p) => console.log(p));
console.log(problems.length ? `FAIL ${problems.length} page(s) with problems` : 'PASS no layout or console problems');
process.exit(problems.length ? 1 : 0);
