---
title: 'Google AI Overviews and AI Mode: How to Get Your Content Cited'
description: 'How Google picks sources for AI Overviews and AI Mode, what content gets cited, what structured data does and does not do, and how to track results in Search Console.'
heading: 'Google AI Overviews and AI Mode: How to Get Your Content Cited'
category: 'GEO'
categorySlug: 'geo'
published: 2026-04-10
modified: 2026-12-01
readingTime: '12 min read'
excerpt: 'How Google picks sources for AI Overviews and AI Mode, and the content and formatting habits that give your pages a better chance of being cited.'
emoji: '✨'
displayDate: 'April 10, 2026'
related:
  - 'what-is-geo'
  - 'schema-markup-guide'
  - 'featured-snippets-guide'
speakable:
  - '.article-intro'
toc:
  - id: 'what-ai-overviews-are'
    text: 'What Are Google AI Overviews and AI Mode?'
  - id: 'how-ai-mode-works'
    text: 'How Is AI Mode Different From AI Overviews?'
  - id: 'how-google-selects-sources'
    text: 'How Does Google Choose Sources?'
  - id: 'content-requirements-for-ai-overviews'
    text: 'What Kind of Content Gets Cited?'
  - id: 'eeat-signals-for-ai-overviews'
    text: 'Does E-E-A-T Matter for AI Overviews?'
  - id: 'structured-data-role'
    text: 'Does Structured Data Help?'
  - id: 'topics-that-trigger-ai-overviews'
    text: 'Which Searches Show AI Overviews?'
  - id: 'content-formatting-best-practices'
    text: 'How Should You Format Your Content?'
  - id: 'monitoring-aio-appearances'
    text: 'How Do You Track AI Overview Appearances?'
  - id: 'measuring-impact-on-traffic'
    text: 'How Do AI Overviews Affect Your Traffic?'
  - id: 'advanced-optimisation-strategies'
    text: 'What Else Improves Your Chances?'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'How often do Google searches show an AI Overview?'
    a: 'It depends on the query. AI Overviews show up most often for informational, how-to, and comparison searches, where a summary of several sources helps. They show up less often for navigational searches (a brand or website name), simple lookups that a Knowledge Panel already answers, and some sensitive health, finance, and legal topics. Google keeps changing where the feature appears, so check your own target queries instead of relying on one industry-wide percentage.'
  - q: 'Do AI Overviews reduce organic traffic to websites?'
    a: 'Often, yes, for the queries where they appear. A Pew Research Center study of US browsing data found that people who saw an AI summary clicked a traditional result in 8 percent of visits, compared with 15 percent when no summary appeared. The effect is strongest on simple factual questions. Being one of the cited sources inside the overview gives you a better chance of the clicks that remain, which is why it is worth optimizing for.'
  - q: 'Can I opt out of Google AI Overviews?'
    a: 'There is no separate switch for AI Overviews alone. Google says you can limit what appears in Search, including AI features, with the nosnippet, data-nosnippet, max-snippet, and noindex controls. The trade-off is that nosnippet and a short max-snippet also limit your normal search snippets, which can lower clicks. data-nosnippet is the most precise option because it hides only the parts of a page you mark.'
  - q: 'Does ranking first guarantee a place in AI Overviews?'
    a: 'No. Google often cites several pages, and the cited pages are not always the top organic results. Pages that answer the exact question clearly, show real experience, and are easy to quote have a better chance. Ranking well still helps, because AI Overviews are built on top of Google''s normal search systems.'
  - q: 'How do I track AI Overview appearances in Google Search Console?'
    a: 'Search Console has a Generative AI performance report (added in June 2026) that shows impressions from AI Overviews and AI Mode by page, country, device, and date. It shows no clicks: clicks from AI features are counted in the normal Performance report under the Web search type, mixed with other results. Track your priority queries by hand or with a rank tracker that records AI Overview citations (Semrush and Ahrefs both do), then compare that list with query-level impressions and clicks in Search Console.'
---

<p class="article-intro">To get your content into Google AI Overviews and AI Mode, you do not need special code or files. Google says a page only has to be indexed and eligible to show a snippet in normal Search. After that, the pages that get cited are the ones that answer the question directly, show real experience, and are easy to quote. I have spent the past year studying which content earns AI Overview citations, running tests on client sites and tracking the patterns. This guide sets out what I have learned and what Google itself says.</p>

