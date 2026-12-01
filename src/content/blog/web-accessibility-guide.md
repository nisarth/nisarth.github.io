---
title: 'Web Accessibility: Building Sites That Work for Everyone'
description: 'A practical guide to web accessibility: WCAG 2.2, the laws that point to it, semantic HTML, keyboard use, color contrast, forms, ARIA, and how to test.'
heading: 'Web Accessibility: Building Sites That Work for Everyone'
category: 'Web Development'
categorySlug: 'web-development'
published: 2026-04-10
modified: 2026-12-01
readingTime: '9 min read'
excerpt: 'WCAG 2.2 in practice: semantic HTML, keyboard navigation, color contrast, forms, ARIA, screen reader testing, and the laws that reference it.'
emoji: '♿'
displayDate: 'April 10, 2026'
related:
  - 'mobile-first-web-design'
  - 'core-web-vitals-guide'
  - 'image-seo-optimization'
speakable:
  - '.article-intro'
toc:
  - id: 'understanding-wcag-and-compliance-levels'
    text: 'What is WCAG and which level should you meet?'
  - id: 'semantic-html-the-foundation-of-accessibility'
    text: 'Why does semantic HTML matter most?'
  - id: 'keyboard-navigation'
    text: 'How do you support keyboard users?'
  - id: 'colour-contrast-and-visual-design'
    text: 'How much color contrast do you need?'
  - id: 'images-and-media-accessibility'
    text: 'How do you make images and video accessible?'
  - id: 'forms-and-interactive-elements'
    text: 'How do you build accessible forms?'
  - id: 'aria-when-and-how-to-use-it'
    text: 'When should you use ARIA?'
  - id: 'testing-methodology-and-tools'
    text: 'How do you test accessibility?'
  - id: 'accessibility-and-seo-the-overlap'
    text: 'How do accessibility and SEO overlap?'
  - id: 'building-accessibility-into-your-workflow'
    text: 'How do you build accessibility into your workflow?'
  - id: 'common-accessibility-mistakes-and-fixes'
    text: 'What are the most common mistakes?'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'What is WCAG and which level should I aim for?'
    a: 'WCAG (Web Content Accessibility Guidelines) is the W3C standard for web accessibility. It has three levels: A, AA, and AAA. WCAG 2.2 became a W3C Recommendation in October 2023 and is the current version. Most sites should aim for WCAG 2.2 Level AA. Laws often point to a specific version, for example the US ADA Title II rule uses WCAG 2.1 AA, and 2.2 AA covers 2.1 AA. Level AAA is stricter and not always possible for all content. This is general information, not legal advice.'
  - q: 'Does web accessibility affect SEO?'
    a: 'They overlap a lot. Semantic HTML and a clear heading order help both screen readers and crawlers understand a page. Alt text helps screen reader users and gives search engines context for images. Descriptive link text helps people who navigate by links and gives search engines useful anchor text. Fast, light pages help everyone. Fixing accessibility often improves SEO as a side effect.'
  - q: 'How do I test my website for accessibility?'
    a: 'Combine automated and manual checks. Tools such as axe DevTools, WAVE, and Lighthouse find many technical problems, like missing alt text, low contrast, and broken ARIA, but they cannot judge everything. Then use the site with only a keyboard, test with a screen reader such as NVDA or VoiceOver, and check that every control has a clear label. If you can, test with disabled users too.'
  - q: 'Are accessibility overlays and widgets effective?'
    a: 'No, and I advise against them. An overlay is a script that claims to fix accessibility automatically. It cannot fix missing semantic HTML, a broken heading order, or poor keyboard support, and it can get in the way of the assistive technology people already use. The reliable path is to build accessibility into the HTML, CSS, and JavaScript.'
  - q: 'How much does it cost to make a website accessible?'
    a: 'It depends on the size of the site and how far it is from WCAG AA. Building accessibility in from the start costs far less than fixing it later, because you avoid rework. For an existing site, an audit shows the scope before anyone can give a fair price.'
