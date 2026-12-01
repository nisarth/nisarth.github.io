---
title: 'How to Get Your Business Mentioned by ChatGPT and Perplexity'
description: 'How to get your business named in ChatGPT, Perplexity, and Gemini answers: crawler access, Bing indexing, clear entity details, and third-party mentions.'
heading: 'How to Get Your Business Mentioned by ChatGPT and Perplexity'
category: 'GEO'
categorySlug: 'geo'
published: 2026-04-10
modified: 2026-12-01
readingTime: '12 min read'
excerpt: 'The tactics that get a business named in ChatGPT, Perplexity, and Gemini answers: let the right crawlers in, get indexed by Bing, keep your details consistent, write citable pages, and earn mentions elsewhere.'
emoji: '💬'
displayDate: 'April 10, 2026'
related:
  - 'what-is-geo'
  - 'entity-seo-knowledge-graph'
  - 'llms-txt-ai-optimization'
speakable:
  - '.article-intro'
toc:
  - id: 'how-llms-source-information'
    text: 'Where Do AI Tools Get Their Answers?'
  - id: 'let-ai-search-crawlers-in'
    text: 'Can AI Search Engines Reach Your Site?'
  - id: 'building-entity-authority'
    text: 'Make Your Business Easy to Identify'
  - id: 'creating-citation-worthy-content'
    text: 'What Content Gets Cited?'
  - id: 'wikipedia-and-wikidata-presence'
    text: 'Wikipedia and Wikidata'
  - id: 'structured-data-for-ai'
    text: 'Does Structured Data Help?'
  - id: 'brand-mentions-across-the-web'
    text: 'Get Mentioned on Other Sites'
  - id: 'content-freshness-signals'
    text: 'Keep Key Pages Up to Date'
  - id: 'monitoring-ai-mentions'
    text: 'How to Track Your AI Mentions'
  - id: 'practical-step-by-step-strategy'
    text: 'The Step-by-Step Plan'
  - id: 'common-mistakes-to-avoid'
    text: 'Common Mistakes That Prevent AI Mentions'
  - id: 'industry-specific-considerations'
    text: 'Notes by Business Type'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'How long does it take to get mentioned by ChatGPT?'
    a: 'There is no fixed timeline. It depends on how much of a web presence you already have, how crowded your market is, and how steadily you work on it. In my experience, businesses that already have solid brand mentions and good content can start appearing in AI answers within two to four months of focused GEO work. Newer brands starting from scratch should expect six to twelve months of steady effort before mentions become reliable.'
  - q: 'Can I pay to get my business mentioned by ChatGPT?'
    a: 'No. You cannot pay OpenAI or Perplexity to be named in the organic part of an answer. Ads, where an AI tool offers them, are kept separate from that answer. The reliable path is the same as for search: useful content, consistent business details, and mentions on trusted sites that the AI tools can find.'
  - q: 'Does blocking AI crawlers hurt my chances of being mentioned?'
    a: 'It can. OpenAI says sites that block OAI-SearchBot will not be shown in ChatGPT search answers, and Perplexity says PerplexityBot must be allowed for a site to appear in its results. Training crawlers such as GPTBot are separate settings. For most business sites I recommend allowing the search crawlers, then deciding on training crawlers as a separate question.'
  - q: 'What type of content gets cited most by AI tools?'
    a: 'Pages that give a clear, direct answer to a specific question. How-to guides with steps, honest comparisons, original data, and pages with a clear FAQ section tend to do well. Vague sales copy rarely gets cited, because it does not answer anything.'
  - q: 'Should I optimize for ChatGPT and Perplexity differently?'
    a: 'The base work is the same, with a few differences. ChatGPT search draws on third-party search indexes, including Bing, so Bing indexing matters. Perplexity runs its own crawler, PerplexityBot, so it needs access in robots.txt. Google AI Overviews and AI Mode use Google''s normal index, and Google says no special optimization is needed beyond good SEO. Consistent business details and mentions on other sites help with all of them.'
---

<p class="article-intro">To get your business mentioned by ChatGPT, Perplexity, and Gemini, make sure their search crawlers can reach your site, get indexed by both Google and Bing, keep your business details the same everywhere, publish pages that answer specific questions plainly, and earn mentions on other trusted sites such as reviews, Reddit threads, LinkedIn, and industry publications. There is no trick and no way to pay for it. AI tools name businesses they can find, understand, and confirm from more than one source.</p>