<p>When an AI Overview appears, it sits above the normal results and often pushes them below the fold on mobile. If your page is cited inside it, you are visible at the top of the page. If not, you compete for fewer clicks further down. This article covers Google's AI features only. For other AI platforms such as ChatGPT and Perplexity, see my guide to <a href="/blog/what-is-geo.html">generative engine optimization (GEO)</a> and the wider <a href="/guides/geo.html">GEO guide</a>.</p>

<h2 id="what-ai-overviews-are">What Are Google AI Overviews and AI Mode?</h2>

<p>Google AI Overviews are AI-written summaries that appear at the top of some search results. They were called Search Generative Experience (SGE) while in testing. Each overview combines information from several web pages into one answer and shows links to the pages it used.</p>

<p>A featured snippet quotes one passage from one page. An AI Overview mixes several sources: a definition from one page, a figure from another, a tip from a third. Each source appears as a link.</p>

<p>AI Mode is a separate, chat-style search mode. You can ask longer questions and follow-up questions, and it answers in a fuller conversation with links to sources.</p>

<p>Both features run on Google's Gemini models and use Google's existing search index. This matters: they are a layer on top of normal Search, not a replacement. The usual basics (crawlable pages, helpful content, links, and trust) still decide which pages Google even considers.</p>

<h2 id="how-ai-mode-works">How Is AI Mode Different From AI Overviews?</h2>

