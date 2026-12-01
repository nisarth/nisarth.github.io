---
title: 'Core Web Vitals and Page Speed: What They Measure and How to Fix Them'
description: 'A plain guide to Core Web Vitals and page speed: what LCP, INP, and CLS measure, field vs lab data, and the image, font, script, caching, and hosting fixes that work.'
heading: 'Core Web Vitals and Page Speed: What They Measure and How to Fix Them'
category: 'SEO'
categorySlug: 'seo'
published: 2026-04-10
modified: 2026-12-01
readingTime: '16 min read'
excerpt: 'What LCP, INP, and CLS measure, how to read field and lab data, and a fix list for images, fonts, scripts, caching, and hosting.'
emoji: '⚡'
displayDate: 'April 10, 2026'
related:
  - 'technical-seo-audit-checklist-2026'
  - 'static-site-performance'
  - 'on-page-seo-guide'
speakable:
  - '.article-intro'
toc:
  - id: 'understanding-the-three-metrics'
    text: 'What do the three Core Web Vitals measure?'
  - id: 'do-core-web-vitals-affect-rankings'
    text: 'Do Core Web Vitals affect rankings?'
  - id: 'field-data-vs-lab-data'
    text: 'Field data vs lab data: which one counts?'
  - id: 'pagespeed-insights-workflow'
    text: 'My speed audit routine'
  - id: 'diagnosing-and-fixing-lcp'
    text: 'How to fix LCP'
  - id: 'diagnosing-and-fixing-inp'
    text: 'How to fix INP'
  - id: 'diagnosing-and-fixing-cls'
    text: 'How to fix CLS'
  - id: 'how-to-fix-a-slow-site'
    text: 'How to fix a slow site: caching, delivery, and code'
  - id: 'wordpress-specific-optimizations'
    text: 'WordPress speed fixes'
  - id: 'chrome-ux-report-deep-dive'
    text: 'Using the Chrome UX Report'
  - id: 'real-client-examples'
    text: 'Real client examples and results'
  - id: 'common-mistakes-to-avoid'
    text: 'Common mistakes I see'
  - id: 'tools-for-core-web-vitals'
    text: 'Tools I use'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'Are Core Web Vitals a ranking factor in Google?'
    a: 'They are part of the page experience signals Google uses. Google says good Core Web Vitals help, but that relevance and helpful content matter more, and a page with great content can still rank well with average scores. So treat them as a real but modest signal. Fix them mainly because a fast, stable page keeps more visitors, and the ranking help is a bonus.'
  - q: 'What is the difference between field data and lab data?'
    a: 'Field data comes from real Chrome users visiting your site and is collected in the Chrome User Experience Report (CrUX). It is what the Search Console Core Web Vitals report and the top of PageSpeed Insights show, and it is what Google uses for page experience. Lab data comes from a single simulated test, such as Lighthouse. It is repeatable and full of detail, so it is the tool for finding causes. Use field data to find problems and confirm fixes, and lab data to debug them.'
  - q: 'How do I check my Core Web Vitals?'
    a: 'Start with the Core Web Vitals report in Google Search Console, which groups your URLs into good, needs improvement, and poor using field data. For one page, use PageSpeed Insights, which shows CrUX field data at the top and a Lighthouse lab test below. For deep debugging, use the Performance panel in Chrome DevTools.'
  - q: 'Why are my lab scores good but my field data poor?'
    a: 'A lab test runs once, on one simulated device and connection, with no user interaction. Real visitors use older phones, weaker networks, and sit far from your server. Third-party scripts such as chat widgets and ad tags also behave differently on real visits. INP in particular needs real clicks and taps, which a page-load lab test does not make. Trust the field data and use the lab only to find causes.'
  - q: 'How long until fixes show up in my field data?'
    a: 'CrUX reports a rolling 28-day window, so a fix takes up to about four weeks to show fully in Search Console and PageSpeed Insights. Any ranking change, if there is one, comes after that. In my experience the full cycle from fix to a visible change in search is usually six to ten weeks, so do not undo a fix because nothing moved in the first week.'
  - q: 'Should I use a CDN?'
    a: 'For almost any site, yes. A CDN serves your files from servers close to each visitor, which cuts the time spent waiting on the network. Free plans, such as the one from Cloudflare, are enough for most small sites. If your visitors are spread across the US, UK, and Australia, a CDN matters even more, because one server can only be close to one of them.'