<p>To set which AI crawlers may read your site, use the free <a href="/tools/robots-txt-ai-crawlers.html">robots.txt AI crawler rules</a> tool. It explains each crawler and writes the rules for you.</p>

<p>This post covers the tactics. If you want the definition of Generative Engine Optimization first, read <a href="/blog/what-is-geo.html">what GEO is</a>. For the full picture, see my <a href="/guides/geo.html">GEO guide</a>.</p>

<p>I have been working on GEO for my own brand and for clients since early 2025. What follows is what I have seen work, and what has not.</p>

<h2 id="how-llms-source-information">Where Do AI Tools Get Their Answers?</h2>

<p>AI tools build answers in two ways. Knowing which one you are dealing with tells you where to spend effort.</p>

<p><strong>Training data.</strong> A language model learns from a large body of text up to a cutoff date. When it answers without searching, it relies on what it learned. If your business had little presence on the web before that cutoff, the model may not know you exist. You cannot change past training data. You can only build a stronger presence for future versions.</p>

<p><strong>Live web search.</strong> ChatGPT search, Perplexity, Gemini, Copilot, and Google AI Overviews search the web, pull a set of pages, and write an answer from them. This is why they show sources. Here, normal <a href="/blog/on-page-seo-guide.html">SEO signals still matter</a>, because a page has to be found and ranked before it can be cited.</p>

<p>Most tools now mix both. For a business that wants to be named soon, live search is the faster path, because a new page can be cited as soon as it is indexed and ranks. Training data is the slow path.</p>

<p>Each engine uses a different index:</p>

<ul>
<li><strong>Google AI Overviews and AI Mode</strong> use Google's index. Google states that there are <a href="https://developers.google.com/search/docs/appearance/ai-features">no extra requirements or special files needed</a> to appear in them. Normal SEO is the work.</li>
<li><strong>ChatGPT search</strong> draws on third-party search indexes, including Bing, plus OpenAI's own crawler. If Bing has not indexed your pages, you are harder for ChatGPT to find.</li>
<li><strong>Perplexity</strong> runs its own crawler, PerplexityBot, alongside other sources.</li>
</ul>

<p>A client of mine, a SaaS company in the HR tech space, was frustrated that ChatGPT never mentioned them. They had launched in 2024, had little press coverage, and the model simply did not know enough about them. We focused on Perplexity and Google AI Overviews first, where live search gave us a faster path, while building the wider presence that future ChatGPT versions would learn from.</p>

<h2 id="let-ai-search-crawlers-in">Can AI Search Engines Reach Your Site?</h2>

<p>This is the first thing I check, because a blocked crawler cancels every other tactic.</p>

<p><strong>Allow the search crawlers in robots.txt.</strong> OpenAI runs several bots. <a href="https://developers.openai.com/api/docs/bots">OpenAI's crawler documentation</a> says OAI-SearchBot is the one that decides whether your site can be shown in ChatGPT search answers, and that sites which block it will not be shown there. GPTBot is a separate bot for model training, and blocking it does not remove you from search. Perplexity's <a href="https://docs.perplexity.ai/guides/bots">bot documentation</a> says PerplexityBot must be allowed for your site to appear in Perplexity results. Check that your robots.txt, firewall, or CDN bot settings do not block these by accident. Many sites block them through a default "block AI bots" setting without knowing it.</p>

<p><strong>Get indexed by Bing, not just Google.</strong> Add your site to Bing Webmaster Tools (you can import it from Google Search Console in a few clicks), submit your sitemap, and check that your key pages are indexed. Set up IndexNow so Bing hears about new and updated pages quickly. Many sites I audit are well indexed in Google and patchy in Bing.</p>

<p><strong>Make pages readable without JavaScript.</strong> Some AI crawlers do not run JavaScript well. If your main content only appears after scripts run, the crawler may see an empty page. Server-rendered or static HTML is safest.</p>

<p>My <a href="/geo-checklist.html">GEO checklist</a> covers these access checks step by step.</p>

<h2 id="building-entity-authority">Make Your Business Easy to Identify</h2>

