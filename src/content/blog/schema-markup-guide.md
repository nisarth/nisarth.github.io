---
title: 'Schema Markup: A Practical Guide to Structured Data for SEO'
description: 'What schema markup is, which rich results Google still shows, how to write and test JSON-LD, and common mistakes now that FAQ and HowTo results are gone.'
heading: 'Schema Markup: A Practical Guide to Structured Data for SEO'
category: 'SEO'
categorySlug: 'seo'
published: 2026-01-08
modified: 2026-12-01
readingTime: '6 min read'
excerpt: 'Which structured data types still earn rich results, how to write and test JSON-LD, and the mistakes that get markup ignored.'
emoji: '📋'
displayDate: 'January 8, 2026'
related:
  - 'technical-seo-audit-checklist-2026'
  - 'faq-schema-optimization'
  - 'entity-seo-knowledge-graph'
speakable:
  - '.article-intro'
toc:
  - id: 'what-is-schema-markup'
    text: 'What is schema markup and how does it work?'
  - id: 'essential-schema-types'
    text: 'Schema types most sites need'
  - id: 'advanced-schema-types'
    text: 'Schema types for specific pages'
  - id: 'json-ld-implementation'
    text: 'How to write JSON-LD'
  - id: 'testing-and-validation'
    text: 'How to test your schema'
  - id: 'common-mistakes'
    text: 'Common schema mistakes'
  - id: 'schema-for-voice-search'
    text: 'Does schema help with AI search?'
  - id: 'implementation-workflow'
    text: 'My schema workflow'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'Does schema markup directly improve search rankings?'
    a: 'No. Google says structured data is not a ranking factor in itself. It helps Google understand the page and can make it eligible for rich results such as review stars, product prices, or event details. Those can make a listing more useful and earn more clicks, but Google does not promise to show them.'
  - q: 'Which schema format should I use: JSON-LD, Microdata, or RDFa?'
    a: 'Use JSON-LD. Google recommends it where your setup allows. It sits in its own script tag, apart from your HTML, so you can change it without touching the page layout. Microdata and RDFa are attributes inside your HTML and break more easily when the design changes.'
  - q: 'How do I test if my schema markup is working correctly?'
    a: 'Use Google''s Rich Results Test to see which rich results a page is eligible for and any errors. Use the Schema Markup Validator at validator.schema.org to check the markup against the full Schema.org vocabulary. After launch, watch the rich result reports in Google Search Console.'
  - q: 'Is FAQ schema still worth adding?'
    a: 'Not for rich results. Google limited FAQ rich results to well-known government and health sites in 2023 and stopped showing them in Search in May 2026. FAQPage markup is still valid Schema.org, and it does no harm if it matches the visible FAQ, but do not expect a change in how your listing looks.'
  - q: 'How much schema markup should I add to a single page?'
    a: 'Add every type that truly describes the page. A blog post can have Article, BreadcrumbList, and Person markup together. Every marked-up fact must be visible on the page. Markup that describes things the page does not show breaks Google''s guidelines and can lead to a manual action.'
---

<p class="article-intro"><strong>Schema markup</strong> is code, usually JSON-LD, that describes a page in a fixed vocabulary from Schema.org, so search engines know it is an article, a product, a business, or an event. It can make a page eligible for rich results in Google, such as review stars, prices, or event dates. It does not guarantee them, and it does not raise rankings by itself. As of December 2026, Google no longer shows FAQ or HowTo rich results, so the useful types have changed.</p>

<p>To create Organization, LocalBusiness, or Person markup without writing code, use the free <a href="/tools/schema-generator.html">schema generator</a>, then check the result with the Schema Markup Validator.</p>

<p>I add schema to almost every client site I work on. This guide covers which types matter now, how to write and test JSON-LD, and the mistakes I see most. For how structured data fits with the rest of SEO, see the <a href="/guides/seo.html">SEO guide</a>.</p>

<h2 id="what-is-schema-markup">What is schema markup and how does it work?</h2>

<p>Schema.org is a shared vocabulary started by Google, Bing, Yahoo, and Yandex. It defines types (Article, Product, LocalBusiness, Event) and their properties (name, price, address, startDate). Instead of leaving Google to guess that a page is a restaurant with certain opening hours, you state those facts in a format it reads directly.</p>

