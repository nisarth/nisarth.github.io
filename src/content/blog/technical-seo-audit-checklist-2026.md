---
title: 'Technical SEO Audit: Why Each Check Matters and How to Run It'
description: 'How to run a technical SEO audit: crawling and indexing, site structure, Core Web Vitals, mobile, HTTPS, structured data, hreflang, JavaScript, and AI crawlers, with the free tools to use.'
heading: 'Technical SEO Audit: Why Each Check Matters and How to Run It'
category: 'SEO'
categorySlug: 'seo'
published: 2026-04-10
modified: 2026-12-01
readingTime: '8 min read'
excerpt: 'The reasoning behind each check in a technical SEO audit, and how to run it with Search Console, a crawler, and the Core Web Vitals report.'
emoji: '✅'
displayDate: 'April 10, 2026'
related:
  - 'on-page-seo-guide'
  - 'core-web-vitals-guide'
  - 'schema-markup-guide'
speakable:
  - '.article-intro'
toc:
  - id: 'crawlability-and-indexation'
    text: 'Can Google crawl and index your pages?'
  - id: 'site-architecture-and-url-structure'
    text: 'Site structure, URLs, and internal links'
  - id: 'core-web-vitals-and-page-speed'
    text: 'Core Web Vitals and page speed'
  - id: 'mobile-optimization'
    text: 'Mobile checks'
  - id: 'https-and-security'
    text: 'HTTPS and security'
  - id: 'structured-data-and-schema-markup'
    text: 'Structured data'
  - id: 'international-and-hreflang-setup'
    text: 'Hreflang for international sites'
  - id: 'javascript-rendering-and-seo'
    text: 'JavaScript rendering'
  - id: 'ai-and-geo-readiness-check'
    text: 'AI crawlers and AI search'
  - id: 'tools-i-use-for-technical-seo-audits'
    text: 'Tools I use'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'How often should I run a technical SEO audit?'
    a: 'I suggest a full audit every quarter and a lighter crawl each month. Always run one after a redesign, a CMS move, or a big batch of new pages. In between, watch the Page indexing and Core Web Vitals reports in Google Search Console for sudden changes.'
  - q: 'What is the difference between a technical SEO audit and an on-page SEO audit?'
    a: 'A technical audit checks the site itself: crawling, indexing, speed, security, structured data, and server setup. An on-page audit checks each page: titles, meta descriptions, headings, content, and internal links. You need both, but technical problems can stop even a well-written page from ranking.'
  - q: 'Do I need expensive tools to run a technical SEO audit?'
    a: 'No. Google Search Console, PageSpeed Insights, Lighthouse, and the Rich Results Test are free. Screaming Frog has a free version that crawls up to 500 URLs. Paid tools such as Ahrefs, Semrush, or Sitebulb help on larger sites, but a small business site can be audited well with free tools.'
  - q: 'How long does a technical SEO audit take?'
    a: 'For a small site with under 500 pages, a careful audit takes me about 4 to 8 hours. Sites with 500 to 5,000 pages take one to two working days. Very large sites can take a week or more. The crawl is fast. The analysis and the write-up take most of the time.'
  - q: 'What should I fix first after a technical SEO audit?'
    a: 'Fix anything that blocks crawling or indexing first: bad robots.txt rules, noindex tags on important pages, or wrong canonicals. Then fix Core Web Vitals failures, then structured data errors, security issues, and mobile problems.'
---

<p class="article-intro">A <strong>technical SEO audit</strong> checks whether search engines can crawl, render, index, and trust your site. You run it with Google Search Console (the Page indexing and Sitemaps reports, URL Inspection, and the Core Web Vitals report), a crawler such as Screaming Frog, and a few free Google tools. This post explains why each check matters and how to run it. To tick off the checks as you go, use the interactive <a href="/seo-audit-checklist.html"><strong>SEO audit checklist</strong></a>.</p>

<p>Good content and links cannot help a page that Google cannot crawl or index. I run these audits for clients from local businesses in Ahmedabad to SaaS companies selling worldwide. The checks below are the ones I actually use, in the order I use them. A technical audit is one part of my <a href="/services/seo.html">SEO service</a>, and the <a href="/guides/seo.html">SEO guide</a> shows where it fits among the other parts of SEO.</p>