---

<p class="article-intro">Core Web Vitals are three Google metrics that measure how a page feels to real visitors: Largest Contentful Paint (LCP) for how fast the main content appears, Interaction to Next Paint (INP) for how fast the page reacts to a click or tap, and Cumulative Layout Shift (CLS) for how much the layout jumps. A page passes when, for at least 75 percent of visits, LCP is 2.5 seconds or less, INP is 200 milliseconds or less, and CLS is 0.1 or less. You fix them by making the server, images, fonts, and scripts lighter and faster, and you confirm the fix with real-user data, not a lab score.</p>

<p>I have spent much of the past two and a half years fixing speed problems on client sites: WordPress blogs, online stores, single-page apps, and content sites. The same few causes show up again and again. This guide covers each metric, how to find the cause, and the fixes that have worked for my clients.</p>

<p>One warning first. This work is not about a perfect Lighthouse score. What matters is <strong>field data</strong> from real visitors. I have seen sites with a Lighthouse score of 95 fail Core Web Vitals in the field, and sites scoring 75 pass easily.</p>

<h2 id="understanding-the-three-metrics">What do the three Core Web Vitals measure?</h2>

<p>Google sorts each metric into "good," "needs improvement," or "poor." The score that counts is the <a href="https://web.dev/articles/vitals" rel="noopener">75th percentile of real page visits</a>, split by mobile and desktop. So if three in four visits are good, the page passes on that metric.</p>

<table>
<thead><tr><th>Metric</th><th>What it measures</th><th>Good</th><th>Needs improvement</th><th>Poor</th></tr></thead>
<tbody>
<tr><td>LCP</td><td>Loading: when the largest visible element has rendered</td><td>2.5 s or less</td><td>2.5 s to 4 s</td><td>Over 4 s</td></tr>
<tr><td>INP</td><td>Responsiveness: delay from an interaction to the next frame</td><td>200 ms or less</td><td>200 ms to 500 ms</td><td>Over 500 ms</td></tr>
<tr><td>CLS</td><td>Visual stability: how much visible content moves unexpectedly</td><td>0.1 or less</td><td>0.1 to 0.25</td><td>Over 0.25</td></tr>
</tbody>
</table>

<p><strong>Largest Contentful Paint (LCP)</strong> is the time from the start of the page load until the largest element in the viewport has rendered. That is usually a hero image, a large heading, or a CSS background image. It is the closest match to what people mean by "page speed".</p>

<p><strong>Interaction to Next Paint (INP)</strong> replaced First Input Delay (FID) as a Core Web Vital in March 2024. FID only measured the delay before the browser started handling the first interaction. INP looks at every click, tap, and key press during the whole visit, and reports one of the slowest. That makes it harder to pass, because it catches slow interactions long after the page has loaded.</p>

<p><strong>Cumulative Layout Shift (CLS)</strong> scores how much visible content moves without the user causing it. It is the jump that makes you tap the wrong button.</p>

<h2 id="do-core-web-vitals-affect-rankings">Do Core Web Vitals affect rankings?</h2>

<p>Yes, but less than many people think. Core Web Vitals are part of the page experience signals Google uses. Google's own <a href="https://developers.google.com/search/docs/appearance/core-web-vitals" rel="noopener">Core Web Vitals documentation</a> says good scores help, but that it ranks the most relevant, helpful content first, even when its page experience is not the best. A fast page with thin content will not beat a slow page that answers the question far better.</p>

<p>So I fix them mainly because a fast, stable page keeps more visitors and turns more of them into leads, with any ranking help as a bonus. Speed work belongs inside a wider <a href="/services/seo.html">SEO service</a> or a <a href="/blog/technical-seo-audit-checklist-2026.html">technical SEO audit</a>, not in place of one. If you want to see where speed sits among the other parts of SEO, the <a href="/guides/seo.html">SEO guide</a> lays it out.</p>

<h2 id="field-data-vs-lab-data">Field data vs lab data: which one counts?</h2>

<p>There are two ways to measure these metrics, and they often give different answers.</p>

