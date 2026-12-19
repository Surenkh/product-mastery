import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC = path.join(ROOT, 'public');
const SITE_URL = 'https://productmastery.app';

const REQUIRED_BOTS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Claude-SearchBot',
  'Applebot',
];

const LEGAL_FILES = ['terms.html', 'privacy.html', 'refund.html', 'contact.html'];
const HUB_FILES = [
  'product-course/index.html',
  'ai-hub/index.html',
  'quiz-arena/index.html',
];
const VERIFIED_PROFILE_URLS = [
  'https://www.linkedin.com/company/productmastery-app/',
  'https://www.indiehackers.com/product/product-mastery',
  'https://x.com/ProductMastery_',
  'https://www.crunchbase.com/organization/product-mastery',
];
const REQUIRED_RASTER_PREVIEWS = new Map([
  ['index.html', '/og-image.webp'],
  ['product-course/index.html', '/og-product-course.webp'],
  ['ai-hub/index.html', '/og-ai-hub.webp'],
  ['quiz-arena/index.html', '/og-quiz-arena.webp'],
]);

const NAMED_ENTITIES = {
  amp: '&',
  apos: "'",
  copy: '©',
  gt: '>',
  hellip: '…',
  ldquo: '“',
  lsquo: '‘',
  lt: '<',
  mdash: '—',
  nbsp: ' ',
  ndash: '–',
  quot: '"',
  rdquo: '”',
  rsquo: '’',
  rarr: '→',
};

function decodeEntities(value) {
  return String(value).replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const code =
        entity[1].toLowerCase() === 'x'
          ? Number.parseInt(entity.slice(2), 16)
          : Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function normalizeText(value) {
  return decodeEntities(value).replace(/\s+/g, ' ').trim();
}

function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(html) {
  const text = decodeEntities(visibleText(html));
  return (text.match(/[A-Za-z0-9]+(?:['’\-][A-Za-z0-9]+)*/g) ?? []).length;
}

function getTags(html, tagName) {
  const regex = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  return html.match(regex) ?? [];
}

function parseAttributes(tag) {
  const attributes = {};
  const regex = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let match;
  while ((match = regex.exec(tag))) {
    attributes[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? '');
  }
  return attributes;
}

function getMeta(html, name) {
  for (const tag of getTags(html, 'meta')) {
    const attributes = parseAttributes(tag);
    if (
      (attributes.name && attributes.name.toLowerCase() === name.toLowerCase()) ||
      (attributes.property && attributes.property.toLowerCase() === name.toLowerCase())
    ) {
      return attributes.content ?? '';
    }
  }
  return null;
}

function getCanonical(html) {
  for (const tag of getTags(html, 'link')) {
    const attributes = parseAttributes(tag);
    if ((attributes.rel ?? '').toLowerCase().split(/\s+/).includes('canonical')) {
      return attributes.href ?? '';
    }
  }
  return null;
}

function getJsonLd(html) {
  const documents = [];
  const regex =
    /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html))) {
    documents.push(JSON.parse(match[1].trim()));
  }
  return documents;
}

function collectSchemaNodes(documents) {
  const nodes = [];
  for (const document of documents) {
    if (Array.isArray(document['@graph'])) nodes.push(...document['@graph']);
    else if (Array.isArray(document)) nodes.push(...document);
    else nodes.push(document);
  }
  return nodes;
}

function schemaTypes(nodes) {
  const types = new Set();
  for (const node of nodes) {
    const value = node?.['@type'];
    if (Array.isArray(value)) value.forEach((type) => types.add(type));
    else if (typeof value === 'string') types.add(value);
  }
  return types;
}

async function walkFiles(directory, base = directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(absolutePath, base)));
    } else if (entry.isFile()) {
      files.push(path.relative(base, absolutePath).split(path.sep).join('/'));
    }
  }
  return files;
}

