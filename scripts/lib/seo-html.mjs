export const SITE_URL = 'https://productmastery.app';
export const SITE_NAME = 'Product Mastery';
export const SITE_DESCRIPTION =
  'Master modern Product Management & AI skills in 5 minutes a day. Interactive PM course, 30 visual AI courses, and 131 scenario drills. Start free.';
export const DEFAULT_LAST_MOD =
  process.env.SEO_LAST_MOD || new Date().toISOString().slice(0, 10);
export const DEFAULT_SAME_AS = [
  'https://www.linkedin.com/company/productmastery-app/',
  'https://www.indiehackers.com/product/product-mastery',
  'https://x.com/ProductMastery_',
  'https://www.crunchbase.com/organization/product-mastery',
];
export const DEFAULT_OG_IMAGE_ALT =
  'Product Mastery: interactive Product Management and AI courses';

const FAVICON_LINKS = `
    <link rel="icon" type="image/x-icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" href="/favicon-48x48.png" sizes="48x48" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
    <link rel="manifest" href="/site.webmanifest" />`;

const FONT_LINKS = `
    <link rel="preload" href="/fonts/boogaloo-latin-400.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/nunito-latin-500-800.woff2" as="font" type="font/woff2" crossorigin />`;

const SAME_AS = (process.env.SEO_SAME_AS || DEFAULT_SAME_AS.join(','))
  .split(',')
  .map((value) => value.trim())
  .filter((value) => /^https:\/\//i.test(value));

const REFERRER_ATTRIBUTION_SCRIPT = `
    <script>
      (function () {
        try {
          var key = 'pm_attribution_v1';
          var stored = {};
          try {
            var raw = window.sessionStorage.getItem(key);
            if (raw) stored = JSON.parse(raw) || {};
          } catch (error) {}

          var host = '';
          try {
            host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : '';
          } catch (error) {}
          var referrerHost = 'other';
          if (
            !host ||
            host === 'productmastery.app' ||
            host.slice(-19) === '.productmastery.app'
          ) {
            referrerHost = 'direct';
          } else {
            var labels = host.split('.');
            if (labels.indexOf('google') !== -1) referrerHost = 'google.com';
            else if (labels.indexOf('bing') !== -1) referrerHost = 'bing.com';
            else if (
              labels.indexOf('chatgpt') !== -1 ||
              host === 'chat.openai.com'
            )
              referrerHost = 'chatgpt.com';
            else if (labels.indexOf('perplexity') !== -1) referrerHost = 'perplexity.ai';
            else if (labels.indexOf('claude') !== -1) referrerHost = 'claude.ai';
            else if (labels.indexOf('linkedin') !== -1 || host === 'lnkd.in')
              referrerHost = 'linkedin.com';
          }
          if (!stored.referrer_host) stored.referrer_host = referrerHost;

          var path = (window.location.pathname || '/').replace(/\\/index\\.html$/, '/');
          if (!stored.landing_path) stored.landing_path = path;

          var params = new URLSearchParams(window.location.search || '');
          var source = (params.get('utm_source') || '').trim().slice(0, 120);
          var campaign = (params.get('utm_campaign') || '').trim().slice(0, 120);
          if (source) stored.utm_source = source;
          if (campaign) stored.utm_campaign = campaign;

          window.sessionStorage.setItem(key, JSON.stringify(stored));
        } catch (error) {}
      })();
    </script>`;

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function normalizeWhitespace(value) {
  return String(value).replace(/\s+/g, ' ').trim();
}

export function truncateAtWord(text, maxLength) {
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength + 1);
  const lastSpace = slice.lastIndexOf(' ');
  const shortened = lastSpace > 0 ? slice.slice(0, lastSpace) : slice.slice(0, maxLength);
  return shortened.replace(/[\s,;:.!?&+\-–—|]+$/u, '').trim();
}

/**
 * Pick the first title candidate inside the 50–60 character SEO window.
 * If none fit, compose a title from a base + suffix, trimming the base at a word boundary.
 */