<p>AI tools need to be sure that all the mentions they find refer to the same business. The clearer and more consistent your details are, the more confident they can be.</p>

<p><strong>Use the same name and details everywhere.</strong> Your business name, address, and phone number (NAP) should match character for character on your website, Google Business Profile, LinkedIn, directories, and review sites. If one profile says "Acme Digital" and another says "Acme Digital Growth Ltd", a model may treat them as two businesses. I audit every client's brand mentions across at least twenty platforms and fix the differences. It is tedious work, and it is the base for everything else.</p>

<p><strong>Earn mentions on independent sites.</strong> A mention on a respected industry site carries more weight than anything on your own blog. You do not need national press. Industry publications, local news, trade associations, and established niche blogs all count. I have seen businesses start getting AI mentions after being featured in just three or four mid-tier publications, as long as those publications were relevant to their industry.</p>

<p><strong>Complete your profiles.</strong> Fill in LinkedIn, Crunchbase, industry directories, and professional association listings in full. Each is an independent source that confirms what you do. For local businesses, <a href="/blog/google-my-business-optimization.html">Google Business Profile</a> matters most, because Google uses it for local results.</p>

<p><strong>Collect genuine reviews.</strong> Reviews on Google, G2, Capterra, Trustpilot, or your industry's review site give AI tools more evidence that you are real and what you are good at. When someone asks for the best option in a category, a business with a steady record of genuine reviews has more to show than one with none.</p>

<h2 id="creating-citation-worthy-content">What Content Gets Cited?</h2>

<p>Not every page gets cited. From tracking which pages earn AI citations, these patterns hold.</p>

<p><strong>Original data.</strong> Pages with your own numbers, survey results, or case studies get cited more than general overviews, because no one else has the data. When I published an article with original data about SEO trends in the Indian market, based on auditing 50 client websites, it earned citations from both Perplexity and Google AI Overviews within weeks.</p>

<p><strong>Direct answers.</strong> Put the answer in the first sentence of a section, then explain. A section titled "How much does a website audit cost?" should open with a price range and what drives it, not three paragraphs of background. That first sentence is what an AI tool is most likely to lift.</p>

<p><strong>Named methods.</strong> If you have a named process, use the name the same way every time. I call my GEO audit approach the "Entity-Content-Signal" framework and use that name consistently. Over time, this helps tools connect the method with my name.</p>

<p><strong>Honest comparisons.</strong> People ask AI tools comparison questions all the time ("Ahrefs vs Semrush for technical SEO"). Fair, detailed comparison pages in your niche make you a source for those answers.</p>

<p><strong>Clear structure.</strong> Use H2 and H3 headings that match the questions people ask. Use lists and tables for steps and comparisons. Mention your brand name where it fits naturally. This makes your pages easier to parse and quote. For how this fits the wider approach, see <a href="/blog/what-is-geo.html">what GEO is and how it works</a>.</p>

<h2 id="wikipedia-and-wikidata-presence">Wikipedia and Wikidata</h2>

<p>Wikipedia and Wikidata appear in the training data of most major models and are common sources for facts about organizations. A presence there helps, but it is not where most businesses should start.</p>

<p><strong>Wikipedia is hard.</strong> Wikipedia requires significant coverage in independent, reliable sources. Most small and medium businesses do not meet that bar, and articles that do not meet it get deleted. I have seen businesses pay editors to create articles, only to have them deleted within hours. Only consider it once the independent coverage already exists.</p>

<p><strong>Wikidata is easier.</strong> Wikidata is a structured database with a lower bar for inclusion. You can create an item with properties such as "instance of", "country", "official website", "founded by", and "inception", and back each one with a reference (your website, LinkedIn, or press coverage). Follow Wikidata's rules and keep it factual. I typically spend about two hours setting up a full Wikidata entry for a client, and in my experience the benefit starts to show in AI answers within weeks.</p>

<h2 id="structured-data-for-ai">Does Structured Data Help?</h2>

<p>Yes, as a way to state facts clearly, not as a shortcut. Google says no special schema is required for AI features. Still, <a href="/blog/schema-markup-guide.html">structured data</a> helps search engines confirm who you are, and the search results that AI tools draw on are built from those engines.</p>