<p><strong>Lab data</strong> comes from one test in a controlled setting. Lighthouse, the lower half of PageSpeed Insights, and the Chrome DevTools Performance panel all give lab data. The test uses one simulated device and connection at one moment. It is repeatable and detailed, which makes it the tool for debugging. A normal page-load lab test makes no clicks, so it cannot measure INP. Lighthouse shows Total Blocking Time (TBT) as a stand-in.</p>

<p><strong>Field data</strong> comes from real visitors on real devices and networks. Google collects it in the <strong>Chrome User Experience Report (CrUX)</strong>, from Chrome users who have opted in. The Search Console Core Web Vitals report and the top section of PageSpeed Insights both show CrUX data. This is the data Google uses for page experience.</p>

<p>The gap can be large. On one client homepage, Lighthouse showed an LCP of 1.8 seconds, well inside "good." The CrUX field LCP was 3.9 seconds, close to "poor." Most of their traffic came from mobile users in tier-two Indian cities on slower 4G. The simulated device and connection in the lab test did not match what those visitors had. We only found this by looking at the field data in Search Console.</p>

<p>My rule: use field data to find which pages and metrics fail, use lab data to find why, then use field data again to confirm the fix.</p>

<h2 id="pagespeed-insights-workflow">My speed audit routine</h2>

<p>Before changing anything, I record a baseline for the home page and the most important landing pages. Here is the routine I follow. Many of these checks are also in my <a href="/seo-audit-checklist.html">SEO audit checklist</a>.</p>

<p><strong>1. Check Search Console.</strong> The Core Web Vitals report shows which URL groups are good, need improvement, or are poor, on mobile and desktop.</p>

<p><strong>2. Run PageSpeed Insights on key pages.</strong> Read the field section at the top first. It shows CrUX data for that URL, or for the whole origin if the URL has too little traffic. Note which metrics are green, amber, or red.</p>

<p><strong>3. Compare with the lab section.</strong> If lab and field agree, the Lighthouse diagnostics will point straight at the fix. If field is poor but lab is good, the problem is in real-world conditions: slow devices, distant servers, or third-party scripts. Then I dig into CrUX or real-user monitoring data.</p>

<p><strong>4. Read the diagnostics.</strong> For LCP, I look at the LCP element, "Eliminate render-blocking resources," and "Properly size images." For INP, I look at "Minimize main-thread work" and "Reduce JavaScript execution time," since the lab shows TBT, not INP. For CLS, I look at "Avoid large layout shifts," which names the elements that move.</p>

<p><strong>5. Check the JavaScript treemap.</strong> It shows how much code each script adds. I often find that forty to sixty percent of the JavaScript on a page is unused on that page.</p>

<p><strong>6. Run WebPageTest.</strong> I test from a location near the client's main audience on a throttled mobile connection. The waterfall shows what loads, in what order, and how long each file takes.</p>

<p><strong>7. Re-test after fixes, then wait.</strong> Lab results improve the same day. Field data takes up to 28 days to fully update, because CrUX uses a rolling 28-day window. I keep a spreadsheet of lab and field numbers for each page I work on, so I can see how the two relate on that site.</p>

<h2 id="diagnosing-and-fixing-lcp">How to fix LCP</h2>

<p>LCP is the failure I see most. It often has several causes at once, and you need to fix all of them.</p>

<p><strong>First, find the LCP element.</strong> In Chrome DevTools, record a page load in the Performance panel and click the LCP marker. It shows which element counted.</p>

<p><strong>Speed up the server (TTFB).</strong> Time to First Byte is the wait before the first byte of HTML arrives. If the server takes two seconds, LCP cannot be under 2.5 seconds. web.dev suggests <a href="https://web.dev/articles/ttfb" rel="noopener">0.8 seconds or less</a> as a rough guide for a good TTFB. I check it in WebPageTest or the Network tab. The usual fixes:</p>

