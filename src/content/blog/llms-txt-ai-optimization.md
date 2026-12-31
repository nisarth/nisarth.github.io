---
title: 'llms.txt Explained: What It Does and What It Does Not'
description: 'An honest guide to llms.txt: what it is, how to write the file, and why it is not a ranking or AI citation factor. No major AI engine has confirmed it.'
heading: 'llms.txt Explained: What It Does and What It Does Not'
category: 'GEO'
categorySlug: 'geo'
published: 2026-04-10
modified: 2026-12-01
readingTime: '9 min read'
excerpt: 'llms.txt is a proposed file that summarizes your site for AI tools. Google and OpenAI have not confirmed using it, and it does not affect rankings. Here is how to write one well, and where your effort is better spent.'
emoji: '📄'
displayDate: 'April 10, 2026'
related:
  - 'what-is-geo'
  - 'get-mentioned-by-chatgpt'
  - 'technical-seo-audit-checklist-2026'
speakable:
  - '.article-intro'
toc:
  - id: 'what-is-llms-txt'
    text: 'What Is llms.txt?'
  - id: 'does-llms-txt-help'
    text: 'Does llms.txt Help Rankings or AI Citations?'
  - id: 'the-llms-txt-specification'
    text: 'What Does the Proposal Say?'
  - id: 'how-to-create-your-llms-txt-file'
    text: 'How to Create Your llms.txt File'
  - id: 'what-to-include-and-what-to-leave-out'
    text: 'What to Include and What to Leave Out'
  - id: 'relationship-to-robots-txt'
    text: 'How Is It Different From robots.txt?'
  - id: 'ai-crawler-management-strategy'
    text: 'Managing AI Crawlers'
  - id: 'implementation-examples-across-platforms'
    text: 'Adding the File on Common Platforms'
  - id: 'testing-and-validating-your-implementation'
    text: 'Testing Your File'
  - id: 'the-future-of-ai-web-interaction'
    text: 'Will llms.txt Matter Later?'
  - id: 'integrating-llms-txt-into-your-geo-strategy'
    text: 'Where llms.txt Fits in a GEO Plan'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'What is llms.txt?'
    a: 'llms.txt is a proposed standard, published at llmstxt.org, for a Markdown file at the root of a website (yoursite.com/llms.txt). It gives AI tools a short summary of the site and a list of its most useful pages. It is a proposal, not an adopted web standard, and the major AI search engines have not confirmed that they use it.'
  - q: 'Does llms.txt improve my rankings or AI citations?'
    a: 'No. Google says you do not need any special AI text files to appear in AI Overviews or AI Mode, and llms.txt does not affect rankings. OpenAI and Perplexity have not said they use it to choose sources. Treat it as a cheap extra, not a ranking or citation factor.'
  - q: 'Is llms.txt the same as robots.txt?'
    a: 'No. robots.txt tells crawlers which pages they may access, and crawlers that follow the rules respect it. llms.txt only describes your site and grants or blocks nothing. If you want to appear in ChatGPT search or Perplexity, robots.txt matters far more: OAI-SearchBot and PerplexityBot need to be allowed.'
  - q: 'Should I still add an llms.txt file?'
    a: 'If it takes you less than an hour, it does no harm. It is useful for developer documentation, where coding tools and agents do read it when a user points them at it. For a typical business site, put your time into crawler access, Bing indexing, clear pages, and mentions on other sites first.'
  - q: 'How often should I update my llms.txt file?'
    a: 'Whenever you add or remove an important page, such as a new service page or a major guide. For most businesses a quarterly check is enough. The file should always match your current site, with no broken links.'
---

<p class="article-intro">llms.txt is a proposed file, placed at <code>yoursite.com/llms.txt</code>, that gives AI tools a short Markdown summary of your site and links to its most useful pages. It is a proposal from <a href="https://llmstxt.org/">llmstxt.org</a>, not an adopted standard. As of late 2026, neither Google nor OpenAI has confirmed using it for search, and it is not a ranking or AI citation factor. It is cheap to add, so adding one is fine, but it will not get you mentioned by AI tools on its own.</p>