---

<p class="article-intro">Web accessibility means building websites that everyone can use, including people who use a keyboard instead of a mouse, rely on screen readers, have low vision or color blindness, or have motor or cognitive disabilities. The practical standard is WCAG 2.2 Level AA. The World Health Organization estimates that 1.3 billion people, or 16 percent of the global population, live with a significant disability (<a href="https://www.who.int/news-room/fact-sheets/detail/disability-and-health">WHO</a>). An inaccessible site shuts many of them out.</p>

<p>When I started building websites two and a half years ago, I treated accessibility as an afterthought. I would build the site, run Lighthouse, and fix what it flagged. That is not enough, because automated tools miss many real problems. My practice changed when I watched a screen reader user try to use a site I had built and saw how many barriers I had created without knowing. Since then I build accessibility into every stage. The sites are also faster, easier to use, better structured for SEO, and easier to maintain. If you want an accessible site built, see my <a href="/services/web-development.html">web development service</a>.</p>

<h2 id="understanding-wcag-and-compliance-levels">What is WCAG and which level should you meet?</h2>

<p>The Web Content Accessibility Guidelines (WCAG) are published by the World Wide Web Consortium (W3C). WCAG 2.2 became a W3C Recommendation on 5 October 2023 and added nine success criteria to WCAG 2.1 (<a href="https://www.w3.org/news/2023/web-content-accessibility-guidelines-wcag-2-2-is-a-w3c-recommendation/">W3C</a>). The current text is at <a href="https://www.w3.org/TR/WCAG22/">w3.org/TR/WCAG22</a>. A page that meets WCAG 2.2 also meets WCAG 2.1 and 2.0.</p>

<p>WCAG is built on four principles, known as POUR:</p>

<ul>
<li><strong>Perceivable.</strong> People can perceive the content: alt text for images, captions for audio, enough color contrast.</li>
<li><strong>Operable.</strong> Everything works with a keyboard, time limits can be adjusted, and nothing flashes in a way that can trigger seizures.</li>
<li><strong>Understandable.</strong> Text is readable, navigation is consistent, and errors explain how to fix them.</li>
<li><strong>Robust.</strong> Valid, semantic HTML that works with browsers and assistive technology.</li>
</ul>

<p>There are three levels. <strong>Level A</strong> is the minimum, such as alt text and keyboard access. <strong>Level AA</strong> adds requirements such as 4.5:1 contrast for normal text and visible focus. It is the level most laws point to and the one I build to. <strong>Level AAA</strong> is stricter and not always possible for every type of content, so I use its criteria where practical.</p>

<p><strong>What the laws say.</strong> Rules differ by country, so check what applies to you. Two examples:</p>

<ul>
<li><strong>European Union.</strong> The European Accessibility Act (Directive 2019/882) has applied since 28 June 2025. It covers certain products and services, including e-commerce and banking, placed on the EU market after that date. Microenterprises providing services are exempt (<a href="https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng">EUR-Lex</a>, <a href="https://commission.europa.eu/news-and-media/news/eu-becomes-more-accessible-all-2025-07-31_en">European Commission</a>).</li>
<li><strong>United States.</strong> The Department of Justice's ADA Title II rule, published in April 2024, sets WCAG 2.1 Level AA for the websites and mobile apps of state and local governments. The first compliance date was April 2026, but an interim final rule on 20 April 2026 moved the dates by one year: 26 April 2027 for governments serving 50,000 people or more, and 26 April 2028 for smaller ones and special districts (<a href="https://www.ada.gov/resources/2024-03-08-web-rule/">ADA.gov</a>).</li>
</ul>

<p>This is general information, not legal advice. Ask a lawyer about your own obligations.</p>

<h2 id="semantic-html-the-foundation-of-accessibility">Why does semantic HTML matter most?</h2>