<p>The main difference is how AI Mode searches. Google describes a technique called <strong>query fan-out</strong>: instead of running one search, it runs many related searches across subtopics and data sources, then builds one answer from the results (see <a href="https://developers.google.com/search/docs/appearance/ai-features">Google's guide to AI features</a>). AI Overviews can use the same technique.</p>

<p>Here is a neutral example. Someone asks AI Mode, "What should a small bakery look for in a point-of-sale system?" Google may search separately for card fees, inventory tracking, offline mode, hardware cost, and staff logins. A page that answers one of those subtopics clearly can be cited, even if it would never rank for the full question.</p>

<p>What this means for you:</p>

<ul>
<li>Cover the subtopics of your main subject, not just the headline question.</li>
<li>Give each subtopic its own clear heading and a direct answer under it.</li>
<li>Keep pages focused so Google can tell which subtopic each section answers.</li>
</ul>

<p>Google also says AI features can show a wider range of supporting links than a classic results page. That gives smaller, focused sites a real chance.</p>

<h2 id="how-google-selects-sources">How Does Google Choose Sources?</h2>

<p>Google does not publish a full list of selection rules. Based on my analysis of thousands of AI Overview results across different niches, these are the patterns I see most.</p>

<p><strong>Normal ranking comes first.</strong> Pages that rank on page one are much more likely to be cited. It is not absolute: I have documented cases where pages on page two or three were cited while page one results were not. Google seems to judge how well a passage answers the exact question, not only the page's position.</p>

<p><strong>Depth on the specific topic helps.</strong> If someone asks "How do I improve my website speed?", a full guide on speed beats a list of twenty SEO tips that mentions speed once. My <a href="/blog/core-web-vitals-guide.html">website speed optimization guide</a> earned AI Overview citations within weeks of publication because it covers the topic in depth.</p>

<p><strong>Clear structure is easier to quote.</strong> Clear headings, lists, tables, and short opening sentences make it easy for Google to pull out a passage. I have tracked reformatting projects where restructuring existing content with better headings and clearer section openings led to new AI Overview citations without any other changes.</p>

<p><strong>Several sources are used.</strong> Google is looking for pieces that fit together, not one perfect page. If your page has a unique angle, a specific figure, or a practical example the others lack, it can be cited next to bigger sites. You do not need to be the biggest source overall, only the best source for one part of the answer.</p>

<p><strong>Fresh content wins on changing topics.</strong> For topics that change (tools, prices, best practices), current pages tend to be preferred. I have seen AI Overviews switch from an older, more authoritative source to a newer, smaller one because the newer page was more current.</p>

<h2 id="content-requirements-for-ai-overviews">What Kind of Content Gets Cited?</h2>

<p><strong>Direct answers.</strong> Answer the question early and plainly, then explain. If someone searches "What is the best image format for the web?", a strong page opens with a clear answer, for example: "WebP is a good default for most web images. Google reports that lossy WebP files are 25 to 34 percent smaller than comparable JPEG files (<a href="https://developers.google.com/speed/webp">Google WebP docs</a>)." Then it explains when to use other formats and how to switch.</p>

<p><strong>Original data.</strong> Survey results, case study outcomes, and your own benchmarks give Google something specific to cite. When I analyzed a sample of 500 AI Overview results in the SEO niche, 72 percent of cited sources contained at least one original statistic or data point. If you can survey your customers or publish your own benchmarks, do it.</p>

<p><strong>First-hand experience.</strong> Content that shows you have done the work stands out from content that only repeats other sources. When I write about SEO audits, I include examples from my client work: real problems I found, the fixes I made, and the results I measured.</p>

<p><strong>Specific steps.</strong> How-to searches often trigger AI Overviews, and the cited pages usually give concrete steps. "Improve your content quality" is too vague to cite. "Crawl your site with Screaming Frog, export the H1 report, and fix pages with missing or duplicate H1 tags" is easy to quote as an action.</p>

<p><strong>Fair comparisons.</strong> For "best CRM for a small business" or "WordPress vs Shopify", pages that cover several options fairly and explain their recommendation get cited more than one-sided sales pages. If you write about your own product against competitors, keep it balanced.</p>

<h2 id="eeat-signals-for-ai-overviews">Does E-E-A-T Matter for AI Overviews?</h2>

<p>Yes, in the same way it matters for normal Search. E-E-A-T stands for Experience, Expertise, Authoritativeness, and Trustworthiness. It comes from Google's quality rater guidelines and describes what Google's systems try to reward. It is not a single score you can measure.</p>

<p><strong>Experience.</strong> Show that you have done the thing you write about: specific examples, your own photos, case studies with real outcomes. I include specific client examples (anonymized where needed) and details of my own process in my content. This is hard for generic content to copy.</p>

<p><strong>Expertise.</strong> Name the author, add a short bio, and link to an author page that shows their background and other work. Person structured data can help Google connect the author to their profiles, but it does not prove expertise on its own. The work and reputation behind the name matter more.</p>

<p><strong>Authority.</strong> Publish consistently on one subject, earn links and mentions from relevant sites, and cover your topic fully. A site with 50 solid articles on <a href="/blog/keyword-research-strategy.html">SEO and digital marketing</a> looks more focused on SEO than a site with three SEO posts among 200 on random topics.</p>

<p><strong>Trust.</strong> Use HTTPS, show clear contact details and a privacy policy, link to sources for factual claims, and add disclaimers on health, money, or legal topics. I make sure every client site has full contact information, a clear about page, author bios on every article, and links to sources for factual claims.</p>

<h2 id="structured-data-role">Does Structured Data Help?</h2>

<p>Google is clear on this: there is no special <a href="/blog/schema-markup-guide.html">structured data</a> you need to add for AI Overviews or AI Mode. Its only advice is to make sure your structured data matches the visible text on the page. Structured data still helps Google understand who wrote a page, what it is about, and when it changed, so it is worth doing well. Just do not expect it to get you cited by itself.</p>

<p><strong>Article markup with author details.</strong> Include the headline, datePublished, dateModified, and an author with name, URL, and sameAs links. Keep dateModified honest: change it only when the content really changes.</p>

<p><strong>FAQPage markup.</strong> Google stopped showing FAQ rich results for all sites from 7 May 2026 (<a href="https://developers.google.com/search/updates" rel="noopener">Search Central changelog</a>), after limiting them to government and health sites in 2023. The markup is harmless, and the question-and-answer format on the page is still useful because it is easy to quote. When I add FAQ sections with proper schema to client content, I frequently see those question-and-answer pairs reflected in AI Overviews. The clear format is the more likely reason than the markup.</p>

<p><strong>HowTo markup.</strong> Google no longer shows How-to rich results. Write clear numbered steps on the page instead. That is what gets quoted.</p>

<p><strong>Organization and Person markup.</strong> These help Google link your site to your business and authors, and to the <a href="/blog/entity-seo-knowledge-graph.html">Knowledge Graph</a>. Add sameAs links to your official profiles.</p>

<p><strong>Speakable markup.</strong> Speakable is a beta feature for news content read aloud by Google Assistant. Google does not list it as a factor for AI Overviews. I mark the introduction and key takeaway sections of every article as speakable, but treat it as optional.</p>

<h2 id="topics-that-trigger-ai-overviews">Which Searches Show AI Overviews?</h2>

<p>Not every search shows an AI Overview. Focus your effort where they appear.</p>

<p><strong>Informational questions.</strong> "What is", "how does", "why does", and "explain" searches show AI Overviews most often, because a summary helps more than a list of links.</p>

<p><strong>How-to searches.</strong> "How to set up Google Analytics" or "how to write a business plan" often get step-by-step overviews. Pages with clear numbered steps suit these.</p>

<p><strong>Comparisons and recommendations.</strong> "Best [product] for [use]", "[X] vs [Y]", and "top [category]" searches often get overviews that combine several sources. These searches lead to buying decisions, so being cited here is valuable.</p>

<p><strong>Complex questions.</strong> "What should I consider when choosing a CMS?" or "How do taxes work for freelancers in the UK?" need several factors combined, which is what AI Overviews and AI Mode are built for.</p>

<p><strong>Searches that rarely show them.</strong> Brand and website names ("facebook login"), quick facts that a Knowledge Panel already shows, many map-based local searches, and some sensitive health, finance, and legal questions. If AI Overview visibility is your goal, do not focus there.</p>

<h2 id="content-formatting-best-practices">How Should You Format Your Content?</h2>

<p><strong>Put the answer first.</strong> Start each section with its main point, then support it. Do not build up to a conclusion. This is the inverted pyramid style used in news writing.</p>

<p><strong>Use question headings.</strong> "How Does Google Choose AI Overview Sources?" is clearer than "Source Selection". It matches how people search and says what the section answers. I use Google's People Also Ask boxes and tools like AlsoAsked to find the exact wording people use.</p>

<p><strong>Write stand-alone sentences.</strong> When you define a term or make a key point, write one sentence that makes sense on its own. "Core Web Vitals are three page experience metrics (LCP, INP, and CLS) that Google uses in ranking." That sentence can be quoted without the rest of the page.</p>

<p><strong>Use tables for comparisons.</strong> A table of five SEO tools with columns for price, main features, best use, and limits is easier to quote than the same facts in paragraphs.</p>

<p><strong>Keep paragraphs short.</strong> One idea per paragraph. I aim for three to five sentences on a single point. Long paragraphs that mix ideas are harder to quote cleanly.</p>

<p><strong>Use the right list type.</strong> Numbered lists for steps in order, bullet lists for items where order does not matter. When I list the steps in an SEO audit, I number them. When I list the traits of good content, I use bullets. The list type tells Google whether order matters.</p>

<h2 id="monitoring-aio-appearances">How Do You Track AI Overview Appearances?</h2>

<p>Use Search Console for totals and other tools to see where you are cited.</p>

<p><strong>Google Search Console.</strong> The <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports">Generative AI performance report</a>, added in June 2026 and open to all sites since 31 August 2026, shows how often your pages appear in AI Overviews and AI Mode, by page, country, device, and date. It shows impressions only. Clicks from AI features are counted in the normal Performance report under the Web search type, mixed with regular results. Watch query-level impressions, clicks, and click-through rate for the queries where you know an overview appears. I check this weekly for all client sites and track trends monthly.</p>

<p><strong>Rank tracking tools.</strong> Semrush, Ahrefs, and similar tools record which keywords show AI Overviews and which sites they cite. I use Semrush's SERP Features report to see which of my target keywords trigger AI Overviews, whether my content is cited, and which competitors are cited instead. That shows exactly which competitor pages to study.</p>

<p><strong>Manual checks.</strong> For the most important queries, I check Google by hand with a cleared browser cache at least weekly. Tools can miss details: the exact wording of the overview, which part of your page it used, and where your link sits. I maintain a spreadsheet of 20 to 30 priority queries and track AI Overview presence, citation position, and which competitors are cited for each.</p>

<p><strong>Brand alerts.</strong> I set up Google Alerts for my clients' brand names combined with common modifiers ("best [brand] alternative", "is [brand] good") to spot queries where AI answers might mention the brand. This catches chances and risks we had not targeted.</p>

<h2 id="measuring-impact-on-traffic">How Do AI Overviews Affect Your Traffic?</h2>

<p>For many queries, AI Overviews mean fewer clicks overall. A <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/">Pew Research Center study</a> of US browsing data found that people who saw an AI summary clicked a traditional search result in 8 percent of visits, against 15 percent when no summary appeared. Only 1 percent of visits with a summary included a click on a link inside it.</p>

<p><strong>Cited versus not cited.</strong> When an overview appears, the clicks that remain are spread over fewer winners. Being one of the cited sources gives you a share of them. Not being cited means you compete below the overview for less attention.</p>

<p><strong>Separating AI Overview traffic.</strong> In Google Analytics 4, clicks from AI Overviews and AI Mode show up as normal Google organic traffic. Search Console reports AI impressions separately but not AI clicks. The workaround I use is to list the queries where I know an AI Overview cites a page, then compare Search Console clicks and impressions for those queries and pages with GA4 traffic over the same period. Changes that line up with gaining or losing a citation suggest the AI Overview effect.</p>

<p><strong>Engagement quality.</strong> Google says clicks from results pages with AI Overviews tend to be higher quality, with people more likely to spend more time on the site. I have seen a similar pattern. Visitors from AI Overview citations have already read a summary, so they arrive looking for depth. For a client in the project management space, AI Overview traffic had an average session duration 40 percent higher than standard organic traffic to the same pages.</p>

<p><strong>Conversions.</strong> For commercial queries, a citation can help conversions because people see your brand inside Google's answer. I have measured this for two e-commerce clients: pages cited in AI Overviews had 12 to 18 percent higher conversion rates from organic traffic compared to the same pages during periods when they were not cited. The samples are still small, but the direction is consistent.</p>

<h2 id="advanced-optimisation-strategies">What Else Improves Your Chances?</h2>

<p><strong>Fill gaps in the current overview.</strong> For each target query, I read the current AI Overview and its sources. I look for gaps: parts of the question it does not answer, missing figures, missing viewpoints. A page that fills those gaps gives Google a reason to cite it. This fits well with query fan-out, since each gap is often a subtopic.</p>

<p><strong>Mix formats.</strong> Use paragraphs, lists, tables, and images with descriptive alt text on the same page. Google can then take whichever format fits the part of the answer it is building.</p>

<p><strong>Build topic clusters.</strong> A single page rarely stands alone. A <a href="/blog/content-silo-structure.html">content silo</a> of linked articles on technical SEO, on-page SEO, and keyword research shows Google that your site covers SEO in depth. I build clusters around each target topic with clear internal links between related pages.</p>

<p><strong>Keep pages current.</strong> On changing topics, the most current page often wins. I schedule quarterly content updates for all high-priority pages, refreshing figures, tool names, platform changes, and examples. Each real update gets a new dateModified in the Article markup and a visible "Last updated" note.</p>

<p><strong>Aim for featured snippets too.</strong> Content that wins <a href="/blog/featured-snippets-guide.html">featured snippets</a> and content that gets cited in AI Overviews have a lot in common: short, direct answers under clear headings. If you hold snippets, protect them. If you do not, the same work helps with both.</p>

<p><strong>Check the basics.</strong> Make sure Googlebot can crawl the page, the page is indexed, and you have not blocked snippets with nosnippet or a very short max-snippet. My <a href="/aeo-checklist.html">AEO checklist</a> covers these checks and the on-page answer formatting in one list.</p>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> Google AI Overviews and AI Mode need no special markup. Get indexed, stay eligible for snippets, and write pages that answer questions directly, cover the subtopics around them, show real experience, and stay current. These are the same habits good SEO has always rewarded. The difference now is that the pages that get cited take a larger share of the clicks that remain. If you want help with this, see my <a href="/services/geo.html">GEO service</a> or <a href="/contact.html">get in touch</a>.
</div>
</div>