<p>Want one for your own site? The free <a href="/tools/llms-txt-generator.html">llms.txt generator</a> builds the file in your browser in a few minutes.</p>

<p>I first paid attention to llms.txt when I noticed AI tools describing some of my clients accurately and others poorly. The difference was not content quality. It was how easy each site was to read and understand: clear structure and consistent names on one side, heavy JavaScript and scattered information on the other. That led me into <a href="/blog/what-is-geo.html">Generative Engine Optimization (GEO)</a>, and llms.txt became part of the setup I recommend to every client. This post explains what the file is, how to write one, and why it sits near the bottom of the priority list.</p>

<h2 id="what-is-llms-txt">What Is llms.txt?</h2>

<p>It is a plain text file in Markdown, served from the root of your site. It tells an AI tool, in a few lines, what the site is and which pages matter most, with a short note on each.</p>

<p>Jeremy Howard of fast.ai proposed it in September 2024. The idea is simple. Web pages are full of menus, cookie banners, scripts, and footers. A language model working with a limited amount of text is better served by a clean summary and links to clean versions of key pages.</p>

<p>Think of it as a cover letter for your site. It is not a replacement for robots.txt (which controls crawler access), a sitemap (which lists URLs for indexing), or schema markup (which describes facts on each page).</p>

<h2 id="does-llms-txt-help">Does llms.txt Help Rankings or AI Citations?</h2>

<p>No, not as far as anyone can show. Here is what the main players have said or shown:</p>

<ul>
<li><strong>Google</strong> states that there are no extra requirements to appear in AI Overviews or AI Mode, and that you do not need to create <a href="https://developers.google.com/search/docs/appearance/ai-features">new machine-readable files, AI text files, or markup</a> for them.</li>
<li><strong>OpenAI</strong> documents its crawlers and how robots.txt controls them in its <a href="https://developers.openai.com/api/docs/bots">bot documentation</a>. It has not said that ChatGPT search uses llms.txt to choose sources.</li>
<li><strong>Usage data</strong> points the same way. An <a href="https://ahrefs.com/blog/llmstxt-study/">Ahrefs study</a> of 137,210 domains found that 28% published an llms.txt file, and 97% of those files received no requests at all in May 2026.</li>
</ul>

<p>Where llms.txt does get used is developer documentation. Coding assistants and agents can read a docs site's llms.txt when a user points them at it, and some documentation platforms publish one by default. For a typical business website, the benefit is small and unproven.</p>

<p>So why add one? It takes under an hour, it does no harm, and it forces you to decide which pages best describe your business. That exercise is useful on its own.</p>

<h2 id="the-llms-txt-specification">What Does the Proposal Say?</h2>

<p>The format is short. In order, per <a href="https://llmstxt.org/">llmstxt.org</a>:</p>

<ul>
<li><strong>An H1 title</strong> with the name of the site or project. This is the only required part.</li>
<li><strong>A blockquote</strong> with a short summary of the key facts needed to understand the rest of the file.</li>
<li><strong>Optional detail</strong>: paragraphs or lists with more context. H1 and H2 headings are reserved, so use H3 or lower here.</li>
<li><strong>H2 sections</strong>, each a list of links in the form <code>[name](url)</code>, optionally followed by a colon and a short note.</li>
</ul>

<p>The proposal also suggests offering clean Markdown versions of key pages at the same URL with <code>.md</code> added, and lets pages point to the llms.txt file with a <code>rel="describedby"</code> link.</p>

<p>You may also see <strong>llms-full.txt</strong>, a single file with the full text of key pages. Some documentation tools generate it, but it is not part of the llmstxt.org proposal.</p>

<h2 id="how-to-create-your-llms-txt-file">How to Create Your llms.txt File</h2>

<p><strong>Step 1: name and summary.</strong> Write the H1 with your business or brand name. Then a one to three sentence blockquote: who you are, what you do, where you work, and who you serve. Be factual. "Accounting services for small businesses in Leeds" is useful. "The most innovative accounting partner" is not.</p>

<p><strong>Step 2: pick your core pages.</strong> Choose the five to fifteen pages that best describe your business: home, about, services, contact, and your strongest guides.</p>