export function fitMetaTitle(candidates, { fallbackBase, fallbackSuffix, context }) {
  const cleanedCandidates = candidates.map((candidate) => normalizeWhitespace(candidate));
  for (const candidate of cleanedCandidates) {
    if (candidate.length >= 50 && candidate.length <= 60) return candidate;
  }

  const base = normalizeWhitespace(fallbackBase);
  const rawSuffix = String(fallbackSuffix || '');
  const suffixBody = normalizeWhitespace(rawSuffix);
  const suffix = /^\s/.test(rawSuffix) && suffixBody ? ` ${suffixBody}` : suffixBody;
  const exact = normalizeWhitespace(`${base}${suffix}`);
  if (exact.length >= 50 && exact.length <= 60) return exact;

  if (exact.length > 60 && suffix.length < 60) {
    const room = 60 - suffix.length;
    const trimmedBase = truncateAtWord(base, room);
    const composed = normalizeWhitespace(`${trimmedBase}${suffix}`);
    if (composed.length >= 50 && composed.length <= 60) return composed;
  }

  throw new Error(
    `Unable to build a 50-60 character title for ${context || 'page'}. ` +
      `Candidates: ${JSON.stringify(cleanedCandidates)}; exact length ${exact.length}.`
  );
}

export function fitMetaDescription(seed, fallbackSuffix, context = 'page') {
  let text = normalizeWhitespace(seed);
  if (text.length > 160) {
    text = `${truncateAtWord(text, 159)}…`;
  }

  if (text.length < 140) {
    if (!/[.!?…]$/.test(text)) text = `${text}.`;
    const paddingWords = normalizeWhitespace(
      fallbackSuffix ||
        'Explore the frameworks, examples, and product-manager takeaways in this Product Mastery guide.'
    ).split(' ');
    for (const word of paddingWords) {
      const next = `${text} ${word}`;
      if (next.length > 160) break;
      text = next;
      if (text.length >= 140) break;
    }
  }

  if (text.length < 140 || text.length > 160) {
    throw new Error(
      `Unable to build a 140-160 character description for ${context}: got ${text.length} (${text})`
    );
  }
  return text;
}

export function jsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function imageObject({ imagePath, alt, width = 1200, height = 630 }) {
  return {
    '@type': 'ImageObject',
    url: `${SITE_URL}${imagePath}`,
    width,
    height,
    encodingFormat: /\.webp$/i.test(imagePath) ? 'image/webp' : 'image/png',
    caption: alt,
  };
}

