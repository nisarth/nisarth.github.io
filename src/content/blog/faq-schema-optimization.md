---
title: 'FAQ Schema and People Also Ask: What Still Works'
description: 'An honest guide to FAQ schema and People Also Ask. Google stopped showing FAQ rich results in May 2026, but clear Q&A content and FAQPage markup still help machines read your answers. Learn how to write, mark up, and test them.'
heading: 'FAQ Schema and People Also Ask: What Still Works'
category: 'AEO'
categorySlug: 'aeo'
published: 2026-04-10
modified: 2026-12-01
readingTime: '8 min read'
excerpt: 'Google no longer shows FAQ rich results. Here is what FAQ sections and FAQPage markup still do, and how to earn People Also Ask placements.'
emoji: '❓'
displayDate: 'April 10, 2026'
related:
  - 'featured-snippets-guide'
  - 'schema-markup-guide'
  - 'what-is-aeo'
speakable:
  - '.article-intro'
toc:
  - id: 'understanding-faq-schema-in-2026'
    text: 'What does FAQ schema do now?'
  - id: 'implementing-faq-schema-correctly'
    text: 'How to add FAQ schema correctly'
  - id: 'paa-box-optimization'
    text: 'How do you get into People Also Ask?'
  - id: 'mining-paa-for-content-ideas'
    text: 'Using People Also Ask for content ideas'
  - id: 'faq-page-vs-inline-faqs'
    text: 'FAQ page or FAQs on each page?'
  - id: 'answer-formatting-best-practices'
    text: 'How to write good FAQ answers'
  - id: 'testing-with-rich-results-test'
    text: 'How to test and validate FAQ markup'
  - id: 'monitoring-faq-rich-results'
    text: 'How to measure FAQ and PAA results'
  - id: 'common-implementation-mistakes'
    text: 'Common mistakes to avoid'
  - id: 'integrating-faq-with-broader-aeo-strategy'
    text: 'How FAQs fit into AEO'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'Does FAQ schema still work?'
    a: 'It depends on what you want from it. Google stopped showing FAQ rich results for all sites from 7 May 2026, after limiting them to government and health sites in 2023. FAQ markup will not change how any search result looks. It is still valid structured data that helps machines read your questions and answers, and a clear visible FAQ section still helps readers. Do not add it expecting a rich result.'
  - q: 'How many FAQ questions should I include per page?'
    a: 'I usually add five to eight questions per page. Fewer often does not cover enough, and more than ten can make the section feel padded. Each question should be one real people ask about that page''s topic. Quality matters more than count.'
  - q: 'What about HowTo schema?'
    a: 'Google stopped showing HowTo rich results in 2023. You can still write step-by-step content with numbered headings and HTML lists, which helps readers and featured snippets, but HowTo markup will not change how your result looks in Google.'
  - q: 'Can FAQ schema help with People Also Ask?'
    a: 'Not directly. Google picks People Also Ask answers from page content, based on relevance and answer quality, not from FAQ markup. In my experience, the way you write and format the answer matters far more. A clear answer without markup will beat a weak answer with perfect markup.'
  - q: 'Should I put FAQs on every page of my website?'
    a: 'No. Add FAQ sections only where real questions exist, such as service pages, product pages, and in-depth guides. Adding them everywhere adds thin content. On a typical site, I add FAQs to about fifteen to twenty-five percent of pages.'
---

<p class="article-intro">FAQ schema no longer gets any website a rich result in Google. Google limited FAQ rich results to government and health sites in 2023 and stopped showing them altogether from 7 May 2026. What still works is clear question-and-answer content: it helps readers, it can win People Also Ask and featured snippet spots, and FAQPage markup helps machines read your Q&amp;A. This guide covers how to do that without promising results Google no longer gives.</p>

<p>I have spent the last two years testing FAQ sections and People Also Ask (PAA) work for clients, from local service businesses here in Ahmedabad to SaaS companies selling worldwide. This post is part of my <a href="/services/aeo.html">answer engine optimization</a> work. For the wider picture, see my <a href="/guides/aeo.html">AEO guide</a>.</p>

<h2 id="understanding-faq-schema-in-2026">What does FAQ schema do now?</h2>

<p>FAQ schema (FAQPage structured data) is a type of <a href="/blog/schema-markup-guide.html">schema markup</a> that tells search engines a page has a list of questions with answers. Until May 2026, Google could show these questions as expandable rows under a listing. It no longer does.</p>

<p><strong>The August 2023 change.</strong> Before August 2023, almost any site could get FAQ rich results. Many sites added thin FAQs to every page to get them. Google then limited FAQ rich results to "well-known, authoritative government and health websites" and stopped showing HowTo rich results (<a href="https://developers.google.com/search/blog/2023/08/howto-faq-changes">Google Search Central announcement</a>). </p>

<p><strong>The May 2026 change.</strong> Google then stopped showing FAQ rich results for every site from 7 May 2026, and in June 2026 it removed the FAQ rich result documentation, the FAQ report in Search Console, and FAQ support in the Rich Results Test (<a href="https://developers.google.com/search/updates">Search Central changelog</a>). Google has said sites do not need to remove existing FAQPage markup.</p>

