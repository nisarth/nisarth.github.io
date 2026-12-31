// Builds printable PDF copies of the three checklists into public/downloads/.
//
// The PDFs are made from the same data files the interactive pages use
// (src/data/seo-audit-checklist.ts and src/data/aeo-geo-checklists.ts), so the
// two can never drift apart. Run it by hand after a checklist changes:
//
//   npm run gen:pdfs
//
// Needs the Playwright Chromium browser (npx playwright install chromium).
// Node reads the .ts data files directly (built-in type stripping).
import { readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { SITE_URL } from './lib/site.mjs';
import { checklist } from '../src/data/seo-audit-checklist.ts';
import { aeoChecklist, geoChecklist } from '../src/data/aeo-geo-checklists.ts';

const root = process.cwd();
const out = join(root, 'public', 'downloads');
mkdirSync(out, { recursive: true });

const SITE = SITE_URL;
const font = readFileSync(join(root, 'public', 'fonts', 'space-grotesk.woff2')).toString('base64');

const LISTS = [
  {
    file: 'seo-audit-checklist.pdf',
    title: 'SEO audit checklist',
    page: '/seo-audit-checklist.html',
    intro:
      'A plain list of the checks that decide whether a site can be found, read, and trusted by search engines. Tick what the site already does. What is left is your to-do list.',
    groups: checklist,
  },
  {
    file: 'aeo-checklist.pdf',
    title: 'AEO checklist',
    page: '/aeo-checklist.html',
    intro:
      'The checks that make a page easy to show as a direct answer: a featured snippet, a People Also Ask answer, or a voice reply. Use it one page at a time.',
    groups: aeoChecklist,
  },
  {
    file: 'geo-checklist.pdf',
    title: 'GEO checklist',
    page: '/geo-checklist.html',
    intro:
      'The checks that help AI tools such as ChatGPT, Perplexity, and Google AI Overviews find, trust, and cite a business. Most apply to the whole site, not one page.',
    groups: geoChecklist,
  },
];

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function html(list) {
  const total = list.groups.reduce((n, g) => n + g.checks.length, 0);
  const groups = list.groups
    .map(
      (g) => `
    <section class="group">
      <h2>${esc(g.name)}${g.note ? ` <span class="note">${esc(g.note)}</span>` : ''}</h2>
      <p class="intro">${esc(g.intro)}</p>
      <ul>
        ${g.checks
          .map(
            (c) => `<li><span class="box"></span><div><strong>${esc(c.label)}</strong><span class="why">${esc(c.why)}</span></div></li>`
          )
          .join('\n        ')}
      </ul>
    </section>`
    )
    .join('\n');

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(list.title)}</title>
<style>
  @font-face { font-family: 'Space Grotesk'; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 300 700; }
  @page { size: A4; margin: 16mm 15mm 18mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; color: #17181a; font-size: 10.5pt; line-height: 1.45; }
  header { border-bottom: 2px solid #2f4bff; padding-bottom: 10px; margin-bottom: 14px; }
  .eyebrow { font-family: ui-monospace, Consolas, monospace; font-size: 8pt; letter-spacing: 0.12em; text-transform: uppercase; color: #2f4bff; margin: 0 0 4px; }
  h1 { font-family: 'Space Grotesk', sans-serif; font-size: 22pt; margin: 0 0 6px; letter-spacing: -0.01em; }
  .lead { margin: 0 0 6px; color: #3a3d42; }
  .meta { font-size: 9pt; color: #5d6168; margin: 0; }
  .group { margin: 0 0 14px; }
  h2 { font-family: 'Space Grotesk', sans-serif; font-size: 13pt; margin: 0 0 3px; break-after: avoid; }
  .note { font-family: -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 8.5pt; font-weight: 400; color: #5d6168; }
  .intro { margin: 0 0 6px; color: #5d6168; font-size: 9.5pt; }
  ul { list-style: none; margin: 0; padding: 0; }
  li { display: flex; gap: 9px; padding: 5px 0; border-bottom: 1px solid #e6e2d9; break-inside: avoid; }
  .box { flex: 0 0 auto; width: 11px; height: 11px; margin-top: 3px; border: 1.4px solid #17181a; border-radius: 2px; }
  .why { display: block; color: #5d6168; font-size: 9pt; }
  footer { margin-top: 16px; padding-top: 8px; border-top: 1px solid #d2cdc2; font-size: 8.5pt; color: #5d6168; }
  a { color: #2f4bff; text-decoration: none; }
</style></head><body>
<header>
  <p class="eyebrow">Free checklist by Nisarth Patel</p>
  <h1>${esc(list.title)}</h1>
  <p class="lead">${esc(list.intro)}</p>
  <p class="meta">${total} checks in ${list.groups.length} groups. Interactive version with a score: <a href="${SITE}${list.page}">${SITE.replace('https://', '')}${list.page}</a></p>
</header>
${groups}
<footer>Nisarth Patel, Digital Growth Specialist. Questions or help with any of these checks: <a href="${SITE}/contact.html">${SITE.replace('https://', '')}/contact.html</a></footer>
</body></html>`;
}

const browser = await chromium.launch();
const page = await browser.newPage();
for (const list of LISTS) {
  await page.setContent(html(list), { waitUntil: 'load' });
  await page.pdf({
    path: join(out, list.file),
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate:
      '<div style="width:100%;font-size:8px;color:#5d6168;text-align:center;font-family:Arial,sans-serif"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    margin: { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' },
  });
  console.log(`gen-checklist-pdfs: wrote public/downloads/${list.file}`);
}
await browser.close();