<ul>
<li><strong>Better hosting.</strong> Cheap shared hosting puts your site on a crowded server. I have measured TTFB above 1.5 seconds on some shared plans. Moving to good managed hosting or a VPS often cuts TTFB by sixty to eighty percent with no code changes, for roughly ten to thirty dollars more a month.</li>
<li><strong>Server caching.</strong> Serve a ready-made HTML page instead of building it for each visitor. On custom apps, Redis or Memcached can cache database results. On one e-commerce site, every page load ran uncached database queries and TTFB was 1.8 seconds. Adding Redis caching brought it to 280 milliseconds, and every other metric improved with it.</li>
<li><strong>Database clean-up.</strong> Slow queries are a common cause on dynamic sites. Add indexes, clear old revisions, and remove plugins that run too many queries. For one client, cleaning the database and removing three badly written plugins cut TTFB from 1.2 seconds to 180 milliseconds.</li>
<li><strong>A CDN.</strong> A content delivery network keeps copies of your files on servers around the world, so a visitor in Sydney does not wait on a server in London. Cloudflare has a free plan.</li>
</ul>

<p><strong>Optimize images.</strong> If the LCP element is an image, this is usually the biggest win. My checklist:</p>

<ul>
<li><strong>Use modern formats.</strong> Google reports that lossy WebP files are <a href="https://developers.google.com/speed/webp" rel="noopener">25 to 34 percent smaller than JPEG</a> at the same measured quality. AVIF is often smaller still. I use the <code>&lt;picture&gt;</code> element with AVIF first, WebP next, and JPEG or PNG as the last fallback. In my work, a 450 KB JPEG hero often comes down to about 150 KB as WebP with no visible loss.</li>
<li><strong>Serve the right size.</strong> A 2,000-pixel image on a 375-pixel phone screen wastes data. Use <code>srcset</code> so the browser picks a size. I usually make widths of 400, 800, 1,200, and 1,600 pixels.</li>
<li><strong>Compress sensibly.</strong> For JPEG, quality 80 to 85 is usually a good balance; below 70, artifacts start to show. For WebP, 75 to 80 is similar. I set this up in the build so every image is optimized before it goes live.</li>
<li><strong>Prioritize the LCP image.</strong> Add <code>fetchpriority="high"</code> and never put <code>loading="lazy"</code> on it. Lazy loading the hero delays the very element LCP measures.</li>
<li><strong>Lazy load the rest.</strong> Add <code>loading="lazy"</code> to images below the fold.</li>
</ul>

<p>For a client running a WordPress blog, these image fixes alone dropped LCP from 4.3 seconds to 2.1 seconds across the site.</p>

<p><strong>Remove render-blocking CSS and JavaScript.</strong> The browser will not draw the page until it has downloaded and processed blocking CSS and synchronous scripts. Inline the small amount of CSS needed for the first screen in the <code>&lt;head&gt;</code>, and load the rest of the stylesheet without blocking. On one recent project, inlining critical CSS dropped LCP from 3.1 seconds to 1.7 seconds, because the browser no longer waited for a 180 KB stylesheet before showing anything. For scripts, use <code>defer</code> for code that needs the parsed page and <code>async</code> for independent code such as analytics. A script with neither blocks rendering.</p>

<p><strong>Preload late-discovered resources.</strong> If the LCP image is set in CSS, the browser only finds it after downloading and reading the CSS. A <code>&lt;link rel="preload"&gt;</code> in the <code>&lt;head&gt;</code> starts that download at once. Better still, use an HTML <code>&lt;img&gt;</code> for the hero so the browser finds it in the HTML. Use <code>&lt;link rel="preconnect"&gt;</code> for third-party domains you need early.</p>

<p><strong>Load fonts well.</strong> Self-host your fonts where you can, use WOFF2, preload the one or two files the first screen needs with <code>&lt;link rel="preload" as="font" type="font/woff2" crossorigin&gt;</code>, and limit families and weights.</p>

<p>This site follows the same rules: a static build, self-hosted fonts, and very little JavaScript. On mobile it measures an LCP of 1.7 seconds and a Lighthouse performance score of 97. The <a href="/work/this-website.html">case study on this website</a> has the details. If you want a site built this way from the start, that is what my <a href="/services/web-development.html">web development service</a> does.</p>

<h2 id="diagnosing-and-fixing-inp">How to fix INP</h2>

<p>INP gives most teams the hardest time, because it is mostly about JavaScript blocking the browser's main thread.</p>

<p><strong>What INP is made of.</strong> Each interaction has three parts: <strong>input delay</strong> (waiting for other tasks to finish before the handler can run), <strong>processing time</strong> (running the event handler), and <strong>presentation delay</strong> (working out layout and painting the next frame).</p>