<p>Assistive technology reads the meaning of your HTML. Use a <code>&lt;div&gt;</code> where a <code>&lt;button&gt;</code> belongs and that meaning is gone.</p>

<p><strong>Landmarks.</strong> <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;aside&gt;</code>, and <code>&lt;footer&gt;</code> give screen reader users a map of the page, so they can jump straight to the main content. I use them on every page.</p>

<p><strong>Heading order.</strong> Screen reader users often move through a page by its headings. Use one <code>&lt;h1&gt;</code> per page, <code>&lt;h2&gt;</code> for sections, <code>&lt;h3&gt;</code> for subsections, and do not skip levels. Choose the level by meaning and set the size with CSS.</p>

<p><strong>Buttons and links.</strong> Links go somewhere. Buttons do something, like open a menu or submit a form. A <code>&lt;div&gt;</code> with a click handler is not focusable, is not announced as a control, and does not respond to the keyboard. Use the right element and most of these problems disappear.</p>

<p><strong>Real lists.</strong> Use <code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code>, or <code>&lt;dl&gt;</code>. Screen readers announce a list and how many items it has.</p>

<h2 id="keyboard-navigation">How do you support keyboard users?</h2>

<p>Some people cannot use a mouse because of motor impairments, some use devices that act like a keyboard, and some just prefer keys. Everything must work with the keyboard alone.</p>

<p><strong>Tab order.</strong> Tab should move through controls in the same order as the visual layout. It follows the DOM order, so problems appear when CSS reorders things visually (Flexbox <code>order</code>, Grid placement, absolute positioning). Tab through every page to check.</p>

<p><strong>Visible focus.</strong> Each focused element needs a clear indicator. I use <code>:focus-visible</code> with a strong outline, such as <code>outline: 3px solid var(--accent-primary); outline-offset: 2px;</code>. Never remove the outline without a visible replacement. WCAG 2.2 also requires that a focused element is not completely hidden by sticky headers or banners.</p>

<p><strong>Skip links.</strong> Make the first focusable element a "Skip to content" link. It can stay visually hidden until focused.</p>

<p><strong>Focus in modals.</strong> When a modal opens, move focus into it and keep Tab inside it. When it closes, return focus to the control that opened it. The native <code>&lt;dialog&gt;</code> element with <code>showModal()</code> handles much of this for you.</p>

<h2 id="colour-contrast-and-visual-design">How much color contrast do you need?</h2>

<p>Contrast failures are among the most common problems, and among the easiest to fix.</p>

<p><strong>Ratios.</strong> WCAG AA needs at least 4.5:1 for normal text and 3:1 for large text (18 point, or 14 point bold, and larger). Common failures are light gray text on white, colored text on colored backgrounds, and placeholder text. I check every text and background pair with the WebAIM Contrast Checker and treat 4.5:1 as a hard rule.</p>

<p><strong>Do not use color alone.</strong> An error should have an icon and text, not just a red border. Charts need labels or patterns. Links in body text should be underlined. About 1 in 12 men (8 percent) and 1 in 200 women have color vision deficiency (<a href="https://www.colourblindawareness.org/colour-blindness/">Colour Blind Awareness</a>).</p>

<p><strong>Dark mode.</strong> If you offer one, check contrast, icons, and focus outlines in both themes. A pair that passes in light mode can fail in dark mode.</p>

<p><strong>Text over images.</strong> Contrast changes across a photo. Put a semi-transparent overlay behind the text so it passes against the lightest or darkest part of the image.</p>

<h2 id="images-and-media-accessibility">How do you make images and video accessible?</h2>

<p><strong>Alt text.</strong> Describe what the image communicates, not only what it shows. "Team celebrating the launch of the Acme redesign" beats "people smiling." Decorative images get an empty <code>alt=""</code> so screen readers skip them. Never leave out the attribute, or some screen readers read the file name. The <a href="/blog/image-seo-optimization.html">image SEO guide</a> covers alt text from the search side.</p>

