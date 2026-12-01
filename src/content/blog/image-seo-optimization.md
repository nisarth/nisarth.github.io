---
title: 'Image SEO: How to Optimize Images for Search'
description: 'A plain guide to image SEO: formats, compression, responsive images, alt text, file names, image sitemaps, lazy loading, CDNs, structured data, and how Google Images ranks pictures.'
heading: 'Image SEO: How to Optimize Images for Search'
category: 'SEO'
categorySlug: 'seo'
published: 2026-04-10
modified: 2026-12-01
readingTime: '7 min read'
excerpt: 'Formats, compression, alt text, file names, lazy loading, and image sitemaps: what helps images rank and keeps pages fast.'
emoji: '🖼'
displayDate: 'April 10, 2026'
related:
  - 'core-web-vitals-guide'
  - 'on-page-seo-guide'
speakable:
  - '.article-intro'
toc:
  - id: 'image-file-formats'
    text: 'Which image format should you use?'
  - id: 'image-compression'
    text: 'Compression that works'
  - id: 'responsive-images'
    text: 'Responsive images with srcset and sizes'
  - id: 'alt-text-best-practices'
    text: 'How to write alt text'
  - id: 'image-file-naming'
    text: 'File names'
  - id: 'image-sitemaps'
    text: 'Image sitemaps and indexing'
  - id: 'lazy-loading'
    text: 'Lazy loading without hurting LCP'
  - id: 'cdn-delivery'
    text: 'CDNs and image services'
  - id: 'image-schema-markup'
    text: 'Structured data for images'
  - id: 'google-images-ranking-factors'
    text: 'What helps images rank in Google Images?'
  - id: 'accessibility-considerations'
    text: 'Accessibility beyond alt text'
  - id: 'frequently-asked-questions'
    text: 'Frequently Asked Questions'
faqs:
  - q: 'What is the best image format for SEO?'
    a: 'WebP is the best default for photos and most graphics. Google reports WebP lossy files are 25 to 34 percent smaller than JPEG at the same quality, and every modern browser supports it. AVIF is often smaller still, so serve it first with WebP as the fallback using the picture element. Use SVG for logos, icons, and simple graphics.'
  - q: 'How do I write good alt text for SEO?'
    a: 'Describe what the image shows and why it is on the page, in one short sentence. Use a keyword only if it fits naturally. For example, write "Search Console Performance report showing clicks rising over six months", not a list of keywords. Give decorative images an empty alt attribute (alt="") so screen readers skip them.'
  - q: 'Does image file name affect SEO?'
    a: 'A little. Google says file names give it light clues about the image, and it asks for short, descriptive names instead of names like IMG_4872.jpg. Use lowercase words separated by hyphens. The file name helps alongside alt text, captions, and nearby text; it will not make an image rank on its own.'
  - q: 'Should I use lazy loading for all images?'
    a: 'No. Lazy-load images below the fold only. Never lazy-load the main image in the first screen, which is often your Largest Contentful Paint (LCP) element, because it delays it. Use loading="lazy" for images further down, and fetchpriority="high" on the LCP image.'
  - q: 'How do I get my images to rank in Google Images?'
    a: 'Put images on pages that are relevant and rank well, near the text they illustrate. Use descriptive alt text, file names, and captions. Use clear, high-quality images, use img elements rather than CSS backgrounds, and make sure robots.txt does not block them. An image sitemap helps Google find images it might miss.'
---

<p class="article-intro">Image SEO means making your images easy for search engines to find and understand, and keeping them light so pages load fast. In short: use WebP or AVIF, compress well, serve the right size to each device, write useful alt text and file names, place images near related text, lazy-load only images below the fold, and use real <code>&lt;img&gt;</code> elements that Google can index. This helps you show up in Google Images and improves <a href="/blog/core-web-vitals-guide.html">Core Web Vitals</a> across your site.</p>

<p>In audits I see the same problems again and again: uncompressed PNGs of several megabytes, file names like <code>IMG_2847.jpg</code>, missing alt text, one size for every screen, and no lazy loading. This guide is the process I use on client sites, built from two and a half years of practice. Image work is part of my <a href="/services/seo.html">SEO service</a>, and the <a href="/guides/seo.html">SEO guide</a> shows how it fits with the rest.</p>

<h2 id="image-file-formats">Which image format should you use?</h2>