<p><strong>Three formats.</strong> JSON-LD, Microdata, and RDFa. Google recommends JSON-LD (<a href="https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data">Google's introduction to structured data</a>). It lives in a <code>&lt;script type="application/ld+json"&gt;</code> tag, apart from your HTML. Microdata and RDFa sit inside HTML elements, and I have seen many redesigns wipe them out because the developer did not know what those attributes were for.</p>

<p><strong>Rich results.</strong> Some types make a page eligible for a richer listing. Google decides whether to show it, and its <a href="https://developers.google.com/search/docs/appearance/structured-data/sd-policies">structured data guidelines</a> say plainly that valid markup does not guarantee a rich result.</p>

<p><strong>What Google supports now.</strong> As of December 2026, Google's <a href="https://developers.google.com/search/docs/appearance/structured-data/search-gallery">search gallery</a> lists: Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&amp;A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&amp;A, Recipe, Review snippet, Software app, Speakable, Subscription and paywalled content, Vacation rental, and Video. Check the gallery before you build, because Google retires features from time to time.</p>

<p><strong>What Google removed.</strong> HowTo rich results were dropped on mobile and then desktop in 2023. FAQ rich results were limited to well-known government and health sites in 2023 (<a href="https://developers.google.com/search/blog/2023/08/howto-faq-changes">Google announcement</a>), and Google stopped showing them in Search from May 2026 (<a href="https://developers.google.com/search/docs/appearance/structured-data/faqpage">FAQ documentation note</a>). In 2025 Google also phased out several smaller types, including Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing, and Book Actions (<a href="https://developers.google.com/search/blog/2025/06/simplifying-search-results">Google, June 2025</a>).</p>

<h2 id="essential-schema-types">Schema types most sites need</h2>

<p><strong>BreadcrumbList.</strong> Describes the path from the homepage to the page, for example Home &gt; Blog &gt; Schema Markup Guide. Google shows breadcrumbs in desktop results. Since January 2025, mobile results show only the domain.</p>

<p><strong>Article or BlogPosting.</strong> For posts and guides. Key properties: <code>headline</code>, <code>author</code>, <code>datePublished</code>, <code>dateModified</code>, <code>image</code>. Change <code>dateModified</code> only for real updates, not typo fixes.</p>

<p><strong>Organization or LocalBusiness.</strong> On the homepage, name the business, logo, contact details, and social profiles. A business with a physical location should use LocalBusiness or a more specific subtype (Restaurant, Dentist, LegalService) with address, opening hours, and service area. For my local clients, this markup is a standard part of the work alongside the Google Business Profile, which matters more for local results (see my <a href="/blog/local-seo-guide.html">local SEO guide</a>).</p>

<p><strong>Person.</strong> For author and about pages: name, job title, profiles, and a short description. I link each Article's <code>author</code> to a Person on my <a href="/about.html">about page</a>, so content and author connect clearly.</p>

<h2 id="advanced-schema-types">Schema types for specific pages</h2>

<p><strong>Product and Offer.</strong> Every product page in a shop. Include name, image, description, brand, SKU, and an Offer with <code>price</code>, <code>priceCurrency</code> (for example USD), and <code>availability</code> using Schema.org values such as <code>InStock</code> or <code>OutOfStock</code>. This can show price, stock, and ratings in results.</p>

<p><strong>Review and AggregateRating.</strong> Power review stars. Since 2019, Google does not show review stars for "self-serving" reviews, where a business marks up reviews of itself on its own site (<a href="https://developers.google.com/search/blog/2019/09/making-review-rich-results-more-helpful">Google announcement</a>). Product reviews in a shop are still eligible.</p>

<p><strong>Event.</strong> For webinars, workshops, and meetups: <code>name</code>, <code>startDate</code>, <code>endDate</code>, <code>location</code> (physical or online), and <code>offers</code>.</p>

<p><strong>Service.</strong> Describes what a business offers: <code>serviceType</code>, <code>provider</code>, <code>areaServed</code>. It does not produce a rich result, but it states your services clearly.</p>

<p><strong>FAQPage and HowTo.</strong> Still valid Schema.org types, but no longer rich results in Google. If they already match visible content, they do no harm. Do not add them expecting a change in your listing.</p>

<h2 id="json-ld-implementation">How to write JSON-LD</h2>

<p><strong>Basic structure.</strong> Each block has <code>"@context": "https://schema.org"</code> and an <code>@type</code>, then the properties for that type. A property can be text, a number, or another object. An Article's <code>author</code>, for example, is a Person object with a <code>name</code> and <code>url</code>.</p>

<p><strong>Linking with @id.</strong> Give an entity an ID, such as <code>"@id": "https://example.com/about#person"</code>, and point to it from elsewhere with <code>"author": {"@id": "https://example.com/about#person"}</code>. This avoids repeating details and links your entities together.</p>

<p><strong>One block or several.</strong> You can use several script tags (one per type) or a single block with a <code>@graph</code> array. Both work. I prefer one block per type because it is easier to debug.</p>

<p><strong>Static or generated.</strong> Hard-code it in templates for pages that rarely change. Generate it from your CMS or database for products, events, and posts. WordPress plugins such as Rank Math and Yoast do this, Shopify themes include Product markup, and frameworks such as Next.js or Astro can build it from page data.</p>

<p><strong>Placement.</strong> Google reads JSON-LD in the <code>&lt;head&gt;</code> or <code>&lt;body&gt;</code>. I keep it in the head for tidiness.</p>

<h2 id="testing-and-validation">How to test your schema</h2>

<ul>
<li><strong><a href="https://search.google.com/test/rich-results">Rich Results Test</a>:</strong> shows which Google rich results a page is eligible for, with errors (which block them) and warnings. It renders JavaScript like Googlebot.</li>
<li><strong><a href="https://validator.schema.org/">Schema Markup Validator</a>:</strong> checks against the full Schema.org vocabulary, including types Google does not use.</li>
<li><strong>Search Console rich result reports:</strong> after launch, these show errors and valid items across the site. They are the fastest way to spot a template change that breaks markup on many pages at once. I check them weekly for client sites and have caught several template-level problems this way.</li>
</ul>

<h2 id="common-mistakes">Common schema mistakes</h2>

<p><strong>Markup that does not match the page.</strong> The most serious one, and it can lead to a manual action. I once audited a site where FAQ markup had been copied from another page: the markup described web design questions on a page about logo design. Check every block against what users see.</p>

<p><strong>Missing required properties.</strong> Each rich result has required and recommended properties listed in Google's docs. A Product without a price will not show a price. I keep a checklist of required properties per type.</p>

<p><strong>Wrong date format.</strong> Use ISO 8601: <code>2026-12-01</code>, or <code>2026-12-01T09:00:00+00:00</code> with a time. Not "December 1, 2026" or "01/12/2026".</p>

<p><strong>Self-serving reviews.</strong> Do not add AggregateRating to testimonials about your own business on your own site to try for stars.</p>

<p><strong>Irrelevant types.</strong> Event markup on pages with no event, or Recipe on a non-recipe page, breaks Google's guidelines and can cost the site its rich result eligibility.</p>

<p><strong>Stale markup.</strong> When prices, hours, or content change, update the markup too. I make a markup check part of every content update.</p>

<h2 id="schema-for-voice-search">Does schema help with AI search?</h2>

<p>Google says you do not need special markup to appear in AI Overviews or AI Mode (<a href="https://developers.google.com/search/docs/appearance/ai-features">Google's AI features guide</a>). Structured data still helps any system read your page correctly, and it should match the visible text.</p>

<p><strong>Entities.</strong> Organization, Person, and <a href="/blog/entity-seo-knowledge-graph.html">entity markup</a> linked with <code>@id</code> (Organization to founder, Article to author and publisher) give a consistent picture of who you are. This supports how search engines and AI tools understand your brand, but there is no guarantee it leads to citations.</p>

<p><strong>Speakable.</strong> Marks the parts of a page suited to text-to-speech. Google lists it as a beta feature for news publishers. I add it to intros on content pages because it costs little, but most sites will see no visible effect.</p>

<h2 id="implementation-workflow">My schema workflow</h2>

<ol>
<li><strong>List page types.</strong> Homepage, service pages, posts, products, about, contact. Each type gets a fixed set of schema.</li>
<li><strong>Add it at template level.</strong> The post template outputs Article and BreadcrumbList from the post data; the product template outputs Product and BreadcrumbList. New pages get correct markup automatically.</li>
<li><strong>Add page-specific details by hand.</strong> Event details or anything not in the CMS fields.</li>
<li><strong>Test before launch.</strong> Rich Results Test and Schema Markup Validator, plus a side-by-side check against the visible page. This takes me five to ten minutes per page.</li>
<li><strong>Monitor.</strong> Weekly checks of the Search Console reports, retests after big content changes, and template updates when Google changes its features.</li>
</ol>

<p>For where schema sits in a full site check, see my <a href="/blog/technical-seo-audit-checklist-2026.html">technical SEO audit guide</a>.</p>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> Schema markup is low risk when it is accurate. Start with Organization or LocalBusiness, BreadcrumbList, Article, and Person, then add Product, Review, or Event where they fit. Skip FAQ and HowTo if you are chasing rich results, because Google no longer shows them. Test with Google's tools, watch Search Console, and keep the markup in step with the page. If you want this set up for your site, see my <a href="/services/seo.html">SEO service</a>.
</div>
</div>