<p><strong>Charts and diagrams.</strong> Give a short alt summary, such as "Bar chart of quarterly revenue, Q1 to Q4," and put the actual numbers in nearby text or a table. You can link the two with <code>aria-describedby</code>.</p>

<p><strong>Captions and transcripts.</strong> Videos need accurate captions. Auto-captions are a starting point, so review and fix them. Audio-only content needs a transcript. For tutorials and demos, I also add a full text transcript.</p>

<p><strong>Audio description.</strong> If a video shows important information only visually, WCAG AA expects audio description for prerecorded video. At least make sure anything shown on screen is also said aloud or written nearby.</p>

<h2 id="forms-and-interactive-elements">How do you build accessible forms?</h2>

<p>An inaccessible form is one some people cannot complete, so you lose people who wanted to contact you or buy.</p>

<p><strong>Label every input.</strong> Use a visible <code>&lt;label&gt;</code> tied to the input with <code>for</code> and <code>id</code>. Placeholder text is not a label: it disappears when typing starts and often has low contrast.</p>

<p><strong>Clear errors.</strong> Show the error next to the field, say how to fix it, use an icon as well as color, and announce it with <code>role="alert"</code> or a live region. Move focus to the first field with an error.</p>

<p><strong>Required fields.</strong> Show "Required" or an asterisk with an explanation, and add the <code>required</code> attribute so screen readers announce it.</p>

<p><strong>Do not make people retype.</strong> WCAG 2.2 adds a rule against asking for the same information twice in one process, and limits login steps that rely on memory tests or puzzles. Allow autofill and password managers.</p>

<p><strong>Custom widgets.</strong> Tabs, accordions, date pickers, and toggles should follow the patterns in the <a href="https://www.w3.org/WAI/ARIA/apg/">WAI-ARIA Authoring Practices Guide</a>. For example, tabs use <code>role="tablist"</code>, <code>role="tab"</code>, and <code>role="tabpanel"</code>, with arrow keys to move between tabs.</p>

<h2 id="aria-when-and-how-to-use-it">When should you use ARIA?</h2>

<p>ARIA adds accessibility information to HTML. The first rule is: do not use ARIA if a native HTML element does the job. A <code>&lt;button&gt;</code> already has the button role.</p>

<p><strong>When it is needed.</strong> Custom widgets with no native element, state changes such as <code>aria-expanded</code> on an accordion button, <code>aria-label</code> on icon-only buttons, <code>aria-describedby</code> for help text, and live regions for content that updates.</p>

<p><strong>Common mistakes.</strong> Adding <code>role="navigation"</code> to a <code>&lt;nav&gt;</code> is redundant. Adding <code>role="button"</code> to a <code>&lt;div&gt;</code> makes it sound like a button but does not make it focusable or work with Enter and Space. You would also need <code>tabindex="0"</code> and key handlers, so use a real <code>&lt;button&gt;</code>.</p>

<p><strong>Live regions.</strong> <code>aria-live="polite"</code> announces an update when the user pauses. <code>aria-live="assertive"</code> interrupts. I use polite for most updates and assertive only for urgent messages such as errors.</p>

<h2 id="testing-methodology-and-tools">How do you test accessibility?</h2>

<p>No single method finds everything. Use automated scans, manual checks, and assistive technology together.</p>

<p><strong>Automated tools.</strong> I run axe DevTools on every page during development and include axe-core in CI to catch regressions. WAVE shows problems directly on the page. Lighthouse gives a quick score but checks less than axe. I use all three because each catches slightly different issues. A perfect automated score does not mean a site is accessible.</p>

<p><strong>Keyboard testing.</strong> I tab through every page and check focus order, visible focus, modals, skip links, and that everything works without a mouse. It takes about 5 to 10 minutes per page and finds issues tools miss.</p>