<p><strong>Find the slow interactions.</strong> The Web Vitals Chrome extension can log every interaction and its timing to the console while you click around. For more detail, record a DevTools Performance trace while you interact and look for long tasks that overlap your clicks.</p>

<p><strong>Break up long tasks.</strong> This is the most effective fix. While a long task runs, the browser cannot respond. If a click starts a function that takes 300 milliseconds, the user waits 300 milliseconds. Split the work into chunks and yield to the main thread between them. <code>scheduler.yield()</code> is the cleanest way, but it is <a href="https://developer.mozilla.org/docs/Web/API/scheduler/yield" rel="noopener">not in every browser yet</a> (Safari lacks it), so check for it and fall back to <code>setTimeout(callback, 0)</code>.</p>

<p><strong>Load less JavaScript up front.</strong> I sort every script into critical (needed for the first screen), important (can load after the first render, with <code>defer</code>), and non-essential (analytics, tracking, social widgets), which load after the page is usable or on first interaction. On one client's product listing page, moving the filter code from synchronous to deferred loading cut INP from 380 to 140 milliseconds, because it no longer blocked clicks during page load.</p>

<p><strong>Split and trim bundles.</strong> Code splitting loads only the code a route needs, using dynamic <code>import()</code>. For one React app I worked on, it cut the first JavaScript download from 380 KB to 95 KB. Tree shaking and minification, standard in modern build tools, remove the rest of the waste.</p>

<p><strong>Delay third-party scripts.</strong> I load non-essential ones on first interaction (click or scroll) or after a few seconds, so the page itself comes first.</p>

<p><strong>Move heavy work off the main thread.</strong> A Web Worker runs JavaScript in a background thread, so sorting, filtering, or crunching data does not block clicks. An analytics dashboard I worked on had INP over 600 milliseconds because of client-side data aggregation. Moving that work to a Web Worker brought INP down to 90 milliseconds.</p>

<p><strong>Make event handlers cheaper.</strong> Watch for handlers that force extra layout work, run heavy logic on every keystroke when they could debounce, or trigger large re-renders. In React apps, the Profiler in React DevTools shows which components re-render too often.</p>

<h2 id="diagnosing-and-fixing-cls">How to fix CLS</h2>

<p>CLS is often the easiest of the three to fix, because the causes are well known.</p>

<p><strong>Find the shifts.</strong> In Chrome DevTools, open the Rendering panel and turn on "Layout Shift Regions." Reload, and areas that move are highlighted. The Performance panel also marks layout shifts and shows which elements moved.</p>

<p><strong>Give images and media dimensions.</strong> This is the most common cause I find. Without <code>width</code> and <code>height</code> on an <code>&lt;img&gt;</code>, <code>&lt;video&gt;</code>, or <code>&lt;iframe&gt;</code>, the browser reserves no space, then pushes content down when the file arrives. Add both attributes and use <code>height: auto</code> or <code>aspect-ratio</code> in CSS so the element stays responsive. I crawl the site in Screaming Frog and filter for images without dimensions. On a typical site, this one fix clears fifty to seventy percent of CLS issues.</p>

<p><strong>Reserve space for injected content.</strong> Cookie banners, newsletter pop-ups, notice bars, and late ad slots all push content around. Reserve space with a <code>min-height</code> on the container, or overlay the element instead of inserting it above content. For ads, always set fixed dimensions on the ad container. On a media client's site, adding fixed dimensions to ad containers took CLS from 0.35 to 0.04.</p>

<p><strong>Stop font swaps from shifting text.</strong> When a web font replaces the fallback font, the text often changes size and moves. Use <code>font-display: swap</code> so text shows at once, preload the key font files, and tune the fallback with <code>size-adjust</code>, <code>ascent-override</code>, and <code>descent-override</code> so it matches the web font closely. The last step works best but takes some trial and error. Tools such as Fontaine can work out the values for you.</p>

<p><strong>Avoid late layout changes.</strong> Load all layout CSS before the first render, and keep scripts from inserting elements or swapping classes on content already on screen.</p>

<h2 id="how-to-fix-a-slow-site">How to fix a slow site: caching, delivery, and code</h2>