<h2 id="crawlability-and-indexation">Can Google crawl and index your pages?</h2>

<p>Start here. If Google cannot reach or index a page, nothing else on this list matters for that page.</p>

<p><strong>Page indexing report.</strong> In Search Console, open Indexing, then Pages. It lists every URL Google knows about and the reason each one is not indexed: "Excluded by noindex tag", "Blocked by robots.txt", "Duplicate without user-selected canonical", "Crawled, currently not indexed", and so on. Read each reason and decide whether it is intended. Use the URL Inspection tool on single pages to see the live version Google gets.</p>

<p><strong>Robots.txt.</strong> Read the file line by line. I have seen whole folders blocked because a staging rule was never removed. Make sure you are not blocking the CSS and JavaScript Google needs to render the page. On WordPress, blocking <code>/wp-admin/</code> is fine, but I sometimes find <code>/wp-includes/</code> blocked too, which holds files needed for rendering.</p>

<p><strong>XML sitemap.</strong> Your sitemap should list only canonical URLs that return a 200 status. I often find redirected, noindexed, or duplicate parameter URLs in sitemaps. In Search Console, the Sitemaps report shows whether Google could read the file and how many URLs it found. Then compare the sitemap with a full crawl: pages in the sitemap but not linked from anywhere (orphan pages), and linked pages missing from the sitemap, both point to structure problems.</p>

