import type { GuideMap } from "./types";

const en: GuideMap = {
  "schema-generator": {
    heading: "How JSON-LD Schema Markup Works",
    intro:
      "JSON-LD (JavaScript Object Notation for Linked Data) is Google's recommended format for structured data. Placed inside a <script type=\"application/ld+json\"> block in your page <head> or <body>, it translates human-readable content into machine-readable entities defined by schema.org. Search engines parse these entities to unlock rich results such as FAQ accordions, product prices, star ratings, and local business cards.",
    howToHeading: "Step-by-step usage",
    howTo: [
      "Select the schema type (FAQ, Product, Article, or Local Business) or click Fill Sample Data to preview a valid template.",
      "Enter required fields marked with an asterisk and add recommended properties such as images, dates, or ratings.",
      "Review the live Validator panel for syntax errors or missing attributes, then copy or download the JSON-LD snippet.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Always match structured data to visible content on the page; hidden or misleading markup can trigger manual actions.",
      "Use absolute HTTPS URLs for images, logos, and author links so crawlers can resolve them reliably.",
      "Test your final page URL in Google's Rich Results Test and Schema Markup Validator after deployment.",
    ],
    faqHeading: "Frequently Asked Questions",
    faq: [
      { q: "Does JSON-LD directly improve search rankings?", a: "Structured data is not a direct ranking factor, but rich results increase visual prominence and click-through rate (CTR), which supports organic growth." },
      { q: "Can I add multiple JSON-LD blocks on one page?", a: "Yes. You can place separate script blocks or combine entities in a single @graph array as long as each entity describes content on that page." },
      { q: "Where should I paste the generated code?", a: "Paste the <script type=\"application/ld+json\"> tag inside the HTML <head> or near the end of <body>. Both locations are fully supported by Google." },
    ],
  },
  "faq-schema-generator": {
    heading: "FAQPage Schema Guide & Best Practices",
    intro:
      "FAQPage structured data tells search engines and AI answer engines that a page contains explicit question-and-answer pairs. Each item maps a Question entity to an acceptedAnswer object using schema.org standards. Clear Q&A markup helps automated systems extract accurate citations and can expand your search snippet on eligible informational sites.",
    howToHeading: "How to build FAQ schema",
    howTo: [
      "Add each question exactly as it appears in your page headings or accordion UI.",
      "Write a concise, self-contained answer for every question without promotional fluff.",
      "Verify that the Validator shows zero errors, then embed the <script> block into your page template.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Only mark up questions that are written by the site owner; use QAPage schema for user-submitted forums.",
      "Keep answers between 40 and 120 words so they are easy for search engines and LLMs to quote cleanly.",
      "Avoid repeating identical FAQ markup across every page on your site; tailor questions to each landing page.",
    ],
    faqHeading: "FAQ Schema Questions",
    faq: [
      { q: "How many questions should I include?", a: "There is no strict maximum, but 3 to 8 high-intent questions per page provide the best balance of clarity and relevance." },
      { q: "Can answers contain basic HTML links?", a: "Yes, Google supports basic tags like <a>, <b>, and <ul> inside acceptedAnswer.text, though plain text is the safest cross-platform choice." },
      { q: "Why aren't FAQ rich results showing immediately?", a: "Google selectively displays FAQ snippets based on query intent and domain authority, even when the markup is 100% valid." },
    ],
  },
  "product-schema-generator": {
    heading: "Product Schema Guide for E-commerce SEO",
    intro:
      "Product JSON-LD communicates essential commerce attributes—name, brand, SKU, price, currency, stock availability, and aggregateRating—directly to Google Search and Google Shopping. When valid Offer and AggregateRating properties are present, your listings become eligible for price badges, in-stock indicators, and yellow review stars right in the SERP.",
    howToHeading: "How to generate Product JSON-LD",
    howTo: [
      "Enter the exact product name, brand, SKU, and a high-resolution HTTPS product image URL.",
      "Fill in the numeric price, ISO 4217 currency code (USD, EUR, KRW, JPY), and current stock availability.",
      "Include verified aggregateRating values (average score and review count) if real customer reviews exist on the page.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Keep the schema price and availability synchronized with your checkout page to avoid Merchant Center disapprovals.",
      "Use product-specific pages rather than category listing pages for single Product markup.",
      "Provide a clean 1200px-wide product photo with no promotional text overlays for better Shopping visibility.",
    ],
    faqHeading: "Product Schema Questions",
    faq: [
      { q: "Is review rating required for Product schema?", a: "No, only name and an Offer or Review are needed, though adding verified ratings significantly improves CTR." },
      { q: "What format should the price use?", a: "Use a plain number with a dot decimal separator (e.g. 89.99) and put the currency in priceCurrency (e.g. USD)." },
      { q: "Can I use Product schema for SaaS plans?", a: "For software subscriptions, SoftwareApplication schema is usually more appropriate, though Product with Offer can also work for one-time licenses." },
    ],
  },
  "article-schema-generator": {
    heading: "Article & BlogPosting Schema Guide",
    intro:
      "Article, BlogPosting, and NewsArticle structured data help search engines understand editorial metadata such as headline, author identity, publisher logo, featured image, and publication or update timestamps. Proper Article JSON-LD strengthens E-E-A-T signals and improves eligibility for Google Discover and Top Stories.",
    howToHeading: "How to create Article JSON-LD",
    howTo: [
      "Choose Article, BlogPosting, or NewsArticle depending on your editorial format.",
      "Enter the headline (keep under 110 characters), featured image URL, author name, and author profile URL.",
      "Set datePublished and dateModified in ISO 8601 format (YYYY-MM-DD) so Google displays fresh timestamps.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Link author.url to a dedicated author bio page to reinforce topical authority and E-E-A-T.",
      "Update dateModified only when you make meaningful content revisions, not on trivial template edits.",
      "Use high-resolution images at least 1200px wide to qualify for large thumbnails in Google Discover.",
    ],
    faqHeading: "Article Schema Questions",
    faq: [
      { q: "Should I use Article or BlogPosting?", a: "Both are valid. Use BlogPosting for blog articles, NewsArticle for time-sensitive journalism, and Article for general guides." },
      { q: "Why is dateModified important?", a: "It signals content freshness to search crawlers and helps users see that technical guides are up to date." },
      { q: "Does the headline have to match the H1 tag?", a: "Yes, keeping the JSON-LD headline identical or closely aligned with your visible H1 avoids inconsistency warnings." },
    ],
  },
  "local-business-schema-generator": {
    heading: "LocalBusiness Schema Guide for Local SEO",
    intro:
      "LocalBusiness JSON-LD provides verified NAP (Name, Address, Phone) details, geo-coordinates, price range, and opening hours to search engines. Consistent LocalBusiness markup reinforces your Google Business Profile, improves map-pack relevance, and helps voice assistants answer local intent queries accurately.",
    howToHeading: "How to generate LocalBusiness JSON-LD",
    howTo: [
      "Pick the most specific business subtype (such as Restaurant, Store, Dentist, or ProfessionalService).",
      "Enter your official business name, street address, city, postal code, and two-letter ISO country code.",
      "Add latitude/longitude coordinates and standard openingHours notation (e.g. Mo-Fr 09:00-18:00).",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Match your Name, Address, and Phone number character-for-character with your Google Business Profile.",
      "If you operate multiple locations, create a dedicated landing page and separate LocalBusiness JSON-LD for each branch.",
      "Include an international phone format (+1-212-555-0100) so mobile crawlers parse tap-to-call numbers cleanly.",
    ],
    faqHeading: "LocalBusiness Schema Questions",
    faq: [
      { q: "Where should LocalBusiness schema be placed?", a: "Place it on your homepage for single-location businesses, or on each individual location page for multi-branch brands." },
      { q: "Are latitude and longitude required?", a: "They are optional, but adding GeoCoordinates removes ambiguity for businesses in large complexes or newly developed areas." },
      { q: "How do I format opening hours?", a: "Use two-letter English day codes (Mo, Tu, We, Th, Fr, Sa, Su) with 24-hour times, such as Mo-Fr 09:00-18:00." },
    ],
  },
  "serp-preview": {
    heading: "How Google SERP Pixel Truncation Works",
    intro:
      "Google does not cut off titles and meta descriptions by character count alone—it truncates them by rendered pixel width. Wide letters like W and M take far more horizontal space than i or l. Our SERP simulator measures exact text width on an HTML5 Canvas using Arial 20px for titles (~600px desktop / ~660px mobile) and 14px for descriptions (~960px desktop / ~740px mobile) so you can optimize CTR before publishing.",
    howToHeading: "How to optimize your snippet",
    howTo: [
      "Enter your target page title, meta description, and URL, then toggle between Desktop and Mobile views.",
      "Watch the pixel meters stay green so primary keywords and your call-to-action never get cut off with an ellipsis.",
      "Toggle star ratings, dates, or breadcrumbs to preview rich snippets, then click Create OG tags to carry your copy over.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Place your primary keyword within the first 30 characters so it stays visible on narrow mobile screens.",
      "When a publish date appears in the snippet, Google subtracts its width from your description budget—write tighter copy.",
      "Use Share Link to send proposed title and description drafts to clients or editors for fast approval.",
    ],
    faqHeading: "SERP Preview Questions",
    faq: [
      { q: "Why does Google sometimes rewrite my title tag?", a: "Google may rewrite titles that are overly long, keyword-stuffed, or mismatched with the main H1 heading and user query." },
      { q: "What is the ideal title length in characters?", a: "Aim for 50–60 characters (under 600px) in English, or roughly 28–32 characters for CJK languages where glyphs are wider." },
      { q: "Do meta descriptions affect rankings?", a: "Meta descriptions are not a direct ranking signal, but compelling copy increases organic CTR and reduces pogo-sticking." },
    ],
  },
  "utm-builder": {
    heading: "UTM Campaign Tracking Guide & Naming Convention",
    intro:
      "UTM (Urchin Tracking Module) parameters are query tags appended to URLs so analytics tools like GA4 can attribute traffic, conversions, and revenue accurately. The three core parameters—utm_source (where traffic comes from), utm_medium (marketing channel), and utm_campaign (initiative name)—combine with optional utm_id, utm_term, and utm_content tags to give you granular campaign visibility.",
    howToHeading: "How to build UTM links",
    howTo: [
      "Choose Single mode for one URL or Bulk mode to combine multiple landing pages and campaign names at once.",
      "Select a platform preset or enter utm_source, utm_medium, and utm_campaign manually.",
      "Keep lowercase normalization enabled, copy the tagged URLs or download the CSV, and optionally convert to a QR code.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Never use UTM parameters on internal links inside your own site; doing so resets the user's original acquisition session in GA4.",
      "Always enforce lowercase and underscores because analytics tools treat Facebook and facebook as separate sources.",
      "Document a shared naming taxonomy across your team so paid, email, and social reports stay clean.",
    ],
    faqHeading: "UTM Builder Questions",
    faq: [
      { q: "Do UTM parameters hurt SEO or create duplicate content?", a: "Not if your pages specify a clean rel=\"canonical\" URL without UTM query strings." },
      { q: "How many links can I create in Bulk mode?", a: "Bulk mode generates up to 500 URL × campaign combinations instantly in your browser and exports them as a single CSV." },
      { q: "What happens if my URL already has query parameters or a hash?", a: "Existing non-UTM parameters and #anchor fragments are automatically preserved in the right order." },
    ],
  },
  "google-ads-utm-builder": {
    heading: "Google Ads UTM & ValueTrack Parameter Guide",
    intro:
      "While Google Ads auto-tagging (gclid) integrates natively with GA4, explicit UTM parameters are essential for CRMs, HubSpot, Salesforce, and multi-channel BI dashboards. Using Google Ads ValueTrack macros like {keyword}, {creative}, and {campaignid} lets one tracking template dynamically populate granular ad performance data without manual tagging.",
    howToHeading: "How to configure Google Ads UTMs",
    howTo: [
      "Pick a Google Ads preset (Search, Display, YouTube, or Shopping) to auto-fill recommended source, medium, and ValueTrack tokens.",
      "Enter your landing page URL and campaign name, or switch to Bulk mode for multiple ad groups.",
      "Copy the tagged URL—notice that curly braces like {keyword} stay unencoded so Google Ads expands them properly.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Keep auto-tagging enabled alongside UTMs so GA4 gets cost data while your CRM reads utm_source and utm_term.",
      "Use utm_medium=cpc for Search campaigns to match GA4's default Paid Search channel grouping.",
      "Add {campaignid} to utm_id if you plan to import Google Ads cost data into external reporting tools.",
    ],
    faqHeading: "Google Ads UTM Questions",
    faq: [
      { q: "Why shouldn't {keyword} be URL-encoded?", a: "Google Ads requires literal curly braces to recognize ValueTrack parameters at click time. Our builder preserves braces automatically." },
      { q: "Where do I paste this in Google Ads?", a: "Use the generated query string in your account-level or campaign-level Tracking Template with {lpurl} as the base." },
      { q: "Does utm_medium=paid_search work in GA4?", a: "GA4 classifies cpc, ppc, and paidsearch under Paid Search. Sticking to cpc is the safest universal standard." },
    ],
  },
  "meta-ads-utm-builder": {
    heading: "Meta Ads (Facebook & Instagram) UTM Guide",
    intro:
      "Accurate attribution on Facebook and Instagram requires consistent UTM parameters because iOS privacy changes and cross-device journeys can cause platform-reported conversions to diverge from GA4. Meta supports dynamic URL parameters such as {{campaign.name}}, {{ad.name}}, and {{campaign.id}} that automatically populate when an ad is published.",
    howToHeading: "How to tag Meta Ads links",
    howTo: [
      "Choose Facebook Ads, Instagram Ads, or Messenger preset to load utm_medium=paid_social and Meta dynamic tokens.",
      "Paste your landing page URL and customize utm_content if you are A/B testing creative formats.",
      "Copy the generated URL or export a CSV sheet for your media buying team.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Use utm_medium=paid_social so GA4 automatically routes Meta traffic into the Paid Social channel group.",
      "Dynamic tokens like {{campaign.name}} lock to the name at publish time; if you rename a campaign later, the UTM keeps the original value.",
      "Test your final URL in Meta Ads Manager's Preview URL tool before launching budget.",
    ],
    faqHeading: "Meta Ads UTM Questions",
    faq: [
      { q: "Should I put dynamic UTMs in Website URL or URL Parameters?", a: "Meta recommends placing UTM parameters in the dedicated 'URL Parameters' field at the ad level for cleaner tracking." },
      { q: "Why does GA4 show different conversions than Meta Ads Manager?", a: "Meta uses view-through and 7-day click attribution by default, whereas GA4 relies on last-click or data-driven session attribution." },
      { q: "Can I separate Instagram Reels from Feed ads?", a: "Yes—set utm_content={{placement}} to break down performance by Stories, Reels, and Feed." },
    ],
  },
  "email-campaign-utm-builder": {
    heading: "Email Campaign & Newsletter UTM Guide",
    intro:
      "Email traffic often gets misclassified as Direct in analytics when links are opened from desktop mail clients or mobile apps. Tagging every CTA link with utm_medium=email ensures your newsletters, onboarding flows, and promotional blasts are accurately credited in GA4 and revenue attribution reports.",
    howToHeading: "How to tag email links",
    howTo: [
      "Select your email platform preset (Newsletter, Mailchimp, Klaviyo, HubSpot, or Automation).",
      "Enter a descriptive utm_campaign such as 2026_05_product_launch and differentiate buttons with utm_content (hero_cta, footer_link).",
      "Use Bulk mode to tag every link in an email edition at once and download the CSV.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Always use utm_medium=email (exact lowercase) so GA4 assigns sessions to the Email default channel.",
      "Never include personally identifiable information (PII) like a subscriber's email address inside any UTM parameter.",
      "Use utm_content to compare header buttons against in-text links and optimize email click-through rates.",
    ],
    faqHeading: "Email UTM Questions",
    faq: [
      { q: "If my ESP adds UTMs automatically, do I still need this?", a: "Auto-tagging is convenient, but manual UTMs give you consistent naming across multiple ESPs and let you tag individual CTAs." },
      { q: "What should utm_source be for a weekly newsletter?", a: "Use a clear, consistent label like newsletter, klaviyo, or weekly_digest so you can compare lifecycle flows against broadcasts." },
      { q: "Do UTM links hurt email deliverability?", a: "No. Standard UTM query strings do not trigger spam filters as long as the destination domain matches your sending brand." },
    ],
  },
  "llms-txt-generator": {
    heading: "llms.txt & AI Search Optimization (GEO) Guide",
    intro:
      "The llms.txt specification (proposed by Answer.AI) provides a clean, Markdown-formatted index at /llms.txt so AI systems such as ChatGPT, Claude, and Perplexity can discover your most authoritative documentation without parsing noisy HTML navigation or scripts. Pairing /llms.txt with /llms-full.txt gives LLMs both a compact map and deep context.",
    howToHeading: "How to create and validate llms.txt",
    howTo: [
      "Enter your site or project name (rendered as a single H1) and a concise blockquote summary.",
      "Organize key documentation, guides, and pricing pages under H2 sections using the Title | URL | description format.",
      "Switch to the Validator tab to verify heading hierarchy and URL syntax, then upload llms.txt to your domain root.",
    ],
    tipsHeading: "Practical GEO tips",
    tips: [
      "Place secondary resources like changelogs or legal pages in an ## Optional section so context-limited models can skip them.",
      "Link to clean Markdown or well-structured canonical HTML pages with factual, up-to-date information.",
      "Keep descriptions concise and factual—avoid marketing hype so AI assistants cite your pages accurately.",
    ],
    faqHeading: "llms.txt Questions",
    faq: [
      { q: "What is the difference between llms.txt and robots.txt?", a: "robots.txt controls crawler permissions (allow/disallow), whereas llms.txt is a curated Markdown guide that helps AI models understand your best content." },
      { q: "When should I also publish llms-full.txt?", a: "Publish llms-full.txt if you want AI tools to ingest comprehensive documentation or API specs in a single request." },
      { q: "Where do I host the generated file?", a: "Place it at the root of your domain (https://yourdomain.com/llms.txt) served as UTF-8 text/plain or text/markdown." },
    ],
  },
  "robots-txt-generator": {
    heading: "robots.txt & XML Sitemap Technical SEO Guide",
    intro:
      "The robots.txt file lives at the root of your website and instructs web crawlers—both traditional search engines like Googlebot and AI crawlers like GPTBot or ClaudeBot—which paths they may fetch. Combined with a valid XML Sitemap, it preserves crawl budget on large sites and ensures important pages are discovered quickly.",
    howToHeading: "How to configure robots.txt and sitemap.xml",
    howTo: [
      "Choose your default wildcard rule (User-agent: *) and toggle individual search or AI bots to Allow or Block.",
      "List private paths like /admin/ or /checkout/ under Disallow, and paste your absolute Sitemap URL.",
      "Switch to the XML Sitemap tab to generate a clean sitemap.xml template, then click Create llms.txt to optimize for AI search.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Never block CSS or JavaScript assets needed to render your pages, or Googlebot may misread your mobile layout.",
      "Remember that robots.txt prevents crawling, not indexing—use a noindex meta tag if a URL must stay out of search results.",
      "You can allow OAI-SearchBot and PerplexityBot for AI search citations while blocking GPTBot or CCBot from training scrapes.",
    ],
    faqHeading: "robots.txt & Sitemap Questions",
    faq: [
      { q: "Does blocking GPTBot affect my Google Search rankings?", a: "No. Googlebot and GPTBot are completely independent crawlers; blocking AI training bots does not impact Google Search." },
      { q: "Does Googlebot follow Crawl-delay?", a: "No, Googlebot ignores Crawl-delay (use Search Console settings instead), while Bingbot and YandexBot respect it." },
      { q: "How many URLs can a single XML sitemap hold?", a: "The Sitemap protocol allows up to 50,000 URLs and 50MB uncompressed per file; larger sites should use a sitemap index." },
    ],
  },
  "og-preview": {
    heading: "Open Graph (OG) & Social Card Optimization Guide",
    intro:
      "Open Graph meta tags (og:title, og:description, og:image, og:url) and Twitter Card tags control how your links look when shared on X, LinkedIn, Facebook, Slack, and KakaoTalk. A crisp 1200×630 thumbnail and tailored headline dramatically lift social click-through rates and brand credibility.",
    howToHeading: "How to preview and export OG tags",
    howTo: [
      "Enter your title, description, canonical URL, and a 1200×630 image URL (or arrive directly from our SERP Preview tool).",
      "Switch between X, LinkedIn, Facebook, Slack, and KakaoTalk tabs to check cropping and truncation across platforms.",
      "Copy the generated HTML meta tags or download the .html snippet and paste it inside your page <head>.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Always use a 1.91:1 aspect ratio (1200×630px) in PNG, JPG, or WebP under 5MB so every platform renders the card cleanly.",
      "Keep important text or logos centered within the safe zone so square-cropped previews do not slice off words.",
      "After updating live OG tags, refresh cached cards with Facebook Sharing Debugger or LinkedIn Post Inspector.",
    ],
    faqHeading: "Open Graph Questions",
    faq: [
      { q: "Why isn't my updated OG image showing on X or KakaoTalk?", a: "Social platforms aggressively cache link previews. Change the image filename or add a query version (?v=2) to force a refresh." },
      { q: "Do I need both og:* and twitter:* tags?", a: "X falls back to Open Graph tags if twitter:title is missing, but including twitter:card=summary_large_image ensures a large thumbnail." },
      { q: "Can og:image use a relative path like /og.png?", a: "No—most social scrapers require a full absolute HTTPS URL starting with https://." },
    ],
  },
  "keyword-mixer": {
    heading: "Long-tail Keyword Permutation & Match Type Guide",
    intro:
      "Long-tail keywords combine a core topic with modifiers such as intent (buy, free, best), audience, location, or year. Although each individual phrase has lower search volume, long-tail terms convert at much higher rates and face lower CPC competition. Our mixer computes the Cartesian product of up to 4 keyword groups and formats them for Google Ads in seconds.",
    howToHeading: "How to mix keywords for SEO & PPC",
    howTo: [
      "Enter modifiers in Group 1 (e.g. best, free), core nouns in Group 2, product types in Group 3, and locations or years in Group 4.",
      "Choose a separator, keep lowercase and deduplication enabled, and check Broad, Phrase, or Exact match types.",
      "Copy the list or export as .txt or .csv to upload directly into Google Ads Editor or Keyword Planner.",
    ],
    tipsHeading: "Practical SEO tips",
    tips: [
      "Broad match captures wide variations, Phrase match (\"keyword\") preserves meaning, and Exact match ([keyword]) targets high-intent queries tightly.",
      "Group mixed keywords by user intent (informational vs. transactional) before building dedicated landing pages.",
      "Pair your exported keyword list with negative keywords in Google Ads to prevent wasted ad spend.",
    ],
    faqHeading: "Keyword Mixer Questions",
    faq: [
      { q: "How many keyword combinations can I generate?", a: "Up to 5,000 combinations per run are generated instantly in your browser without freezing the page." },
      { q: "Can I leave Group 3 or Group 4 empty?", a: "Yes. Empty groups are ignored automatically, so you can mix 2, 3, or 4 groups freely." },
      { q: "Is the CSV file ready for Google Ads Editor?", a: "Yes, the exported CSV uses a clean single-column keyword header that can be pasted directly into Google Ads or Keyword Planner." },
    ],
  },
  "roas-calculator": {
    heading: "ROAS, Break-Even ROAS, ROI & CAC Formula Guide",
    intro:
      "Return on Ad Spend (ROAS = Revenue / Ad Spend) measures top-line efficiency, but profitability depends on your gross profit margin. Break-Even ROAS is calculated as 1 / Gross Margin (for example, a 40% margin requires 2.50x ROAS just to break even). This calculator connects Ad Spend, CPC, CTR, CVR, AOV, and Margin to project clicks, conversions, CPA/CAC, ROI, and net profit in real time.",
    howToHeading: "How to model campaign profitability",
    howTo: [
      "Select your currency and input planned Ad Spend, average CPC, CTR (%), CVR (%), and Average Order Value (AOV).",
      "Enter your true Gross Profit Margin (%) after subtracting COGS, shipping, and payment processing fees.",
      "Compare Actual ROAS against Break-Even ROAS in the live chart, and use Share Link to send scenarios to stakeholders.",
    ],
    tipsHeading: "Practical marketing tips",
    tips: [
      "Never judge a campaign by ROAS alone—a 3.0x ROAS is profitable at a 50% margin but loses money at a 25% margin.",
      "Improving landing page CVR from 2% to 3% lowers CPA by 33% without spending an extra dollar on ads.",
      "For subscription or repeat-purchase brands, evaluate CAC against Customer Lifetime Value (LTV), not just first-order AOV.",
    ],
    faqHeading: "ROAS & ROI Calculator Questions",
    faq: [
      { q: "What is the difference between ROAS and ROI?", a: "ROAS compares gross revenue to ad spend (Revenue ÷ Ad Spend), while ROI measures net profit percentage after product costs ((Gross Profit − Ad Spend) ÷ Ad Spend × 100)." },
      { q: "How is Break-Even ROAS calculated?", a: "Break-Even ROAS equals 100 ÷ Gross Profit Margin (%). If your margin is 50%, your Break-Even ROAS is 2.00x (200%)." },
      { q: "What is a good ROAS benchmark?", a: "A common e-commerce benchmark is 3x to 4x, but the right target always depends on your unit economics and repeat purchase rate." },
    ],
  },
};

export default en;