<p><strong>Step 3: annotate each link.</strong> Add one sentence after each link saying what the page covers. This is the part that adds value, so keep it accurate.</p>

<p><strong>Step 4: group into sections.</strong> Use H2 headings such as "Services" and "Guides". Put the most important links first.</p>

<p><strong>Step 5: publish and check.</strong> Save the file as <code>llms.txt</code> at your site root, so it loads at <code>https://yoursite.com/llms.txt</code>. Open it in a browser and confirm it shows as plain text.</p>

<p>A short example based on this site, with <code>yoursite.com</code> in place of the real address:</p>

<pre><code># Nisarth Patel

&gt; Nisarth Patel is a freelance digital growth specialist offering SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI automation, and web development.

## Services

- [Services](https://yoursite.com/services.html): All services, with what each includes.
- [GEO services](https://yoursite.com/services/geo.html): Getting a business cited in AI search answers.

## Guides

- [What Is GEO](https://yoursite.com/blog/what-is-geo.html): What Generative Engine Optimization is and how it differs from SEO.
</code></pre>

<p>Keep the real file short, factual, and focused on your best pages.</p>

<h2 id="what-to-include-and-what-to-leave-out">What to Include and What to Leave Out</h2>

<p><strong>Include:</strong> your summary, core service or product pages, the about page, your strongest guides, and the contact page.</p>

<p><strong>Consider:</strong> case studies, FAQ pages, and pages with original data.</p>

<p><strong>Leave out:</strong> legal pages, login pages, tag and archive pages, thin or duplicate pages, and anything you would not want quoted.</p>

<p>One mistake I see often is treating llms.txt like a sitemap and dumping every URL into it. That defeats the purpose. I typically recommend 20 to 40 links at most for a business site.</p>

<p>Keep it current. For most of my clients, I update the llms.txt monthly or quarterly, adding new key pages and removing ones that no longer represent their best work.</p>

<h2 id="relationship-to-robots-txt">How Is It Different From robots.txt?</h2>

<p>robots.txt controls access. It tells crawlers which parts of your site they may fetch, and it has been in use since the 1990s. llms.txt controls nothing. It only describes.</p>

<p>For AI visibility, robots.txt is the file that matters. The main AI user agents are:</p>

<ul>
<li><code>OAI-SearchBot</code> (OpenAI): decides whether your site can appear in ChatGPT search answers. OpenAI says sites that block it will not be shown there.</li>
<li><code>GPTBot</code> (OpenAI): collects content that may be used to train models. A separate setting from search.</li>
<li><code>PerplexityBot</code> (Perplexity): must be allowed for your site to appear in Perplexity results, according to <a href="https://docs.perplexity.ai/guides/bots">Perplexity's documentation</a>.</li>
<li><code>ClaudeBot</code> (Anthropic) and <code>Google-Extended</code> (Google's control for Gemini model use, separate from Google Search).</li>
</ul>

<p>Keep the two files consistent. If you block a crawler in robots.txt, listing those pages in llms.txt changes nothing.</p>

<h2 id="ai-crawler-management-strategy">Managing AI Crawlers</h2>

<p><strong>Decide search and training separately.</strong> For most business sites, I allow the search crawlers (OAI-SearchBot, PerplexityBot), because being named in AI answers is valuable. Training crawlers are a separate choice. Publishers with paid content or sellers of original data may reasonably block training while allowing search.</p>

<p><strong>Check for accidental blocks.</strong> CDN and firewall settings such as "block AI bots" can shut out search crawlers too. Check them, not just robots.txt.</p>

<p><strong>Watch crawl load.</strong> Some AI crawlers send many requests in a short time. You can use rate limiting at the server or CDN level. <code>Crawl-delay</code> in robots.txt is not honoured by every crawler. I have seen smaller websites slow down noticeably from AI crawler traffic, and rate limiting fixed it without blocking the crawlers.</p>

<p><strong>Read your logs.</strong> I regularly review server logs for client sites to see which AI crawlers visit, which pages they fetch, and whether they follow robots.txt. Pages that crawlers fetch often are worth keeping accurate and current.</p>

<h2 id="implementation-examples-across-platforms">Adding the File on Common Platforms</h2>

<p><strong>Static sites and GitHub Pages.</strong> Put <code>llms.txt</code> in the folder that is copied to the site root: <code>public</code> for Astro, Next.js, and Vite, <code>static</code> for Hugo, or the root for Jekyll.</p>

<p><strong>WordPress.</strong> Upload the file to the root folder by FTP or your host's file manager, or add a rewrite rule that serves it. Some WordPress SEO plugins can now generate the file, so check yours first.</p>

<p><strong>Shopify.</strong> Shopify does not let you place files at the site root. Apps can handle it, or you can upload the file and add a redirect from <code>/llms.txt</code>.</p>

<p><strong>Custom apps.</strong> In Express, Django, Flask, Laravel, or similar, add a route for <code>/llms.txt</code> that returns the file as <code>text/plain</code> or <code>text/markdown</code>.</p>

<p>On any platform, the file should load at the root path, without login or JavaScript, in a single request.</p>

<h2 id="testing-and-validating-your-implementation">Testing Your File</h2>

<p><strong>It loads as text.</strong> Open <code>https://yoursite.com/llms.txt</code>. You should see plain text, not your site header and footer.</p>

<p><strong>The content type is right.</strong> Run <code>curl -I https://yoursite.com/llms.txt</code> and check for <code>text/plain</code> or <code>text/markdown</code>.</p>

<p><strong>The format is correct.</strong> One H1, a blockquote summary, H2 sections, and Markdown links.</p>

<p><strong>Every link works.</strong> Each URL should return a 200 status and match its note. A crawler such as Screaming Frog in list mode can check them all at once.</p>

<p>There is no official validator. These checks are enough.</p>

<h2 id="the-future-of-ai-web-interaction">Will llms.txt Matter Later?</h2>

<p>Maybe. Agents and coding tools already read it on documentation sites, and some sites publish one in case search engines start using it. But a proposal only matters when the big platforms commit to it, and for search they have not. Google's public position is that no AI-specific files are needed.</p>

<p>What does work today is the same work that helps search: crawlable pages, clear answers, accurate structured data, and a consistent presence across the web. If llms.txt becomes important later, adding it will take an hour. Being cited depends on everything else.</p>

<h2 id="integrating-llms-txt-into-your-geo-strategy">Where llms.txt Fits in a GEO Plan</h2>

<p>In my GEO work, llms.txt sits near the end of the list. The order I work in (the <a href="/guides/geo.html">GEO guide</a> covers each area in more depth):</p>

<ol>
<li><strong>Access.</strong> Allow OAI-SearchBot and PerplexityBot, check for firewall blocks, and get indexed in Bing as well as Google.</li>
<li><strong>Clear pages.</strong> Clear headings, direct answers, and content that does not depend on JavaScript to load.</li>
<li><strong>Consistent details.</strong> The same business name, description, and contact details on your site, Google Business Profile, social profiles, and directories. When I audit entity consistency for clients, I am always surprised by how many differences turn up, even for businesses that think their details match.</li>
<li><strong>Accurate structured data.</strong> Organization, Person, and Article schema.</li>
<li><strong>Mentions elsewhere.</strong> Reviews, press, Reddit, LinkedIn, and industry directories. See <a href="/blog/get-mentioned-by-chatgpt.html">how to get your business mentioned by ChatGPT</a> for the tactics.</li>
<li><strong>llms.txt.</strong> A short, accurate file, because it is cheap.</li>
</ol>

<p>The <a href="/geo-checklist.html">GEO checklist</a> walks through each step. If you want help with the whole plan, see my <a href="/services/geo.html">GEO services</a>.</p>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> llms.txt is a proposal, not a ranking or citation factor, and the major AI search engines have not confirmed using it. Add a short, accurate one if you like, since it costs little. Then spend your real effort on crawler access, Bing indexing, clear pages, and mentions on other sites. If you want help with that, <a href="/contact.html">let us talk</a>.
</div>
</div>