<p><strong>Organization or LocalBusiness schema.</strong> On your homepage, include your name, description, address, contact details, logo, and a <code>sameAs</code> list linking every official profile (LinkedIn, Crunchbase, Google Business Profile, Wikidata). This ties your profiles together as one business.</p>

<p><strong>Person schema.</strong> For service businesses and consultants, add Person schema for key people with name, job title, employer, profiles, and links to their published work.</p>

<p><strong>Article and FAQ schema.</strong> Give every post Article schema with the author and dates. Keep a visible FAQ section where it helps readers, and mark it up with FAQPage schema. I do this on every significant content page I publish.</p>

<p>Keep the markup accurate and matched to what is on the page. Markup that claims things the page does not show does more harm than good.</p>

<h2 id="brand-mentions-across-the-web">Get Mentioned on Other Sites</h2>

<p>AI tools learn about a business from the whole web, not just its own site. Mentions without links still count, because the models read text, not only links.</p>

<p><strong>Digital PR.</strong> Write guest articles for industry publications, go on podcasts, and answer journalist requests on platforms such as Qwoted. I track brand mentions with Brand24 and Google Alerts, and I aim for at least four new authoritative mentions per month.</p>

<p><strong>Reddit, Quora, and forums.</strong> Community discussions show up often in AI answers and in the search results behind them. Answer real questions in your area with real experience. When I answer SEO questions on Quora, I mention my own methods only where they fit. Obvious self-promotion gets removed and hurts you.</p>

<p><strong>LinkedIn.</strong> Post regularly about your area of work under your own name. I publish at least three LinkedIn posts per week about SEO, GEO, and digital growth. Each one adds another public link between my name and those topics.</p>

<p><strong>Directories and listings.</strong> List your business on relevant directories: Clutch, G2, Crunchbase, trade associations, and local business listings. For a client in the legal tech space, we built listings on 35 directories over two months, and their recognition by AI tools measurably improved.</p>

<h2 id="content-freshness-signals">Keep Key Pages Up to Date</h2>

<p>Live search tools, Perplexity in particular, lean toward current pages. Pages with old figures or advice that no longer applies get passed over.</p>

<p><strong>Update, do not just re-date.</strong> I update my most important articles at least quarterly with real changes: new information, corrected details, and sections expanded from new experience. Each update gets a new <code>dateModified</code> in the Article schema and a visible "Updated" date. Changing the date without changing the content helps no one.</p>

<p><strong>Keep a steady pace.</strong> I publish at least two new articles per month and update four existing ones. For clients, I suggest at least one new article and two updates per month.</p>

<p><strong>Cover news in your field quickly.</strong> When something changes in your industry, a fast, clear write-up can get cited while few other sources exist. I keep a list of topics with outlines partly prepared, so I can publish within hours rather than days.</p>

<h2 id="monitoring-ai-mentions">How to Track Your AI Mentions</h2>

<p><strong>Manual testing.</strong> I keep a list of 30 to 50 questions my clients' customers would ask, and test them in ChatGPT, Perplexity, Gemini, and Copilot every month. I record whether the business is named, how it is described, which sources are cited, and which competitors appear instead. It takes about two hours a month, and it has shown me whole topics where competitors were being recommended that I had not covered at all.</p>

<p><strong>Perplexity sources.</strong> Perplexity is the easiest to track because it lists its sources. I check my target questions there weekly. When a competitor's page is cited for a question I should own, I study why.</p>

<p><strong>Tracking tools.</strong> Tools such as Otterly.ai and Profound track how a brand appears across AI tools over time. They are still maturing, but they save time. I use Otterly.ai for ongoing tracking and add manual spot checks.</p>

<p><strong>Search Console and analytics.</strong> Google <a href="https://developers.google.com/search/docs/appearance/ai-features">counts AI Overviews and AI Mode traffic</a> inside the normal Search Console Performance report, under the "Web" search type. A separate <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports">Generative AI performance report</a> (added June 2026) shows how often your pages appear in those features, as impressions only. In your analytics, watch referral traffic from chatgpt.com, perplexity.ai, and gemini.google.com.</p>

<h2 id="practical-step-by-step-strategy">The Step-by-Step Plan</h2>

<p>This is the order I follow when a client wants to be mentioned by AI tools. I have refined it over dozens of engagements.</p>