function filePathToUrlPath(filePath) {
  if (filePath === 'index.html') return '/';
  if (filePath.endsWith('/index.html')) {
    return `/${filePath.slice(0, -'index.html'.length)}`;
  }
  return `/${filePath}`;
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const failures = [];
  const warnings = [];
  const fail = (message) => failures.push(message);
  const warn = (message) => warnings.push(message);

  if (!(await fileExists(path.join(DIST, 'index.html')))) {
    console.error('dist/index.html is missing. Run npm run build first.');
    process.exitCode = 1;
    return;
  }

  const distFiles = new Set(await walkFiles(DIST));
  const lessonFiles = [...distFiles]
    .filter((file) => /^lessons\/[^/]+\/index\.html$/.test(file))
    .sort();
  const aiFiles = [...distFiles]
    .filter((file) => /^ai-courses\/[^/]+\/index\.html$/.test(file))
    .sort();

  const generatedFiles = [
    'index.html',
    ...HUB_FILES,
    ...lessonFiles,
    ...aiFiles,
  ];
  const generatedFileSet = new Set(generatedFiles);

  if (lessonFiles.length !== 10) {
    fail(`Expected 10 live lesson pages, found ${lessonFiles.length} in dist/lessons/.`);
  }
  if (aiFiles.length !== 30) {
    fail(`Expected 30 AI course pages, found ${aiFiles.length} in dist/ai-courses/.`);
  }
  for (const hubFile of HUB_FILES) {
    if (!distFiles.has(hubFile)) fail(`Missing hub page: dist/${hubFile}`);
  }
  for (const legalFile of LEGAL_FILES) {
    if (!distFiles.has(legalFile)) fail(`Missing legal page: dist/${legalFile}`);
  }

  const titleMap = new Map();
  const descriptionMap = new Map();
  const canonicalMap = new Map();
  const canonicalUrls = new Set();

  const auditPage = async (filePath, strict) => {
    const source = await fs.readFile(path.join(DIST, filePath), 'utf8');
    const expectedUrlPath = filePathToUrlPath(filePath);
    const expectedCanonical = `${SITE_URL}${expectedUrlPath}`;
    const title = normalizeText((source.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) ?? [])[1] ?? '');
    const description = getMeta(source, 'description') ?? '';
    const canonical = getCanonical(source);
    const robots = getMeta(source, 'robots') ?? '';
    const ogTitle = getMeta(source, 'og:title');
    const ogDescription = getMeta(source, 'og:description');
    const twitterTitle = getMeta(source, 'twitter:title');
    const twitterDescription = getMeta(source, 'twitter:description');
    const h1Count = (source.match(/<h1\b/gi) ?? []).length;

    if (!title) fail(`${filePath}: missing <title>.`);
    if (!description) fail(`${filePath}: missing meta description.`);
    if (!canonical) fail(`${filePath}: missing canonical link.`);
    if (canonical !== expectedCanonical) {
      fail(`${filePath}: canonical is "${canonical}", expected "${expectedCanonical}".`);
    }
    if (canonical) {
      try {
        const parsed = new URL(canonical);
        if (parsed.origin !== SITE_URL) {
          fail(`${filePath}: canonical must use the ${SITE_URL} origin.`);
        }
      } catch {
        fail(`${filePath}: canonical is not a valid absolute URL (${canonical}).`);
      }
    }
    if (!(robots.toLowerCase().includes('index') && robots.toLowerCase().includes('follow'))) {
      fail(`${filePath}: robots meta must allow index, follow.`);
    }
    if (!robots.includes('max-video-preview:-1')) {
      fail(`${filePath}: robots meta must include max-video-preview:-1.`);
    }
    if (strict) {
      if (title.length < 50 || title.length > 60) {
        fail(`${filePath}: title length ${title.length} is outside 50-60 characters.`);
      }
      if (description.length < 140 || description.length > 160) {
        fail(
          `${filePath}: description length ${description.length} is outside 140-160 characters.`
        );
      }
      if (!ogTitle || !ogDescription || !twitterTitle || !twitterDescription) {
        fail(`${filePath}: missing Open Graph or Twitter tags.`);
      }
      const ogImage = getMeta(source, 'og:image');
      if (!ogImage) {
        fail(`${filePath}: missing og:image.`);
      } else {
        try {
          const parsedImage = new URL(ogImage);
          if (parsedImage.origin !== SITE_URL) {
            fail(`${filePath}: og:image must use the ${SITE_URL} origin.`);
          } else if (!distFiles.has(parsedImage.pathname.slice(1))) {
            fail(`${filePath}: og:image points to a missing file (${ogImage}).`);
          }
        } catch {
          fail(`${filePath}: og:image is not a valid absolute URL (${ogImage}).`);
        }
      }
      if (h1Count !== 1) {
        fail(`${filePath}: expected exactly one <h1>, found ${h1Count}.`);
      }

      if (filePath !== 'index.html') {
        const figureCount = (source.match(/<figure\b[^>]*class="seo-figure"/gi) ?? []).length;
        if (figureCount !== 1) {
          fail(`${filePath}: expected exactly one inline .seo-figure diagram, found ${figureCount}.`);
        }
        const mainMatchForFigure = source.match(/<main\b[\s\S]*?<\/main>/i);
        if (
          mainMatchForFigure &&
          !/<figure\b[^>]*class="seo-figure"/i.test(mainMatchForFigure[0])
        ) {
          fail(`${filePath}: inline .seo-figure diagram must be inside <main>.`);
        }
      }

      const mainMatch = source.match(/<main\b[\s\S]*?<\/main>/i);
      const textTarget = mainMatch ? mainMatch[0] : source;
      const words = wordCount(textTarget);
      if (words < 250) {
        fail(`${filePath}: only ${words} readable words; expected at least 250.`);
      }

      let documents;
      try {
        documents = getJsonLd(source);
      } catch (error) {
        fail(`${filePath}: invalid JSON-LD (${error.message}).`);
        documents = [];
      }
      if (documents.length === 0) {
        fail(`${filePath}: no JSON-LD found.`);
      } else {
        const nodes = collectSchemaNodes(documents);
        const types = schemaTypes(nodes);
        if (!types.has('BreadcrumbList')) {
          fail(`${filePath}: JSON-LD is missing BreadcrumbList.`);
        }
        if (!types.has('FAQPage')) {
          fail(`${filePath}: JSON-LD is missing FAQPage.`);
        }
        if (!types.has('Course') && !types.has('LearningResource')) {
          fail(`${filePath}: JSON-LD is missing Course or LearningResource.`);
        }
        for (const node of nodes) {
          if (node['@type'] === 'FAQPage' && !(node.mainEntity?.length > 0)) {
            fail(`${filePath}: FAQPage JSON-LD has no questions.`);
          }
        }
        const organization = nodes.find(
          (node) => node['@type'] === 'EducationalOrganization'
        );
        if (!organization) {
          fail(`${filePath}: JSON-LD is missing EducationalOrganization.`);
        } else {
          if (!organization.logo?.url) {
            fail(`${filePath}: EducationalOrganization JSON-LD is missing logo.`);
          }
          if (!Array.isArray(organization.sameAs)) {
            fail(`${filePath}: EducationalOrganization JSON-LD must expose a sameAs array.`);
          } else {
            for (const profileUrl of VERIFIED_PROFILE_URLS) {
              if (!organization.sameAs.includes(profileUrl)) {
                fail(
                  `${filePath}: EducationalOrganization sameAs is missing the verified profile ${profileUrl}.`
                );
              }
            }
          }
        }
        for (const node of nodes.filter((candidate) => candidate['@type'] === 'Course')) {
          const courseId = node['@id'] ?? node.name ?? '(unnamed course)';
          if (!node.hasCourseInstance) {
            fail(`${filePath}: Course "${courseId}" is missing hasCourseInstance.`);
          }
          const offers = Array.isArray(node.offers) ? node.offers : [];
          if (
            !offers.some((offer) => String(offer.price) === '8.99' && offer.priceCurrency === 'USD')
          ) {
            fail(`${filePath}: Course "${courseId}" is missing a valid USD Pro offer.`);
          }
        }
        if (!nodes.some((node) => node['@type'] === 'WebPage')) {
          fail(`${filePath}: JSON-LD is missing WebPage.`);
        }
        for (const node of nodes.filter((candidate) =>
          ['WebPage', 'Course', 'LearningResource'].includes(candidate['@type'])
        )) {
          const nodeLabel = `${node['@type']} "${node['@id'] ?? node.name ?? '(unnamed)'}"`;
          const image = node.image;
          if (!image || image['@type'] !== 'ImageObject' || typeof image.url !== 'string') {
            fail(`${filePath}: ${nodeLabel} JSON-LD is missing an ImageObject image.`);
            continue;
          }
          try {
            const parsedImage = new URL(image.url);
            if (parsedImage.origin !== SITE_URL) {
              fail(`${filePath}: ${nodeLabel} image must use the ${SITE_URL} origin.`);
            } else if (!distFiles.has(parsedImage.pathname.slice(1))) {
              fail(
                `${filePath}: ${nodeLabel} image points to a missing file (${image.url}).`
              );
            }
          } catch {
            fail(`${filePath}: ${nodeLabel} image is not a valid absolute URL (${image.url}).`);
          }
          if (Number(image.width) !== 1200 || Number(image.height) !== 630) {
            fail(`${filePath}: ${nodeLabel} image must declare width 1200 and height 630.`);
          }
          if (
            typeof image.caption !== 'string' ||
            image.caption.trim().split(/\s+/).length < 8
          ) {
            fail(`${filePath}: ${nodeLabel} image is missing a descriptive caption.`);
          } else if (image.caption.includes('\u2014')) {
            fail(`${filePath}: ${nodeLabel} image caption contains an em dash.`);
          }
        }
      }

      const requiredPreviewPath = REQUIRED_RASTER_PREVIEWS.get(filePath);
      if (requiredPreviewPath) {
        if (!distFiles.has(requiredPreviewPath.slice(1))) {
          fail(`${filePath}: raster preview is missing at ${requiredPreviewPath}.`);
        }
        const previewImages = getTags(source, 'img')
          .map(parseAttributes)
          .filter((attributes) => attributes.src === requiredPreviewPath);
        if (previewImages.length !== 1) {
          fail(
            `${filePath}: expected exactly one crawlable <img> for ${requiredPreviewPath}, found ${previewImages.length}.`
          );
        } else {
          const [previewImage] = previewImages;
          if (previewImage.width !== '1200' || previewImage.height !== '630') {
            fail(`${filePath}: raster preview must declare width="1200" and height="630".`);
          }
          if (previewImage.loading !== 'lazy') {
            fail(`${filePath}: raster preview must use loading="lazy".`);
          }
          if (previewImage.decoding !== 'async') {
            fail(`${filePath}: raster preview must use decoding="async".`);
          }
          const altWords = (previewImage.alt ?? '').trim().split(/\s+/).filter(Boolean).length;
          if (altWords < 8) {
            fail(`${filePath}: raster preview needs a descriptive, keyword-rich alt text.`);
          } else if ((previewImage.alt ?? '').includes('\u2014')) {
            fail(`${filePath}: raster preview alt text contains an em dash.`);
          }
        }
      }

      if (filePath.startsWith('ai-courses/')) {
        const answerMatch = source.match(
          /<div[^>]*data-direct-answer[^>]*>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i
        );
        const answerWords = wordCount(answerMatch?.[1] ?? '');
        if (answerWords < 40 || answerWords > 60) {
          fail(`${filePath}: direct answer is ${answerWords} words; expected 40-60.`);
        }
      }

      if (titleMap.has(title)) {
        fail(`${filePath}: duplicate title also used by ${titleMap.get(title)}.`);
      } else {
        titleMap.set(title, filePath);
      }
      if (descriptionMap.has(description)) {
        fail(
          `${filePath}: duplicate meta description also used by ${descriptionMap.get(description)}.`
        );
      } else {
        descriptionMap.set(description, filePath);
      }
      canonicalMap.set(filePath, canonical);
      canonicalUrls.add(canonical);
    }

    for (const tag of getTags(source, 'a')) {
      const attributes = parseAttributes(tag);
      const href = attributes.href;
      if (!href) continue;
      if (/^(?:mailto:|tel:|javascript:)/i.test(href)) continue;
      let url;
      try {
        url = new URL(href, `${SITE_URL}${expectedUrlPath}`);
      } catch {
        fail(`${filePath}: invalid internal link "${href}".`);
        continue;
      }
      if (url.origin !== SITE_URL) continue;
      const decodedPath = decodeURIComponent(url.pathname);
      let target;
      if (!decodedPath || decodedPath === '/') target = 'index.html';
      else if (decodedPath.endsWith('/')) target = `${decodedPath.slice(1)}index.html`;
      else target = decodedPath.slice(1);
      if (!distFiles.has(target)) {
        fail(`${filePath}: broken internal link "${href}" -> missing dist/${target}.`);
      }
    }
  };

  for (const filePath of generatedFiles) {
    await auditPage(filePath, true);
  }

  // Static legal pages are not generated by the SEO build, but they are linked
  // throughout the site and must still contain one semantic H1.
  for (const legalFile of LEGAL_FILES) {
    if (!distFiles.has(legalFile)) continue;
    const source = await fs.readFile(path.join(DIST, legalFile), 'utf8');
    const title = normalizeText((source.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) ?? [])[1] ?? '');
    const h1Count = (source.match(/<h1\b/gi) ?? []).length;
    if (!title) fail(`${legalFile}: missing <title>.`);
    if (h1Count !== 1) fail(`${legalFile}: expected exactly one <h1>, found ${h1Count}.`);
  }

  const homepageSource = await fs.readFile(path.join(DIST, 'index.html'), 'utf8');
  if (!homepageSource.includes('data-prerender="landing"')) {
    fail('dist/index.html does not contain the prerendered landing snapshot.');
  }
  if ((homepageSource.match(/<h1\b/gi) ?? []).length !== 1) {
    fail('dist/index.html must contain exactly one <h1> after prerendering.');
  }
  if (wordCount(homepageSource) < 250) {
    fail('dist/index.html contains fewer than 250 readable words after prerendering.');
  }

  // Sitemap
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  const publicSitemapPath = path.join(PUBLIC, 'sitemap.xml');
  if (!(await fileExists(sitemapPath))) {
    fail('dist/sitemap.xml is missing.');
  } else {
    const sitemap = await fs.readFile(sitemapPath, 'utf8');
    if (!sitemap.includes('<urlset') || !sitemap.includes('</urlset>')) {
      fail('dist/sitemap.xml is not a valid urlset document.');
    }
    const urlBlocks = sitemap.match(/<url>[\s\S]*?<\/url>/gi) ?? [];
    const sitemapUrls = [];
    if (!sitemap.includes('<loc>')) fail('dist/sitemap.xml has no <loc> entries.');
    for (const block of urlBlocks) {
      const loc = decodeEntities((block.match(/<loc>([\s\S]*?)<\/loc>/i) ?? [])[1] ?? '').trim();
      const lastmod = (block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i) ?? [])[1]?.trim();
      if (!loc || !loc.startsWith(`${SITE_URL}/`)) {
        fail(`sitemap: invalid loc "${loc}".`);
      }
      if (!lastmod || !/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) {
        fail(`sitemap: invalid or missing lastmod for "${loc}".`);
      }
      sitemapUrls.push(loc);
    }
    if (new Set(sitemapUrls).size !== sitemapUrls.length) {
      fail('sitemap: duplicate URLs found.');
    }
    const expectedSitemapUrls = new Set([
      ...generatedFiles.map((file) => `${SITE_URL}${filePathToUrlPath(file)}`),
      ...LEGAL_FILES.map((file) => `${SITE_URL}/${file}`),
    ]);
    for (const expected of expectedSitemapUrls) {
      if (!sitemapUrls.includes(expected)) fail(`sitemap: missing ${expected}.`);
    }
    for (const actual of sitemapUrls) {
      if (!expectedSitemapUrls.has(actual)) fail(`sitemap: unexpected URL ${actual}.`);
    }
    if (sitemapUrls.length !== expectedSitemapUrls.size) {
      fail(
        `sitemap: expected ${expectedSitemapUrls.size} URLs, found ${sitemapUrls.length}.`
      );
    }
    if (await fileExists(publicSitemapPath)) {
      const publicSitemap = await fs.readFile(publicSitemapPath, 'utf8');
      if (publicSitemap !== sitemap) {
        fail('public/sitemap.xml and dist/sitemap.xml are out of sync.');
      }
    } else {
      fail('public/sitemap.xml is missing.');
    }
  }

  // robots.txt
  const robotsPath = path.join(DIST, 'robots.txt');
  if (!(await fileExists(robotsPath))) {
    fail('dist/robots.txt is missing.');
  } else {
    const robots = await fs.readFile(robotsPath, 'utf8');
    for (const bot of REQUIRED_BOTS) {
      if (!new RegExp(`User-agent:\\s*${bot}\\b`, 'i').test(robots)) {
        fail(`robots.txt: missing explicit allow group for ${bot}.`);
      }
    }
    if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
      fail('robots.txt: missing Sitemap directive.');
    }
    const publicRobotsPath = path.join(PUBLIC, 'robots.txt');
    if (!(await fileExists(publicRobotsPath))) {
      fail('public/robots.txt is missing.');
    } else if ((await fs.readFile(publicRobotsPath, 'utf8')) !== robots) {
      fail('public/robots.txt and dist/robots.txt are out of sync.');
    }
  }

  // llms.txt + llms-full.txt
  for (const name of ['llms.txt', 'llms-full.txt']) {
    const distPath = path.join(DIST, name);
    const publicPath = path.join(PUBLIC, name);
    if (!(await fileExists(distPath))) {
      fail(`dist/${name} is missing.`);
      continue;
    }
    if (!(await fileExists(publicPath))) {
      fail(`public/${name} is missing.`);
      continue;
    }
    const distContents = await fs.readFile(distPath, 'utf8');
    const publicContents = await fs.readFile(publicPath, 'utf8');
    if (!distContents.trim()) fail(`dist/${name} is empty.`);
    if (distContents !== publicContents) {
      fail(`public/${name} and dist/${name} are out of sync.`);
    }
  }

  const llmsPath = path.join(DIST, 'llms.txt');
  if (await fileExists(llmsPath)) {
    const llms = await fs.readFile(llmsPath, 'utf8');
    for (const required of [
      `${SITE_URL}/product-course/`,
      `${SITE_URL}/ai-hub/`,
      `${SITE_URL}/quiz-arena/`,
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/llms-full.txt`,
      'Product Mastery Pro',
    ]) {
      if (!llms.includes(required)) fail(`llms.txt is missing "${required}".`);
    }
  }

  const llmsFullPath = path.join(DIST, 'llms-full.txt');
  if (await fileExists(llmsFullPath)) {
    const llmsFull = await fs.readFile(llmsFullPath, 'utf8');
    for (const file of [...lessonFiles, ...aiFiles]) {
      const url = `${SITE_URL}${filePathToUrlPath(file)}`;
      if (!llmsFull.includes(url)) {
        fail(`llms-full.txt is missing canonical URL ${url}.`);
      }
    }
  }

  if (warnings.length) {
    console.warn('Warnings:');
    for (const warning of warnings) console.warn(`  - ${warning}`);
  }

  if (failures.length) {
    console.error(`SEO audit failed with ${failures.length} issue(s):`);
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exitCode = 1;
    return;
  }

  console.log('SEO audit passed.');
  console.log(`  Generated HTML pages: ${generatedFiles.length}`);
  console.log(`  Static HTML pages present: ${distFiles.size} files`);
  console.log(`  Canonicals checked: ${canonicalUrls.size}`);
  console.log(`  Sitemap URLs: ${generatedFiles.length + LEGAL_FILES.length}`);
  console.log(`  Live lesson pages: ${lessonFiles.length}`);
  console.log(`  AI course pages: ${aiFiles.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