<p>Google Search indexes BMP, GIF, JPEG, PNG, WebP, SVG, and AVIF (<a href="https://developers.google.com/search/docs/appearance/google-images">Google's image SEO guide</a>). Which one to serve depends on the image.</p>

<ul>
<li><strong>WebP:</strong> my default. Google reports WebP lossy files are 25 to 34 percent smaller than JPEG at equal quality, and WebP lossless files are 26 percent smaller than PNG (<a href="https://developers.google.com/speed/webp">Google WebP</a>). It supports transparency and animation, and all modern browsers support it. On one client shop with over two thousand product images, moving from JPEG to WebP cut total image weight by thirty-one percent, nearly a megabyte off the average page.</li>
<li><strong>AVIF:</strong> often smaller than WebP at the same quality, and supported by current Chrome, Edge, Firefox, and Safari. It is slower to encode. I serve AVIF first with WebP as a fallback through the <code>&lt;picture&gt;</code> element.</li>
<li><strong>SVG:</strong> for logos, icons, and simple drawings. It scales to any size without blurring and is usually tiny.</li>
<li><strong>JPEG and PNG:</strong> fallbacks now, not defaults. Use PNG only when you need lossless quality and cannot use WebP.</li>
<li><strong>GIF:</strong> avoid. Animated WebP or a short MP4 video is much smaller.</li>
</ul>

<h2 id="image-compression">Compression that works</h2>

<p>Converting to WebP is not enough if the quality setting is too high. I often find WebP files barely smaller than the JPEGs they replaced.</p>

<p><strong>Lossy compression</strong> removes detail people rarely notice. For photos I usually set WebP quality between 75 and 85, then compare the result by eye. Images with flat colour or soft gradients show artefacts sooner than busy, detailed ones.</p>

<p><strong>Lossless compression</strong> keeps every pixel. I use it for screenshots, diagrams, and text-heavy graphics.</p>

<p><strong>Tools I use:</strong> Squoosh for single images (side-by-side comparison), Sharp for batch processing in Node.js builds, Cloudinary or imgix for on-the-fly compression on large sites, and ShortPixel or Imagify on WordPress to compress uploads automatically.</p>

<p>Always keep the original files. Compressing an already compressed image loses quality much faster than starting from the original.</p>

<h2 id="responsive-images">Responsive images with srcset and sizes</h2>

<p>Sending a 1920-pixel desktop image to a 375-pixel phone screen wastes data and slows the page. The <code>srcset</code> attribute lists several widths of the same image, and <code>sizes</code> tells the browser how wide the image will display. The browser then picks the best file for the screen and pixel density. Google reads both <code>srcset</code> and <code>&lt;picture&gt;</code>, but always include a <code>src</code> fallback.</p>

<p>I usually make four or five widths, for example 400, 800, 1200, and 1600 pixels. Combined with <code>&lt;picture&gt;</code>, you can offer AVIF, then WebP, then JPEG, each in several sizes.</p>

<p>On a portfolio site I built, doing this cut average mobile page weight by sixty-two percent. The mobile LCP image went from 450 KB (a full-width JPEG) to 85 KB (a mobile-width AVIF), and LCP dropped from 3.4 seconds to 1.6 seconds, moving the page from "needs improvement" to "good".</p>

<h2 id="alt-text-best-practices">How to write alt text</h2>

<p>Alt text gives a text version of the image to screen reader users and to search engines. Google calls it the most important attribute for image metadata. My rules:</p>

<ul>
<li><strong>Be specific.</strong> Not "team photo" but "Four designers reviewing website wireframes at a whiteboard".</li>
<li><strong>Keep it short.</strong> One sentence is usually enough. Screen readers read it all in one go.</li>
<li><strong>Use keywords only where they fit.</strong> "SEO consultant best SEO services cheap SEO" is spam, not alt text.</li>
<li><strong>Match the image's job.</strong> For a button or linked image, describe the action ("Submit contact form"), not the look ("Green button").</li>
<li><strong>Empty alt for decoration.</strong> Use <code>alt=""</code> on dividers and background textures so screen readers skip them.</li>
<li><strong>Fit the context.</strong> A laptop photo might be "Responsive website shown on a laptop screen" in a web design post and the exact laptop model in a product review.</li>
</ul>

<p>I check alt text in every <a href="/blog/on-page-seo-guide.html">on-page SEO review</a>. A crawler exports images with missing alt text, and I read a sample of the rest. Alt text like "image", "photo", or the file name is common and helps no one.</p>

<h2 id="image-file-naming">File names</h2>

<p>Google says file names give it light clues about an image and asks for short, descriptive names, not <code>image1.jpg</code>. Use lowercase, separate words with hyphens, and keep to a few words, for example <code>google-search-console-performance-report.webp</code>. For shops, a pattern like <code>brand-product-color-angle.webp</code> keeps things consistent.</p>

<p>Should you rename old images? Only where it is worth it. A new name means a new URL, so the old one needs a redirect if it is indexed or linked. I rename images on the most important pages and those already showing in Google Images, and leave the rest.</p>

<h2 id="image-sitemaps">Image sitemaps and indexing</h2>

<p>An image sitemap helps Google find images it might not discover by crawling, such as images loaded by JavaScript. You can add image entries to your normal XML sitemap or use a separate file.</p>

<p>As of December 2026, Google supports only two image sitemap tags: <code>&lt;image:image&gt;</code> and <code>&lt;image:loc&gt;</code>. The old caption, title, geo location, and license tags were deprecated in 2022 and are ignored (<a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps">Google image sitemaps</a>). Image URLs may be on another domain, such as a CDN, if both domains are verified in Search Console.</p>

<p>Two limits to know. Google does not index CSS background images, so any image you want found must be an <code>&lt;img&gt;</code> element. And robots.txt must not block your image folders or CDN. I include only content images in the sitemap, not icons and UI graphics. To see how images perform, use the Search Console Performance report with the search type set to Image.</p>

<h2 id="lazy-loading">Lazy loading without hurting LCP</h2>

<p>Lazy loading waits to load off-screen images until the user scrolls near them. Add <code>loading="lazy"</code> to images below the fold. All modern browsers support it and no JavaScript is needed. Google indexes natively lazy-loaded images normally.</p>

<p><strong>The key rule: never lazy-load your LCP image.</strong> The main image in the first screen should load as early as possible. Leave out the <code>loading</code> attribute (or use <code>loading="eager"</code>) and add <code>fetchpriority="high"</code>. I have seen a site add lazy loading to every image, hero included, and its LCP went from two seconds to four overnight.</p>

<p>If you use a JavaScript lazy-load library, make sure the real image URL is in the HTML or a <code>noscript</code> fallback. Lazy-load iframes too, such as YouTube and map embeds, which are often heavier than images.</p>

<h2 id="cdn-delivery">CDNs and image services</h2>

<p>A CDN serves images from servers close to each visitor. If your audience spans the US, UK, and Australia, one origin server cannot be close to all of them, so a CDN makes a clear difference.</p>

<p>Image services such as Cloudinary, imgix, Cloudflare Images, and Bunny.net go further. They pick the format each browser supports, resize on request, and tune compression automatically. That is useful for large catalogues.</p>

<p>For smaller sites, a general CDN is often enough. I use Cloudflare on most client sites. Its free plan gives global caching. Automatic image compression and WebP conversion (the Polish feature) need a paid plan.</p>

<p>If you serve images from a CDN domain, verify it in Search Console and keep image URLs stable, so Google does not have to rediscover them.</p>

<h2 id="image-schema-markup">Structured data for images</h2>

<p>There is no single "image schema", but several types carry an <code>image</code> property:</p>

<ul>
<li><strong>Product:</strong> list several high-quality images of the product. Google can use them in product results.</li>
<li><strong>Article:</strong> include the main image. For Google Discover, Google recommends large images at least 1200 pixels wide (<a href="https://developers.google.com/search/docs/appearance/google-discover">Google Discover guide</a>).</li>
<li><strong>Recipe:</strong> images can appear in recipe results.</li>
<li><strong>Image metadata (ImageObject):</strong> lets you state the creator, credit, copyright, and license page. Google can show a "Licensable" badge in Google Images. Most useful for photographers and image libraries.</li>
</ul>

<p>Note that HowTo and FAQ rich results are no longer shown, so images in that markup will not appear in results. My <a href="/blog/schema-markup-guide.html">schema markup guide</a> has the details.</p>

<h2 id="google-images-ranking-factors">What helps images rank in Google Images?</h2>

<p><strong>The page matters most.</strong> Google looks at the page an image sits on, not just the image. A relevant, well-ranked page lifts its images, so normal <a href="/blog/on-page-seo-guide.html">on-page SEO</a> work helps image rankings too.</p>

<p><strong>Placement and nearby text.</strong> Google asks you to place images near relevant text. I put images inside the section they illustrate and add captions where they help.</p>

<p><strong>Quality.</strong> Google says sharp, high-quality images appeal to users more than blurry ones. Original photos, screenshots, and diagrams also give searchers something they cannot find on a thousand other sites, which stock photos do not.</p>

<p><strong>SafeSearch.</strong> If your site has adult content, label it (Google supports a <code>rating</code> meta tag) so it is filtered correctly. For most business sites, there is nothing to do.</p>

<h2 id="accessibility-considerations">Accessibility beyond alt text</h2>

<p>Accessible images reach more people, and in many places they are also a legal expectation. The current standard is WCAG 2.2, and the European Accessibility Act has applied to many products and services sold in the EU since June 2025.</p>

<ul>
<li><strong>Contrast.</strong> Text over images needs a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text.</li>
<li><strong>Explain complex images.</strong> Charts and infographics need a caption or nearby text that gives the key point.</li>
<li><strong>Avoid important text inside images.</strong> If you must, repeat it in the alt text or the page.</li>
<li><strong>Let users pause animation.</strong> Moving images can distract or cause discomfort for some people.</li>
</ul>

<p>Most of this overlaps with image SEO. Good alt text, captions, and clear placement serve search engines, sighted visitors, and screen reader users at once.</p>

<div class="article-callout" role="complementary" aria-label="Key takeaway">
<div class="article-callout-icon" aria-hidden="true">&#x1F4A1;</div>
<div>
<strong>The bottom line:</strong> Start with the basics: WebP or AVIF, sensible compression, useful alt text, and clear file names. Then add responsive sizes, lazy loading below the fold, and an image sitemap. If your site has hundreds of unoptimized images and you do not know where to start, see my <a href="/services/seo.html">SEO service</a> or <a href="../contact.html#audit">request a free audit</a>.
</div>
</div>