<p><strong>Weeks 1 to 2: audit.</strong> Test ten to twenty relevant questions in ChatGPT, Perplexity, Gemini, and Copilot. Record what appears and which competitors are named. Then audit the web presence: website, crawler access, Bing and Google indexing, profiles, directories, press mentions, reviews, and structured data.</p>

<p><strong>Weeks 3 to 4: fix the basics.</strong> Allow OAI-SearchBot and PerplexityBot. Set up Bing Webmaster Tools and IndexNow. Make the business name and details consistent everywhere. Add or fix Organization, Person, and Article schema. Create or update the Wikidata item. I also add an <a href="/blog/llms-txt-ai-optimization.html">llms.txt file</a>, but only because it is cheap; it is not a ranking or citation factor.</p>

<p><strong>Months 2 to 3: content.</strong> Pick the twenty questions where the client should appear but does not. For each, create or rewrite a page that answers it directly, with real examples, specific details, clear structure, and an FAQ section where it fits.</p>

<p><strong>Months 3 to 4: mentions.</strong> Guest posts, podcasts, expert quotes for journalists, directory listings, and a steady flow of customer reviews.</p>

<p><strong>Months 4 to 6: measure and adjust.</strong> Run the monthly tests. Where mentions appear, do more of what worked. Where they do not, find out whether the gap is content, mentions, or access. By month six, most clients see measurable progress in AI visibility.</p>

<p>The work builds on itself. Each good page, mention, and listing adds to the last. I have seen clients go from zero AI mentions to being the first recommendation for their main questions within eight months using this process. If you want this done for your business, see my <a href="/services/geo.html">GEO services</a>.</p>

<h2 id="common-mistakes-to-avoid">Common Mistakes That Prevent AI Mentions</h2>

<p>Over the past eighteen months of GEO work, these are the mistakes I see most.</p>

<p><strong>Blocking the crawlers by accident.</strong> A firewall rule or a "block AI bots" setting can keep OAI-SearchBot and PerplexityBot out. Check before you do anything else.</p>

<p><strong>Ignoring Bing.</strong> A site that is only indexed well in Google is harder for ChatGPT to find.</p>

<p><strong>Only working on your own site.</strong> I have seen businesses with excellent content that never get named, because nothing outside their own site confirms who they are: no reviews, no press, thin directory listings.</p>

<p><strong>Inconsistent details.</strong> I recently audited a company that used four different versions of its business name across the web. The AI tools treated them as separate businesses. Fixing this is boring, and it works.</p>

<p><strong>Sales copy instead of answers.</strong> If every page is a sales pitch, there is nothing for an AI tool to cite. Add pages that answer your customers' real questions.</p>

<p><strong>Expecting fast results.</strong> I have had clients stop after four weeks because "ChatGPT still does not mention us." Indexing, mentions, and model updates take months. Plan for at least six months.</p>

<h2 id="industry-specific-considerations">Notes by Business Type</h2>

<p><strong>Local service businesses.</strong> For plumbers, dentists, lawyers, and other local providers, Google Business Profile, local reviews, and consistent local listings matter most. My <a href="/blog/geo-for-local-business.html">guide to GEO for local businesses</a> covers this in detail.</p>

<p><strong>SaaS and software.</strong> Review sites such as G2, Capterra, and TrustRadius are frequent sources when AI tools recommend software. Add comparison pages, clear documentation, and a presence on Product Hunt and GitHub where relevant.</p>

<p><strong>E-commerce.</strong> Product reviews, clear specifications, and Product schema with offers and reviews help. Buying guides and comparison pages give AI tools something to cite for "which should I buy" questions.</p>

<p><strong>Professional services.</strong> For consultants, agencies, and freelancers, the person matters as much as the company. Build the individual's profile through published work, talks, LinkedIn, and professional listings. My own AI mentions come as much from my personal profile as from my business.</p>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> AI tools name businesses they can reach, understand, and confirm. Let OAI-SearchBot and PerplexityBot in, get indexed in Bing as well as Google, keep your details consistent, publish pages that answer real questions, and earn mentions on other sites. Then test monthly and adjust. Start with the <a href="/geo-checklist.html">GEO checklist</a>, or <a href="/contact.html">get in touch</a> if you want help.
</div>
</div>