<p><strong>Crawl budget.</strong> Google says crawl budget is mainly a concern for very large or fast-changing sites (see <a href="https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget">Google's crawl budget guide</a>). If you run a large shop with filters and parameters, check server logs or the Crawl stats report to see where Googlebot spends its time. If most requests go to filter pages with no search value, control them with robots.txt rules, internal linking, and canonicals.</p>

<p><strong>Noindex and canonicals.</strong> Export every page with a <code>noindex</code> tag or <code>X-Robots-Tag</code> header and confirm each is meant to be hidden. Then check canonicals. Self-referencing canonicals are fine. Catch canonicals that point to 404 pages, redirects, or the wrong page. Plugins that set canonicals automatically are a common cause.</p>

<h2 id="site-architecture-and-url-structure">Site structure, URLs, and internal links</h2>

<p>Structure tells users and search engines which pages matter and how they relate.</p>

<p><strong>Click depth.</strong> Important pages should be a few clicks from the homepage. A crawler's depth report shows pages buried four or more levels deep. Those pages tend to be crawled less often and get less internal link value. If your main service page takes five clicks to reach, you are telling Google it is not important.</p>

<p><strong>URLs.</strong> Short, readable URLs such as <code>/services/seo-consulting/</code> beat <code>/page?id=4827&cat=3</code>. Look for session IDs, needless parameters, and deep folders. If you change old URLs, do it page by page, starting with your best pages, and add a 301 redirect for every changed URL.</p>

<p><strong>Breadcrumbs.</strong> Breadcrumbs help users move around and show your hierarchy. Add <a href="#structured-data-and-schema-markup">BreadcrumbList markup</a> too. Since January 2025, Google shows breadcrumbs in desktop results only; mobile results show just the domain (<a href="https://developers.google.com/search/blog/2025/01/simplifying-breadcrumbs">Google announcement</a>).</p>

<p><strong>Internal links.</strong> Internal links pass value and show which topics connect. Look for orphan pages, broken internal links, and places where related pages should link to each other. A post on <a href="/blog/on-page-seo-guide.html">on-page SEO</a>, for example, should link to your technical content and your service page.</p>

<h2 id="core-web-vitals-and-page-speed">Core Web Vitals and page speed</h2>

<p>Core Web Vitals measure loading, responsiveness, and visual stability for real users. Google uses them as part of its page experience signals. As of December 2026 the three metrics and their "good" thresholds are (<a href="https://web.dev/articles/vitals">web.dev</a>):</p>

<ul>
<li><strong>Largest Contentful Paint (LCP):</strong> 2.5 seconds or less. How fast the main content shows.</li>
<li><strong>Interaction to Next Paint (INP):</strong> 200 milliseconds or less. How fast the page responds to clicks, taps, and key presses. INP replaced First Input Delay in March 2024.</li>
<li><strong>Cumulative Layout Shift (CLS):</strong> 0.1 or less. How much the layout jumps while loading.</li>
</ul>

<p><strong>How to run this check.</strong> Open the Core Web Vitals report in Search Console. It uses field data from real Chrome users and groups your URLs into good, needs improvement, and poor. Pick an example URL from each failing group and test it in PageSpeed Insights, which shows the same field data plus a Lighthouse lab test that points to causes. Field data is what counts; lab data helps you debug.</p>

<p>Common causes are large images, render-blocking CSS, slow servers, and heavy JavaScript. On one client site, switching PNG hero images to WebP with proper <code>srcset</code> took LCP from 4.1 seconds to 1.8 seconds. I have also seen shops with acceptable First Input Delay but poor INP, because their add-to-cart buttons triggered heavy re-renders. For the full fix list, read my <a href="/blog/core-web-vitals-guide.html">Core Web Vitals and page speed guide</a>.</p>

<h2 id="mobile-optimization">Mobile checks</h2>

<p>Google crawls and indexes sites with a smartphone crawler (<a href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing">mobile-first indexing</a>). If content, links, or structured data exist only on desktop, Google may not see them.</p>

<ul>
<li><strong>Same content on mobile.</strong> Check that the mobile page has the same main content, headings, links, and markup as desktop.</li>
<li><strong>Layout.</strong> Test common phone and tablet widths in Chrome DevTools, then on a real phone. Look for sideways scrolling, tiny text, and buttons too close to tap.</li>
<li><strong>Intrusive pop-ups.</strong> Full-screen pop-ups that cover the content on arrival hurt users and can hurt rankings. A small banner is fine.</li>
<li><strong>AMP.</strong> AMP is not needed for Top Stories and I do not suggest it for new sites. If you still have AMP pages, check that Google picks the right canonical version.</li>
</ul>

<p>Search Console no longer has a Mobile Usability report, so do these checks by hand or with Lighthouse.</p>

<h2 id="https-and-security">HTTPS and security</h2>

<p>HTTPS is a light ranking signal and a basic trust signal for users. Check four things:</p>

<ul>
<li><strong>Certificate.</strong> Valid, not close to expiry, and covering every subdomain you use, including <code>www</code>. The free SSL Labs server test grades your setup.</li>
<li><strong>Mixed content.</strong> An HTTPS page that loads images, scripts, or styles over HTTP. Browsers block or warn about it. Filter your crawl for HTTP resources on HTTPS pages and fix each one.</li>
<li><strong>Redirects.</strong> Every HTTP URL should 301 redirect to its HTTPS version in one hop, not through a chain.</li>
<li><strong>Security headers.</strong> Not ranking factors, but they protect users: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, and Referrer-Policy. SecurityHeaders.com checks them.</li>
</ul>

<h2 id="structured-data-and-schema-markup">Structured data</h2>

<p>Structured data tells search engines what a page is about and makes it eligible for some rich results. It does not guarantee them. Google lists the features it currently supports in its <a href="https://developers.google.com/search/docs/appearance/structured-data/search-gallery">search gallery</a>.</p>

<p><strong>What to check.</strong> Organization or LocalBusiness on the homepage, BreadcrumbList across the site, Article on posts, Product on product pages, and Person for authors. Google recommends JSON-LD. Run key templates through the Rich Results Test, check the rich result reports in Search Console, and confirm every marked-up fact is visible on the page. A common error is a missing required property, such as Article markup with no <code>image</code>.</p>

<p>Note two changes. HowTo rich results were removed in 2023, and Google stopped showing FAQ rich results in May 2026. My <a href="/blog/schema-markup-guide.html">schema markup guide</a> covers the details.</p>

<h2 id="international-and-hreflang-setup">Hreflang for international sites</h2>

<p>If you have versions of a page for different languages or countries, hreflang tells Google which one to show to whom. Without it, the wrong version can rank in the wrong market.</p>

<p><strong>What to check.</strong> Each version must list every other version and itself. Links must be reciprocal: if page A points to page B, page B must point back. Hreflang URLs must return 200, not redirect or 404, and language and country codes must be valid. Add an <code>x-default</code> for visitors who match none of your versions. Screaming Frog validates hreflang across a whole site in one crawl.</p>

<p>If your site has one language and one audience, you do not need hreflang. Adding it only adds things to break.</p>

<h2 id="javascript-rendering-and-seo">JavaScript rendering</h2>

<p>React, Vue, Next.js, and Angular can all work for SEO, but default setups often cause problems.</p>

<p><strong>The rendering gap.</strong> Google reads the raw HTML first and renders JavaScript later, which can delay indexing of content that only appears after scripts run. To check, compare the raw source (<code>view-source:</code> or <code>curl</code>) with the rendered page in URL Inspection. If main content, headings, or links are missing from the raw HTML, you depend on rendering.</p>

<p><strong>The fix.</strong> Server-side rendering or static generation sends complete HTML. For React projects I almost always suggest Next.js with server rendering or static generation, picked by how often content changes. Google now calls dynamic rendering (serving bots a different pre-rendered version) a workaround it does not recommend (<a href="https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering">Google docs</a>).</p>

<p><strong>Other common issues.</strong> Links built as click handlers instead of <code>&lt;a href&gt;</code> tags, content that loads only on scroll or click, JavaScript redirects, and hash-based routes (<code>/#/page</code>) that Google does not treat as separate pages.</p>

<h2 id="ai-and-geo-readiness-check">AI crawlers and AI search</h2>

<p>AI search tools now crawl and cite sites, so a modern audit includes a few checks for them. Google says there is no special markup or file needed to appear in AI Overviews or AI Mode; the usual SEO basics apply (<a href="https://developers.google.com/search/docs/appearance/ai-features">Google's AI features guide</a>). For the strategy side, see <a href="/blog/what-is-geo.html">what GEO is</a>.</p>

<p><strong>AI crawler rules in robots.txt.</strong> Decide which AI crawlers to allow. Examples include <code>GPTBot</code> (OpenAI), <code>ClaudeBot</code> (Anthropic), <code>PerplexityBot</code>, and <code>Google-Extended</code>, which controls use of your content for Gemini but does not affect Google Search. Most business sites gain from being visible in AI answers, so I usually allow them. Sites with paid or private content may choose to block some.</p>

<p><strong>Entities.</strong> Make your <a href="/about.html">About page</a> state clearly who you are, what you do, and where. Use the same business name everywhere: your site, Google Business Profile, LinkedIn, and directories. Mismatched names make it harder for search engines and AI tools to tell they are the same business.</p>

<p><strong>Content structure.</strong> Clear headings, a direct answer at the top of each section, and plain definitions make pages easier for people and AI tools to quote.</p>

<p><strong>llms.txt.</strong> This is an optional, proposed file that summarizes your site for language models. Google does not use it, and support elsewhere is limited. It is cheap to add but should not be a priority. I cover it in my <a href="/blog/llms-txt-ai-optimization.html">llms.txt guide</a>.</p>

<h2 id="tools-i-use-for-technical-seo-audits">Tools I use</h2>

<ul>
<li><strong>Google Search Console:</strong> Page indexing, Sitemaps, URL Inspection, Core Web Vitals, Crawl stats, rich result reports, and manual actions. It is the only tool with Google's own data on your site.</li>
<li><strong>Screaming Frog SEO Spider:</strong> my main crawler. The free version crawls up to 500 URLs. The paid version adds JavaScript rendering, custom extraction, and crawl comparison.</li>
<li><strong>PageSpeed Insights and Lighthouse:</strong> field data plus a lab test for speed, and quick accessibility and SEO checks.</li>
<li><strong>Ahrefs Site Audit:</strong> scheduled crawls that track issues over time, and a useful internal linking report.</li>
<li><strong>Rich Results Test and Schema Markup Validator:</strong> for structured data.</li>
<li><strong>Chrome DevTools:</strong> Performance, Network, Coverage, and Rendering panels for debugging.</li>
<li><strong>SSL Labs and SecurityHeaders.com:</strong> for HTTPS and headers.</li>
</ul>

<p>For most small and medium sites, Search Console, Screaming Frog, PageSpeed Insights, and the Rich Results Test cover most of what you need.</p>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> A technical audit is a routine, not a one-off. Check crawling and indexing first, then structure, speed, mobile, security, structured data, and JavaScript. Work through the <a href="/seo-audit-checklist.html">interactive SEO audit checklist</a> to track each item. If you want someone to run it for you, see my <a href="/services/seo.html">SEO service</a> or ask for a <a href="../contact.html#audit">free website audit</a>.
</div>
</div>