export function organizationNode() {
  return {
    '@type': 'EducationalOrganization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    sameAs: SAME_AS,
    description:
      'Product Mastery publishes an interactive Product Management course, a 30-course visual AI Knowledge Hub, and a 131-drill Product Quiz Arena.',
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export function webPageNode({ name, description, url, image }) {
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    name,
    description,
    url,
    image,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };
}

export function buildBreadcrumbList(items, canonicalUrl) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqPage(faqs, canonicalUrl) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function renderJsonLd(nodes) {
  return `<script type="application/ld+json">${jsonForScript({
    '@context': 'https://schema.org',
    '@graph': nodes,
  })}</script>`;
}

export function renderHeader(currentNav = '') {
  const navItems = [
    { id: 'course', href: '/product-course/', label: 'Product Course' },
    { id: 'ai', href: '/ai-hub/', label: 'AI Hub' },
    { id: 'arena', href: '/quiz-arena/', label: 'Quiz Arena' },
    { id: 'pricing', href: '/#pricing', label: 'Pricing' },
  ];
  const links = navItems
    .map((item) => {
      const current = item.id === currentNav ? ' aria-current="page"' : '';
      return `<a href="${item.href}"${current}>${escapeHtml(item.label)}</a>`;
    })
    .join('\n          ');

  return `<header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="/" aria-label="Product Mastery home">
          <img class="brand-emblem" src="/favicon.svg" alt="" width="42" height="42" />
          <span class="brand-copy">
            <span class="brand-name">Product Mastery</span>
            <span class="brand-sub">Big Fat Product Notes</span>
          </span>
        </a>
        <nav class="site-nav" aria-label="Main navigation">
          ${links}
          <a href="/#auth/signin">Sign In</a>
          <a class="button button--small" href="/#auth/signup">Try Free</a>
        </nav>
      </div>
    </header>`;
}

export function renderFooter() {
  return `<footer class="site-footer">
      <div class="wrap footer-grid">
        <div>
          <div class="footer-links" aria-label="Explore Product Mastery">
            <a href="/product-course/">Product Course</a>
            <a href="/ai-hub/">AI Knowledge Hub</a>
            <a href="/quiz-arena/">Quiz Arena</a>
            <a href="/#pricing">Pricing</a>
          </div>
          <div class="footer-links" aria-label="Legal and support">
            <a href="/terms.html">Terms of Service</a>
            <a href="/privacy.html">Privacy Policy</a>
            <a href="/refund.html">Refund Policy</a>
            <a href="/contact.html">Contact</a>
            <a href="/sitemap.xml">Sitemap</a>
            <a href="/llms.txt">LLM Index</a>
            <button type="button" class="footer-link-button" onclick="if (window.pmOpenConsent) window.pmOpenConsent()">Cookie settings</button>
          </div>
          <p class="footer-copy">© 2026 Product Mastery. Big Fat Product Notes. All rights reserved.</p>
        </div>
        <p class="footer-support">
          <a href="mailto:support@productmastery.app">support@productmastery.app</a>
        </p>
      </div>
    </footer>`;
}

export function renderBreadcrumbs(items) {
  const parts = [];
  items.forEach((item, index) => {
    if (index > 0) parts.push('<span aria-hidden="true">/</span>');
    if (index === items.length - 1) {
      parts.push(`<span aria-current="page">${escapeHtml(item.name)}</span>`);
    } else {
      parts.push(`<a href="${item.path}">${escapeHtml(item.name)}</a>`);
    }
  });
  return `<nav class="seo-breadcrumbs" aria-label="Breadcrumb">${parts.join(' ')}</nav>`;
}

export function renderFaqSection(faqs, slug = 'faq') {
  const items = faqs
    .map(
      (faq, index) =>
        `<details class="seo-faq-item"${index === 0 ? ' open' : ''}>
            <summary>${escapeHtml(faq.question)}</summary>
            <p>${escapeHtml(faq.answer)}</p>
          </details>`
    )
    .join('\n          ');

  return `<section class="seo-section seo-faq" aria-labelledby="${slug}-heading">
        <h2 id="${slug}-heading">Frequently asked questions</h2>
        <div class="seo-faq-list">
          ${items}
        </div>
      </section>`;
}

export function renderPage({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImagePath = '/og-image.png',
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  schemaImagePath = ogImagePath,
  currentNav = '',
  jsonLdNodes,
  body,
}) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const pageImage = imageObject({ imagePath: schemaImagePath, alt: imageAlt });
  const allJsonLdNodes = [
    organizationNode(),
    websiteNode(),
    webPageNode({ name: title, description, url: canonicalUrl, image: pageImage }),
    ...jsonLdNodes,
  ];
  const jsonLd = renderJsonLd(allJsonLdNodes);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
${FAVICON_LINKS}
    <meta name="theme-color" content="#006633" />
    <meta property="og:type" content="${escapeHtml(ogType)}" />
    <meta property="og:site_name" content="${SITE_NAME}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${SITE_URL}${ogImagePath}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${escapeHtml(canonicalUrl)}" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${SITE_URL}${ogImagePath}" />
${FONT_LINKS}
    <link rel="stylesheet" href="/legal.css" />
    <link rel="stylesheet" href="/seo.css" />
    <link rel="stylesheet" href="/pm-consent.css" />
    ${jsonLd}
    ${REFERRER_ATTRIBUTION_SCRIPT}
    <script src="/pm-consent.js" defer></script>
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    ${renderHeader(currentNav)}
    <main id="main" class="seo-page">
      <div class="wrap">
        ${body}
      </div>
    </main>
    ${renderFooter()}
  </body>
</html>
`;
}