<p><strong>What it still does.</strong> FAQPage markup is still valid structured data. It gives machines a clean, labelled copy of your questions and answers. That can help search engines and other tools read the page. But be clear on the limits:</p>

<ul>
<li>It will not earn any site a rich result.</li>
<li>Google says there is no special markup needed to appear in AI Overviews or AI Mode (<a href="https://developers.google.com/search/docs/appearance/ai-features">Google AI features guide</a>). FAQ markup is not a shortcut into them.</li>
<li>The visible FAQ section is what helps readers, and it is what Google reads for PAA and snippets.</li>
</ul>

<p>I still add FAQPage markup on pages with a real FAQ section, because it is little effort and keeps the Q&amp;A tidy for machines. I do not tell clients it will bring rich results.</p>

<p><strong>Rules to follow.</strong> Google's guidelines say the questions and answers must be visible on the page, each answer must be complete, and the content must not be advertising. Breaking these rules can lead to a manual action.</p>

<h2 id="implementing-faq-schema-correctly">How to add FAQ schema correctly</h2>

<p>Use JSON-LD, the format Google recommends.</p>

<ul>
<li><strong>Structure.</strong> An <code>FAQPage</code> holds a <code>mainEntity</code> array of <code>Question</code> items. Each <code>Question</code> has a <code>name</code> and an <code>acceptedAnswer</code> of type <code>Answer</code> with a <code>text</code> field.</li>
<li><strong>Match the page.</strong> The markup must match the visible questions and answers. I write the visible FAQ first, then copy the same text into the JSON-LD.</li>
<li><strong>Simple HTML only in answers.</strong> Links, bold, lists, and paragraphs are fine in the answer text. Do not put HTML in the question name.</li>
<li><strong>Validate.</strong> Test with Google's Rich Results Test and the Schema Markup Validator at validator.schema.org. One missing comma breaks the whole block.</li>
</ul>

<h2 id="paa-box-optimization">How do you get into People Also Ask?</h2>

<p>People Also Ask is the box of related questions that expand to show a short answer and a link. It appears on many results pages, and you do not need FAQ markup to get in.</p>

<p><strong>How Google picks PAA answers.</strong> Google pulls them from page content, much like <a href="/blog/featured-snippets-guide.html">featured snippets</a>. Relevance, a clear answer, and page strength matter. Most answers come from pages that rank on page one or two, but I have seen pages ranking as low as position fifteen appear in PAA. That makes PAA a way to get seen before you reach page one.</p>

<p><strong>Format.</strong> Use the question as an H2 or H3, then a direct answer of about forty to sixty words that makes sense on its own. Add detail after it.</p>

<p><strong>Cover clusters, not single questions.</strong> When someone opens one PAA question, Google loads more related ones. So I build pages around groups of related questions. For a topic like "SEO pricing", I might cover "How much does SEO cost per month?", "Is SEO worth it for small businesses?", and "What is included in SEO services?", each in its own section. I have seen one page like this show up in PAA for seven or eight different queries.</p>

<p><strong>Check by hand.</strong> Semrush and Ahrefs show which tracked keywords have PAA boxes and whether you appear. I also search my top twenty target queries each week in a private window and note which questions show and who answers them.</p>

<h2 id="mining-paa-for-content-ideas">Using People Also Ask for content ideas</h2>

<p>Every PAA question is something real people ask, which makes the box a good research tool.</p>

<ul>
<li><strong>Dig a few levels.</strong> I search each main keyword, open every PAA question, and note the new ones that load. I usually collect twenty to forty questions from one seed keyword.</li>
<li><strong>Use tools.</strong> AlsoAsked shows PAA questions as a tree. AnswerThePublic adds questions from autocomplete. I check the results by hand.</li>
<li><strong>Pick the right ones.</strong> I rank questions by fit with the business, the search volume of the parent query, and how strong the current answer is. A weak or messy current answer is easier to beat.</li>
<li><strong>Group them.</strong> One article might answer eight to twelve related questions, each in its own section. This is the same idea as a <a href="/blog/content-silo-structure.html">content silo</a>, applied inside one page.</li>
</ul>

<h2 id="faq-page-vs-inline-faqs">FAQ page or FAQs on each page?</h2>

<p><strong>A central FAQ page</strong> works for general business questions: hours, free consultations, payment methods, and which areas you serve. These do not fit on any one topic page.</p>

<p><strong>FAQs on each page</strong> work for topic questions. A <a href="/blog/keyword-research-strategy.html">keyword research</a> article should have questions about keyword research. Google is more likely to use an answer from a page focused on that topic.</p>

<p><strong>Most sites need both.</strong> On a typical client site, that might mean FAQ sections on twenty or thirty pages, each with five to eight questions.</p>

<p><strong>Do not repeat questions.</strong> If two pages answer "What is SEO?", you send mixed signals. I keep a master list of every FAQ question on a client's site. When a question fits two pages, it goes on the best one and the other page links to it.</p>

<h2 id="answer-formatting-best-practices">How to write good FAQ answers</h2>