<p><strong>Screen readers.</strong> I test with NVDA (free, Windows) and VoiceOver (macOS and iOS), ideally without looking at the screen. This finds missing context, such as an "Add to cart" button that does not say which product, a confusing reading order, and unlabeled controls.</p>

<p><strong>Testing with disabled users.</strong> Watching people who use assistive technology every day is the best test. For client projects where accessibility was critical, I have worked with accessibility-focused user testing services. The findings always surprised me: users worked around some issues and were fully blocked by others that seemed minor.</p>

<h2 id="accessibility-and-seo-the-overlap">How do accessibility and SEO overlap?</h2>

<p><strong>Semantic HTML.</strong> Screen readers and search engines both use headings to understand a page. Clear <code>&lt;h2&gt;</code> sections help both.</p>

<p><strong>Alt text.</strong> It makes images usable for screen reader users and gives search engines context. Write for people first.</p>

<p><strong>Speed.</strong> Light pages help people on older devices and with assistive technology, and they help <a href="/blog/core-web-vitals-guide.html">Core Web Vitals</a>.</p>

<p><strong>Link text.</strong> "Read the <a href="/blog/on-page-seo-guide.html">on-page SEO guide</a>" tells both people and search engines where a link goes. "Click here" tells neither.</p>

<h2 id="building-accessibility-into-your-workflow">How do you build accessibility into your workflow?</h2>

<p>Building it in from the start costs far less than fixing it after launch.</p>

<p><strong>Design.</strong> Check contrast for every text pair, design focus states, plan the heading order, and size touch targets. WCAG 2.2 AA sets a minimum target size of 24 by 24 CSS pixels (with some exceptions). I design for 44 by 44 or larger, which matches WCAG's stricter AAA level and is easier on phones.</p>

<p><strong>Development.</strong> Start with semantic HTML, test the keyboard as you build each component, run axe after each section, and test with a screen reader before calling a component done. My checklist for each control: Can I reach it with Tab? Can I use it with Enter or Space? Does the screen reader announce its role, name, and state?</p>

<p><strong>Code review.</strong> Check each pull request for semantic HTML, alt text, form labels, keyboard support, and the contrast of any new colors.</p>

<p><strong>Ongoing checks.</strong> New content, design changes, and third-party widgets can break accessibility. I run automated scans monthly and manual audits quarterly, and train content editors on alt text, heading order, and link text.</p>

<h2 id="common-accessibility-mistakes-and-fixes">What are the most common mistakes?</h2>

<p>After auditing dozens of websites, these are the problems I see most. Fixing them removes most barriers on most sites.</p>

<ul>
<li><strong>Missing or poor alt text.</strong> Describe what each informative image communicates. Use <code>alt=""</code> for decoration. In a <code>&lt;picture&gt;</code> element the alt goes on the inner <code>&lt;img&gt;</code>.</li>
<li><strong>Low contrast.</strong> Darken the text or lighten the background until it reaches 4.5:1.</li>
<li><strong>Missing form labels.</strong> Replace placeholder-only inputs with visible labels.</li>
<li><strong>Inaccessible custom components.</strong> Menus, modals, carousels, and accordions built from <code>&lt;div&gt;</code>s. Rebuild them with semantic HTML and keyboard support, or use a tested library such as Radix UI or Headless UI.</li>
<li><strong>No focus management.</strong> Hidden focus outlines, focus lost after content changes, and modals that leak focus. Use <code>:focus-visible</code>, move focus on purpose, and contain it in modals.</li>
</ul>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> Aim for WCAG 2.2 Level AA. Start with semantic HTML, make everything work by keyboard, meet contrast rules, give text alternatives for images and media, and test with real assistive technology. You reach more people, improve SEO, and lower legal risk. If you need help making your site accessible, <a href="/contact.html">get in touch</a>.
</div>
</div>