<p>These fixes are not tied to one metric. They make every page lighter and every repeat visit faster.</p>

<p><strong>Set browser caching headers.</strong> Files with a version hash in the name (images, CSS, JavaScript) can be cached for a year with <code>Cache-Control: public, max-age=31536000, immutable</code>. HTML should use a short time or <code>no-cache</code>, which stores the page but checks with the server each time.</p>

<p><strong>Compress text files.</strong> Turn on Brotli, or at least gzip, for HTML, CSS, and JavaScript. Brotli usually makes smaller files than gzip, and most CDNs, including Cloudflare, support it. The <code>Content-Encoding</code> header should say <code>br</code> or <code>gzip</code>.</p>

<p><strong>Use HTTP/2 or HTTP/3.</strong> Both send many files over one connection, and most good hosts and CDNs support them.</p>

<p><strong>Remove unused code.</strong> The DevTools Coverage tab shows how much of each file a page uses. I often find sites where sixty to seventy percent of the loaded CSS is unused on any given page, usually because a whole framework such as Bootstrap is loaded for a few classes. PurgeCSS can strip unused CSS, and tree shaking does the same for JavaScript.</p>

<h2 id="wordpress-specific-optimizations">WordPress speed fixes</h2>

<p>Many of my clients run WordPress, so here are the fixes I apply most often there.</p>

<ul>
<li><strong>Use a light theme.</strong> Multipurpose themes with page builders load a lot of code you never use. GeneratePress, Astra, and Kadence are lean starting points. As a rough rule, the theme should add no more than about 50 KB of CSS and JavaScript together. If the theme stylesheet alone is over 300 KB, consider switching.</li>
<li><strong>Audit plugins.</strong> Every plugin adds weight. I have audited sites with thirty or more active plugins where removing half of them (unused, duplicate, or replaceable) cut load time by two seconds. A contact form does not need 200 KB of JavaScript.</li>
<li><strong>Turn off what you do not use.</strong> WordPress loads emoji scripts, block library CSS, jQuery Migrate, oEmbed scripts, and other extras by default.</li>
<li><strong>Use a good caching plugin.</strong> WP Super Cache and W3 Total Cache are free. WP Rocket is paid and needs little setup, which is why I suggest it to clients who want a simple option.</li>
</ul>

<h2 id="chrome-ux-report-deep-dive">Using the Chrome UX Report</h2>

<p>CrUX is the dataset behind the field data in PageSpeed Insights and Search Console. You can also query it directly.</p>

<p><strong>The CrUX Dashboard</strong> is a free Looker Studio report that shows Core Web Vitals trends for your origin over time, split by device and connection type. It shows when a metric got worse, which often lines up with a release. I set one up for every client at the start of a Core Web Vitals project, because it gives me the baseline.</p>

<p><strong>The CrUX API</strong> gives programmatic access,. I use it for scripts that warn me when a client's numbers slip. It returns the same 75th percentile values as PageSpeed Insights, plus the share of good, needs improvement, and poor visits. That share matters: a 75th percentile LCP of 2.4 seconds passes, but if one visit in ten takes over 6 seconds, those visitors still have a bad time.</p>

<p>CrUX needs a minimum amount of traffic. Many small business pages, and some whole small sites, have no CrUX data at all. In that case, rely on lab data, and add the <code>web-vitals</code> JavaScript library to collect your own field data.</p>

<h2 id="real-client-examples">Real client examples and results</h2>

<p><strong>E-commerce product pages.</strong> A mid-size store selling industrial equipment failed LCP and INP on its product pages. LCP was 4.8 seconds because product images were unoptimized PNGs averaging 2.5 MB each, with no dimensions and no lazy loading below the fold. INP was 420 milliseconds because the product configurator ran heavy calculations on the main thread every time a user changed an option. We converted the images to WebP with <code>srcset</code>, added <code>fetchpriority="high"</code> to the main product image, lazy loaded the gallery, and moved the configurator maths to a Web Worker. LCP dropped to 1.9 seconds and INP to 120 milliseconds. Over the next three months, organic traffic to product pages rose by twenty-two percent. Not all of that came from speed, since we also made <a href="/blog/on-page-seo-guide.html">on-page SEO improvements</a>, but the speed work was a significant part.</p>