<p><strong>Length.</strong> For a visible FAQ answer, I aim for about eighty to one hundred and fifty words, around one hundred. That is long enough to be useful. For a PAA or snippet target, the first forty to sixty words should stand alone as the answer.</p>

<p><strong>Answer in the first sentence.</strong> Do not open with background or "it depends". If the question is "How much does SEO cost?", the first sentence should give your real price range. The rest adds detail.</p>

<p><strong>Be specific.</strong> "SEO takes time" helps nobody. Say what you have seen. For example: "In my experience with clients in Ahmedabad, local SEO campaigns often show results within six to eight weeks for moderately competitive terms." Specific answers build trust.</p>

<p><strong>Link where it helps.</strong> If an answer leads to a deeper topic, link to it, for example my <a href="/blog/technical-seo-audit-checklist-2026.html">technical SEO audit checklist</a>. I add at least one internal link for every three or four answers.</p>

<p><strong>No sales talk.</strong> Google's guidelines say FAQ content must not be advertising. "Why choose us?" is not a real question. Write to help, not to sell.</p>

<h2 id="testing-with-rich-results-test">How to test and validate FAQ markup</h2>

<p><strong>Before launch.</strong> Paste the code into the <a href="https://validator.schema.org/">Schema Markup Validator</a> to catch errors before the page goes live. Google's Rich Results Test no longer checks FAQ markup. The most common ones I find are missing commas between questions, unclosed quotes in answer text, and wrong property names.</p>

<p><strong>After launch.</strong> Test the live URL to make sure the markup still parses with the rest of the page. Then check the page in Search Console's URL Inspection tool.</p>

<p><strong>Common errors.</strong> Empty answer text, HTML in the question name, two conflicting FAQPage blocks on one page, and markup for questions that are not visible on the page.</p>

<h2 id="monitoring-faq-rich-results">How to measure FAQ and PAA results</h2>

<p><strong>Search Console.</strong> There is no FAQ search appearance to filter by any more. When Google still showed FAQ rich results, my data showed pages with active FAQ rich results got a fifteen to thirty percent higher CTR than the same pages without them. Now, focus on the queries and pages that gain impressions and clicks after you add a FAQ section.</p>

<p><strong>PAA tracking.</strong> In Semrush, I track target PAA keywords and note which questions my client appears for and which page Google uses.</p>

<p><strong>On-page results.</strong> I compare pages with FAQ sections against similar pages without them. In my data, pages with FAQ sections average twelve percent lower bounce rates. That comes from the visible answers, not the markup, which is the real case for writing good FAQs.</p>

<h2 id="common-implementation-mistakes">Common mistakes to avoid</h2>

<p>Over the past two years, I have audited FAQ setups on hundreds of websites. The same mistakes come up again and again.</p>

<ul>
<li><strong>Fake questions.</strong> "Why choose us?" is sales copy. Check each question has real search demand or shows up in PAA.</li>
<li><strong>FAQs on every page.</strong> Keep them to pages where real questions exist, often fifteen to twenty-five percent of a site.</li>
<li><strong>The same questions on many pages.</strong> Each question belongs on one page.</li>
<li><strong>Answers missing from the HTML.</strong> Collapsible accordions are fine if the full answer text is in the page HTML on load. Only the display should toggle.</li>
<li><strong>Markup for content that is not on the page.</strong> This is treated as spammy structured data and can lead to a manual action.</li>
<li><strong>Stale answers.</strong> I review FAQ content every quarter: update answers, remove old questions, and add new ones from fresh PAA research.</li>
<li><strong>Expecting rich results.</strong> Do not sell FAQ markup to a client as a way to get rich results. For most sites, it will not.</li>
</ul>

<h2 id="integrating-faq-with-broader-aeo-strategy">How FAQs fit into AEO</h2>

<p>FAQ sections are part of <a href="/blog/what-is-aeo.html">answer engine optimization</a>: making your content the clear answer that search features and AI tools show.</p>

<p><strong>Q&amp;A is the basic unit of answers.</strong> Search features and AI tools look for clear answers to clear questions. A well-written FAQ section gives them that.</p>

<p><strong>FAQs feed featured snippets.</strong> I have seen pages win featured snippets for questions that started as FAQ items and were later expanded into full sections. If Google keeps using one of your FAQ answers in PAA, that question may deserve its own H2.</p>

<p><strong>Voice answers.</strong> Short, direct answers are easy for voice assistants to read aloud. Speakable markup is a beta feature for news publishers in the US, so it is not something most sites need. Clear writing matters more. See my <a href="/blog/voice-search-optimization.html">voice search guide</a>.</p>

<p><strong>Make answers about you clear.</strong> FAQ answers can state plain facts about your business: what you do, where you are, and what you offer. Only state results you can back up.</p>

<p>For a step-by-step list, use my <a href="/aeo-checklist.html">AEO checklist</a>.</p>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> For most sites, FAQ markup will not bring rich results anymore. Clear, real questions with direct answers still help readers, still win People Also Ask and featured snippet spots, and still give machines clean Q&amp;A to read. Write the answers well, mark them up correctly, and do not promise more than Google gives. If you want help with your FAQ content, <a href="/contact.html">get in touch</a>.
</div>
</div>