<p><strong>News and content site.</strong> A media client with hundreds of articles had a CLS of 0.42 because ad slots loaded without reserved space. LCP was 3.6 seconds because each article's hero image was a CSS background, found late. We gave every ad slot a fixed-height container, turned hero backgrounds into <code>&lt;img&gt;</code> tags with <code>fetchpriority="high"</code> and preload hints, inlined critical CSS, and deferred non-essential scripts. CLS fell from 0.42 to 0.06, LCP from 3.6 to 2.0 seconds, and the share of pages passing Core Web Vitals in Search Console went from thirty-one percent to ninety-four percent within two months.</p>

<p><strong>SaaS landing pages.</strong> A SaaS client had excellent lab scores but poor field INP. Their live chat widget loaded a 450 KB JavaScript bundle synchronously, creating a long task that blocked clicks in the first few seconds. Users who tapped the call-to-action button then waited over 500 milliseconds. We loaded the chat script after three seconds or on first interaction, whichever came first. Field INP improved from 340 to 90 milliseconds, and no user reported any problem with the chat. Their form completion rate rose by eleven percent, which the client valued more than any SEO gain.</p>

<p><strong>Local business site.</strong> For a local business in Ahmedabad, we brought page load time from 5.2 seconds down to 1.8 seconds. Contact form submissions rose by thirty-five percent. Nothing else changed: same content, same design, same traffic sources.</p>

<p>I have also seen pages move from position eight to position three after fixing Core Web Vitals issues, with no other changes. Do not expect that as a rule: speed alone will not lift a page that is weak on relevance. For most of my clients, the conversion gain from speed work pays for the engagement within the first month.</p>

<h2 id="common-mistakes-to-avoid">Common mistakes I see</h2>

<p><strong>Chasing the Lighthouse score.</strong> I have worked with teams that spent weeks taking Lighthouse from 80 to 98, only to find their field data had not moved. The real problems were third-party scripts and slow devices that the lab test did not reflect.</p>

<p><strong>Lazy loading the LCP image.</strong> Teams often add <code>loading="lazy"</code> to every image, hero included. The LCP image should load eagerly, ideally with <code>fetchpriority="high"</code>.</p>

<p><strong>Ignoring third-party scripts.</strong> On some sites I have audited, third-party scripts were sixty percent of total JavaScript execution time. Remove any that do not earn their place, and load the rest later.</p>

<p><strong>Not testing on real devices.</strong> I keep mid-range and budget Android phones for testing, because many of my clients' visitors use them. A page that feels quick on a developer laptop can feel slow on a three-year-old phone with 3 GB of RAM. For sites with many visitors in India, budget-phone testing is essential.</p>

<p><strong>Treating speed as a one-time job.</strong> New content, plugin updates, theme changes, and new tracking tags all cause regressions. I add Lighthouse CI to client deploy pipelines with performance budgets, so a change that would push LCP past 2.5 seconds gets flagged before it goes live. On simpler sites, a weekly PageSpeed Insights check logged in a spreadsheet is a fine start.</p>

<h2 id="tools-for-core-web-vitals">Tools I use</h2>

<ul>
<li><strong>Field data:</strong> the Search Console Core Web Vitals report, PageSpeed Insights, the CrUX Dashboard, and the <code>web-vitals</code> library, which can tell you which element shifted or which interaction was slow.</li>
<li><strong>Debugging:</strong> Chrome DevTools (Performance, Network, Coverage, and Rendering panels) and WebPageTest.</li>
<li><strong>Ongoing checks:</strong> Lighthouse CI in the deploy pipeline, Calibre or SpeedCurve for alerts, and Screaming Frog's PageSpeed integration to test every page in one crawl.</li>
<li><strong>Images:</strong> Squoosh, ShortPixel or Imagify on WordPress, and Sharp in a Node.js build, set up so the build outputs WebP and AVIF versions of any upload.</li>
</ul>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> Core Web Vitals work is not about a perfect lab score. It is about real visitors on real devices getting a fast, responsive, stable page. Use field data to find problems, lab data to find causes, fix the server, images, fonts, and scripts, then confirm with field data over the next 28 days. If you want a second opinion, I offer a <a href="../contact.html#audit">free website audit</a> that includes a Core Web Vitals review.
</div>
</div>
