import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import {
  SITE_URL,
  DEFAULT_LAST_MOD,
  escapeHtml,
  normalizeWhitespace,
  fitMetaTitle,
  fitMetaDescription,
  buildBreadcrumbList,
  buildFaqPage,
  imageObject,
  renderPage,
  renderBreadcrumbs,
  renderFaqSection,
} from './lib/seo-html.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');
const esc = escapeHtml;

// Branded card previews are also the WebP images exposed in WebPage and Course
// JSON-LD. Keep one copy source so the alt text, figcaption, and schema agree.
const PREVIEW_IMAGES = {
  productCourse: {
    path: '/og-product-course.webp',
    alt: 'Product Management 7-pillar course overview: live lessons, 59 worked examples, and an outcome-driven curriculum for product managers',
    caption:
      'The Product Management course path connects seven pillars, with live lessons and worked examples available to study today.',
  },
  aiHub: {
    path: '/og-ai-hub.webp',
    alt: 'AI for Product Managers overview: 30 visual AI courses across 5 tracks covering ML foundations, RAG, MCP, agent teams, and enterprise AI',
    caption:
      'The AI Knowledge Hub maps 30 visual AI courses into five tracks, from ML foundations and RAG to MCP and multi-agent systems.',
  },
  quizArena: {
    path: '/og-quiz-arena.webp',
    alt: 'Product Quiz Arena overview: 131 scenario-based Product Management drills with four options, detailed explanations, and free guest practice',
    caption:
      'Practice Product Management judgment with 131 scenario-based Quiz Arena drills, each with an explanation for every answer option.',
  },
};

function renderPreviewFigure(preview) {
  return `<figure class="seo-card-preview">
        <img src="${preview.path}" alt="${esc(preview.alt)}" width="1200" height="630" loading="lazy" decoding="async" />
        <figcaption>${esc(preview.caption)}</figcaption>
      </figure>`;
}

const AI_TRACK_MODULES = [
  ['/src/data/aiTracks/track1.ts', 'TRACK_1_COURSES'],
  ['/src/data/aiTracks/track2.ts', 'TRACK_2_COURSES'],
  ['/src/data/aiTracks/track3.ts', 'TRACK_3_COURSES'],
  ['/src/data/aiTracks/track4.ts', 'TRACK_4_COURSES'],
  ['/src/data/aiTracks/track5.ts', 'TRACK_5_COURSES'],
];

const LESSON_H1_TITLES = {
  '1.1': 'Feature Factories vs Empowered Teams',
  '1.2': 'The Product Manager Role',
  '1.3': 'Vision, Strategy & Outcome OKRs',
  '2.1': 'Problem Space vs Solution Space',
  '2.2': 'Market Segmentation & Motivation',
  '2.3': 'Underserved Needs & Value Propositions',
  '2.4': 'Customer Discovery Interviews',
  '3.1': 'Mental Models & Affordances',
  '3.2': 'Scannable, Error-Proof UX',
  '3.3': 'Ethical Habit-Forming Products',
};

function padNumber(value, width = 2) {
  return String(value).padStart(width, '0');
}

function isoDuration(minutes) {
  return `PT${minutes}M`;
}

function wordCount(text) {
  return normalizeWhitespace(text).split(/\s+/).filter(Boolean).length;
}

function ensureSentence(text) {
  const normalized = normalizeWhitespace(text);
  return /[.!?…]$/.test(normalized) ? normalized : `${normalized}.`;
}

function priceToNumber(cents) {
  return (cents / 100).toFixed(2);
}

function countPracticalExamples(lesson) {
  let count = 0;
  for (const chapter of lesson.chapters ?? []) {
    for (const block of chapter.blocks ?? []) {
      if (block.type === 'concept' && block.practicalExample) count += 1;
    }
  }
  return count;
}

function aiCoursePath(meta) {
  return `/ai-courses/${padNumber(meta.number)}-${meta.slug}/`;
}

function lessonPath(topic) {
  return `/lessons/${topic.slug}/`;
}

function renderActions({ primaryLabel, primaryHref, secondaryLabel, secondaryHref }) {
  const secondary = secondaryLabel
    ? `<a class="seo-text-link" href="${esc(secondaryHref)}">${esc(secondaryLabel)}</a>`
    : '';
  return `<div class="seo-actions">
            <a class="button seo-button-primary" href="${esc(primaryHref)}">${esc(primaryLabel)}</a>
            ${secondary}
          </div>`;
}

function renderMetaChips(chips) {
  return `<div class="seo-meta-row">${chips
    .map((chip) => `<span class="seo-chip">${esc(chip)}</span>`)
    .join('')}</div>`;
}

function renderAtAGlance(items) {
  return `<aside class="seo-side-card">
            <h2>At a glance</h2>
            <dl>
              ${items
                .map(
                  ([label, value]) =>
                    `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`
                )
                .join('')}
            </dl>
          </aside>`;
}

function renderDirectAnswer(text, { label = 'Direct answer', marker = false } = {}) {
  const markerAttr = marker ? ' data-direct-answer' : '';
  return `<div class="seo-direct-answer"${markerAttr}>
            <span class="seo-direct-answer-label">${esc(label)}</span>
            <p>${esc(text)}</p>
          </div>`;
}

function renderCtaPanel({ heading, lead, primaryLabel, primaryHref, secondaryLabel, secondaryHref }) {
  const secondary = secondaryLabel
    ? `<a class="seo-text-link" href="${esc(secondaryHref)}">${esc(secondaryLabel)}</a>`
    : '';
  return `<section class="seo-cta-panel" aria-labelledby="seo-cta-heading">
        <div class="seo-cta-copy">
          <p class="seo-kicker">Product Mastery app</p>
          <h2 id="seo-cta-heading">${esc(heading)}</h2>
          <p>${esc(lead)}</p>
        </div>
        <div class="seo-cta-actions">
          <a class="button seo-button-primary" href="${esc(primaryHref)}">${esc(primaryLabel)}</a>
          ${secondary}
        </div>
      </section>`;
}

function wrapSvgLines(value, maxChars, maxLines = 2) {
  const words = normalizeWhitespace(value).split(' ').filter(Boolean);
  const lines = [];
  while (words.length > 0 && lines.length < maxLines) {
    let line = '';
    while (words.length > 0) {
      const next = line ? `${line} ${words[0]}` : words[0];
      if (next.length > maxChars && line) break;
      line = next;
      words.shift();
    }
    if (!line) line = words.shift() ?? '';
    lines.push(line);
  }
  if (words.length > 0 && lines.length > 0) {
    const last = lines.length - 1;
    lines[last] = `${lines[last].replace(/[.,;:]+$/, '')}…`;
  }
  return lines;
}

function renderSvgLines(lines, x, y, lineHeight, className) {
  return `<text x="${x}" y="${y}" class="${className}">${lines
    .map(
      (line, index) =>
        `<tspan x="${x}"${index === 0 ? '' : ` dy="${lineHeight}"`}>${esc(line)}</tspan>`
    )
    .join('')}</text>`;
}

function renderNotebookFigure({ title, caption, nodes }) {
  const count = nodes.length;
  const gap = count >= 7 ? 12 : count >= 5 ? 18 : count >= 4 ? 22 : 44;
  const startX = 34;
  const cardWidth = Math.floor((1000 - startX * 2 - gap * (count - 1)) / count);
  const cardY = 96;
  const cardHeight = 116;
  const centerY = cardY + cardHeight / 2;
  const firstCenter = startX + cardWidth / 2;
  const lastCenter = 1000 - startX - cardWidth / 2;
  const rules = [52, 100, 148, 196]
    .map((y) => `<line x1="14" y1="${y}" x2="986" y2="${y}" />`)
    .join('');
  const cards = nodes
    .map((node, index) => {
      const x = startX + index * (cardWidth + gap);
      const labelChars = Math.max(8, Math.floor(cardWidth / 11));
      const lines = wrapSvgLines(node.label, labelChars, 2);
      const badge = node.badge
        ? `<text x="${x + 14}" y="${cardY + 30}" class="seo-diagram-badge">${esc(node.badge)}</text>`
        : '';
      const sub = node.sub
        ? `<text x="${x + 14}" y="${cardY + cardHeight - 14}" class="seo-diagram-sub">${esc(
            node.sub
          )}</text>`
        : '';
      return `<g>
        <rect x="${x}" y="${cardY}" width="${cardWidth}" height="${cardHeight}" rx="10" fill="${
        node.fill || '#fffdf7'
      }" class="seo-diagram-card" />
        <rect x="${x + 12}" y="${cardY + 10}" width="${cardWidth - 24}" height="7" rx="3.5" fill="${
        node.accent || '#006633'
      }" />
        ${badge}
        ${renderSvgLines(lines, x + 14, cardY + (node.badge ? 58 : 50), 24, 'seo-diagram-label')}
        ${sub}
      </g>`;
    })
    .join('\n');
  const ariaLabel = `${title}. ${caption}`;

  return `<figure class="seo-figure">
        <svg viewBox="0 0 1000 250" role="img" aria-label="${esc(ariaLabel)}" class="seo-diagram${
          count >= 5 ? ' seo-diagram--dense' : ''
        }">
          <title>${esc(title)}</title>
          <desc>${esc(caption)}</desc>
          <g class="seo-diagram-rules" aria-hidden="true">${rules}</g>
          <line x1="24" y1="14" x2="24" y2="236" class="seo-diagram-margin" />
          <text x="34" y="28" class="seo-diagram-kicker">Product Mastery · Visual guide</text>
          <text x="34" y="68" class="seo-diagram-title">${esc(title)}</text>
          <path class="seo-diagram-spine" d="M ${firstCenter} ${centerY} H ${lastCenter}" />
          ${cards}
        </svg>
        <figcaption>${esc(caption)}</figcaption>
      </figure>`;
}

function renderProductCourseFigure(pillars, livePillars) {
  const shortLabels = [
    'Foundations',
    'Discovery',
    'Design',
    'Validation',
    'Analytics',
    'Growth',
    'Leadership',
  ];
  const liveIds = new Set(livePillars.map((pillar) => pillar.id));
  return renderNotebookFigure({
    title: 'The 7-pillar Product Management path',
    caption:
      'Seven connected pillars: Pillars 1-3 are live today with 10 lessons, while Pillars 4-7 are on the roadmap.',
    nodes: pillars.map((pillar, index) => ({
      badge: `P${pillar.number}`,
      label: shortLabels[index] || pillar.title,
      sub: liveIds.has(pillar.id) ? 'Live now' : 'Roadmap',
      fill: liveIds.has(pillar.id) ? '#d4f4be' : '#cceaff',
      accent: liveIds.has(pillar.id) ? '#006633' : '#005db7',
    })),
  });
}

function renderAiHubFigure(tracks) {
  const labels = ['Foundations', 'RAG & Memory', 'MCP & Skills', 'Multi-Agent', 'Enterprise AI'];
  const fills = ['#d4f4be', '#cceaff', '#ffe9bd', '#ffd9ea', '#e8dcff'];
  const accents = ['#006633', '#005db7', '#9a5200', '#b4236c', '#66429e'];
  return renderNotebookFigure({
    title: 'The AI Knowledge Hub in five tracks',
    caption:
      'Five connected tracks cover 30 visual AI courses for product managers, from foundations to the enterprise stack.',
    nodes: tracks.map((track, index) => ({
      badge: `T${track.number}`,
      label: labels[index] || track.title,
      sub: `${padNumber(track.courseNumbers[0])}-${padNumber(
        track.courseNumbers[track.courseNumbers.length - 1]
      )}`,
      fill: fills[index % fills.length],
      accent: accents[index % accents.length],
    })),
  });
}

function renderQuizArenaFigure() {
  return renderNotebookFigure({
    title: 'The Quiz Arena active-recall loop',
    caption:
      'Each Arena drill turns a realistic team scenario into a decision, then teaches the reasoning behind every answer choice.',
    nodes: [
      {
        badge: '01',
        label: 'Read the scenario',
        sub: 'A real team dilemma',
        fill: '#d4f4be',
        accent: '#006633',
      },
      {
        badge: '02',
        label: 'Choose the best move',
        sub: 'Four grounded options',
        fill: '#cceaff',
        accent: '#005db7',
      },
      {
        badge: '03',
        label: 'Learn from the explanation',
        sub: 'Why each option works',
        fill: '#ffe9bd',
        accent: '#9a5200',
      },
    ],
  });
}

function renderLessonFigure(topic, lesson) {
  const fills = ['#d4f4be', '#cceaff', '#ffd9ea', '#ffe9bd'];
  const accents = ['#006633', '#005db7', '#b4236c', '#9a5200'];
  return renderNotebookFigure({
    title: `Lesson ${topic.id} visual path`,
    caption: `A preview of Lesson ${topic.id}: ${topic.title}.`,
    nodes: lesson.chapters.slice(0, 4).map((chapter, index) => ({
      badge: chapter.number,
      label: chapter.shortNavLabel || chapter.title,
      sub: `Chapter ${index + 1}`,
      fill: fills[index % fills.length],
      accent: accents[index % accents.length],
    })),
  });
}

function renderAiCourseFigure(meta) {
  const fills = ['#d4f4be', '#cceaff', '#ffe9bd', '#ffd9ea'];
  const accents = ['#006633', '#005db7', '#9a5200', '#b4236c'];
  return renderNotebookFigure({
    title: `${meta.shortTitle} concept map`,
    caption: `Key frameworks in AI Course ${padNumber(meta.number)}: ${meta.keyTopics.join(
      ', '
    )}.`,
    nodes: meta.keyTopics.slice(0, 4).map((topic, index) => ({
      badge: `${index + 1}`.padStart(2, '0'),
      label: topic,
      sub: 'Framework',
      fill: fills[index % fills.length],
      accent: accents[index % accents.length],
    })),
  });
}

async function loadData() {
  const server = await createServer({
    root: ROOT,
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true },
    optimizeDeps: { noDiscovery: true },
  });

  try {
    const curriculum = await server.ssrLoadModule('/src/data/curriculum.ts');
    const aiHub = await server.ssrLoadModule('/src/data/aiHubCatalog.ts');
    const subscriptions = await server.ssrLoadModule('/src/data/subscriptions.ts');
    const arenaManifest = await server.ssrLoadModule('/src/data/arena/arenaManifest.ts');
    const starterDrills = await server.ssrLoadModule('/src/data/arena/starterDrills.ts');

    const aiContentByNumber = new Map();
    for (const [modulePath, exportName] of AI_TRACK_MODULES) {
      const module = await server.ssrLoadModule(modulePath);
      for (const course of module[exportName] ?? []) {
        aiContentByNumber.set(course.number, course);
      }
    }

    const liveTopics = curriculum.ALL_TOPICS.filter(
      (topic) => topic.status === 'completed'
    );
    const lessonsByTopicId = new Map();
    for (const topic of liveTopics) {
      const module = await server.ssrLoadModule(`/src/data/lessons/${topic.slug}.ts`);
      const exportName = `TOPIC_${topic.id.replace('.', '_')}`;
      const lesson = module[exportName];
      if (!lesson) {
        throw new Error(`Missing lesson content for ${topic.id} (${exportName}).`);
      }
      lessonsByTopicId.set(topic.id, lesson);
    }

    return {
      ...curriculum,
      ...aiHub,
      ...subscriptions,
      ARENA_DRILL_COUNT: arenaManifest.ARENA_DRILL_COUNT,
      STARTER_ARENA_DRILLS: starterDrills.STARTER_ARENA_DRILLS,
      liveTopics,
      lessonsByTopicId,
      aiContentByNumber,
    };
  } finally {
    await server.close();
  }
}

function buildAiDirectAnswer(content, track) {
  const title = content.shortTitle;
  const tagline = ensureSentence(content.tagline);
  const keyTopics = content.keyTopics.join(', ');
  const candidates = [
    `${title} is a visual AI course for product managers in the ${track.title} track. ${tagline} It covers ${keyTopics}.`,
    `${title} is a visual AI course for product managers in the ${track.title} track. ${tagline}`,
    `${title} is a visual AI-for-PM lesson. ${tagline} It covers ${keyTopics}.`,
    `${title} is a visual AI-for-PM lesson. ${tagline}`,
    `${title} is a visual AI-for-PM lesson. ${ensureSentence(content.productBuilderWhy)}`,
  ];

  for (const candidate of candidates) {
    const count = wordCount(candidate);
    if (count >= 40 && count <= 60) return candidate;
  }

  let best = candidates.reduce((current, candidate) =>
    Math.abs(wordCount(candidate) - 50) < Math.abs(wordCount(current) - 50)
      ? candidate
      : current
  );
  if (wordCount(best) < 40) {
    const extras = [
      ' The lesson closes with a five-question mastery check.',
      ` It belongs to the ${track.title} track.`,
    ];
    for (const extra of extras) {
      const next = `${best}${extra}`;
      if (wordCount(next) <= 60) best = next;
      if (wordCount(best) >= 40) break;
    }
  }
  if (wordCount(best) > 60) {
    best = best.split(/\s+/).slice(0, 60).join(' ');
  }

  const finalCount = wordCount(best);
  if (finalCount < 40 || finalCount > 60) {
    throw new Error(
      `Direct answer for AI course ${content.number} is ${finalCount} words; expected 40-60.`
    );
  }
  return best;
}

function buildAiTitle(meta) {
  const number = padNumber(meta.number);
  const suffixes = [
    ` for Product Managers | AI Course ${number}`,
    ` for Product Managers | AI ${number}`,
    ` for PMs | AI Course ${number}`,
    `: AI Course ${number} for Product Managers`,
    ` | AI Course ${number} | Product Mastery`,
    ` for PMs | Product Mastery AI ${number}`,
    ` — AI for Product Managers ${number}`,
    ` | Product Mastery AI ${number}`,
    ` | AI Course ${number}`,
  ];
  const candidates = suffixes.map((suffix) => `${meta.shortTitle}${suffix}`);
  candidates.push(`Product Management AI: ${meta.shortTitle} (${number})`);
  candidates.push(`${meta.shortTitle}: PM Guide to AI (Course ${number})`);
  return fitMetaTitle(candidates, {
    fallbackBase: meta.shortTitle,
    fallbackSuffix: ` for Product Managers | AI Course ${number}`,
    context: `AI course ${number}`,
  });
}

function buildAiDescription(meta) {
  return fitMetaDescription(
    `${meta.shortTitle}: ${meta.tagline}`,
    ` Visual AI course for product managers covering ${meta.keyTopics.slice(0, 2).join(' and ')}.`,
    `AI course ${meta.number}`
  );
}

function buildLessonTitle(topic, lesson) {
  const curatedBases = {
    '1.1': 'Feature Factories vs Empowered Product Teams',
    '1.2': 'The Product Manager Role & 4 Competencies',
    '1.3': 'Product Vision, Strategy & Outcome OKRs',
    '2.1': 'Problem Space vs Solution Space',
    '2.2': 'Market Segmentation & Customer Motivation',
    '2.3': 'Underserved Needs & Value Propositions',
    '2.4': 'Customer Discovery Interviews Done Right',
    '3.1': 'Mental Models, Affordances & Signifiers',
    '3.2': 'Scannable UX, Error Prevention & Usability',
    '3.3': 'Ethical Habit-Forming Products (Hook Model)',
  };
  const suffixes = [
    ` | PM Lesson ${topic.id}`,
    ` | Product Mastery Lesson ${topic.id}`,
    ` | Product Management Lesson ${topic.id}`,
    ` — PM Lesson ${topic.id}`,
    ` | Product Mastery ${topic.id}`,
    `: Product Management Lesson ${topic.id}`,
    ` | Lesson ${topic.id}`,
    ` | PM Guide ${topic.id}`,
  ];
  const bases = [
    curatedBases[topic.id],
    lesson.hook.heading,
    topic.title.split(':')[0],
    topic.title,
  ].filter(Boolean);
  const candidates = [];
  for (const base of bases) {
    for (const suffix of suffixes) candidates.push(`${base}${suffix}`);
  }
  candidates.push(lesson.hook.heading);
  return fitMetaTitle(candidates, {
    fallbackBase: curatedBases[topic.id] ?? lesson.hook.heading,
    fallbackSuffix: ` | PM Lesson ${topic.id}`,
    context: `lesson ${topic.id}`,
  });
}

function buildLessonDescription(topic, lesson) {
  return fitMetaDescription(
    `${topic.title}: ${topic.skillSummary}`,
    `${lesson.hook.outcomes[0]} Read the key concepts, one public takeaway, and open the interactive lesson.`,
    `lesson ${topic.id}`
  );
}

function getLessonAccessLabel(topic) {
  if (topic.id === '1.1') return 'Free guest preview';
  if (topic.pillarId === 'pillar-1') return 'Free with account';
  return 'Included with Product Mastery Pro';
}

function getLessonAccessAnswer(topic) {
  if (topic.id === '1.1') {
    return 'Lesson 1.1 is free to read without an account. You can open it in the app and try the quick check; create a free account when you want to continue Pillar 1.';
  }
  if (topic.pillarId === 'pillar-1') {
    return `Lesson ${topic.id} is part of Product Course Pillar 1, which is included with a free Starter account. Create a free account to read it and take its knowledge checks.`;
  }
  return `Lesson ${topic.id} is included with Product Mastery Pro, along with every live Product Course lesson, all 30 AI Knowledge Hub courses, and all 131 Quiz Arena drills.`;
}

function renderSyllabusTopic(topic) {
  if (topic.status === 'completed') {
    return `<li class="seo-syllabus-item seo-syllabus-item--live">
              <span class="seo-syllabus-id">${esc(topic.id)}</span>
              <a href="${lessonPath(topic)}">${esc(topic.title)}</a>
              <span class="seo-syllabus-meta">${topic.estimatedMinutes} min</span>
            </li>`;
  }
  return `<li class="seo-syllabus-item">
              <span class="seo-syllabus-id">${esc(topic.id)}</span>
              <span>${esc(topic.title)}</span>
              <span class="seo-pill seo-pill--roadmap">Roadmap</span>
            </li>`;
}

function renderTrackCourseRow(entry) {
  return `<article class="seo-course-row">
            <div>
              <p class="seo-course-meta">Course ${padNumber(entry.meta.number)} · ${entry.meta.estimatedMinutes} min${
                entry.meta.isFreePreview ? ' · Free preview' : ''
              }</p>
              <h3><a href="${entry.path}">${esc(entry.meta.title)}</a></h3>
              <p>${esc(entry.meta.tagline)}</p>
            </div>
            <a class="seo-course-row-link" href="${entry.path}" aria-label="Preview ${esc(
              entry.meta.shortTitle
            )}">Preview →</a>
          </article>`;
}

function buildProductHub({
  pillars,
  liveTopics,
  lessonEntries,
  aiEntries,
  bundleTier,
  formatCents,
}) {
  const pathName = '/product-course/';
  const livePillars = pillars.filter((pillar) =>
    pillar.topics.every((topic) => topic.status === 'completed')
  );
  const roadmapPillars = pillars.filter((pillar) =>
    pillar.topics.some((topic) => topic.status !== 'completed')
  );
  const liveLessonCount = liveTopics.length;
  const totalLessonCount = pillars.reduce((total, pillar) => total + pillar.topics.length, 0);
  const exampleCount = lessonEntries.reduce(
    (total, entry) => total + countPracticalExamples(entry.lesson),
    0
  );
  const minuteValues = liveTopics.map((topic) => topic.estimatedMinutes);
  const minMinutes = Math.min(...minuteValues);
  const maxMinutes = Math.max(...minuteValues);
  const totalLiveMinutes = minuteValues.reduce((total, value) => total + value, 0);
  const title = fitMetaTitle(
    [
      'Product Management Course: 7-Pillar Syllabus | Product Mastery',
      'Product Management Course: 7 Pillars | Product Mastery',
      'Product Management Course: 7-Pillar PM Syllabus',
      'Product Management Course: Complete 7-Pillar Guide',
    ],
    {
      fallbackBase: 'Product Management Course',
      fallbackSuffix: ' | 7-Pillar Syllabus',
      context: 'Product Course hub',
    }
  );
  const description = fitMetaDescription(
    `Explore the Product Mastery 7-pillar Product Management course: ${liveLessonCount} live lessons across Pillars 1-3, ${exampleCount} worked practical examples, quizzes, capstones, and a roadmap for Pillars 4-7.`,
    ` Build product craft with interactive lessons, visual frameworks, and real workplace artifacts.`,
    'Product Course hub'
  );
  const faqs = [
    {
      question: 'Which Product Course pillars are live today?',
      answer: `Pillars 1 through ${livePillars.length} are live today, with ${liveLessonCount} interactive lessons and ${exampleCount} worked practical examples. Pillars ${
        livePillars.length + 1
      } through 7 are on the roadmap and are added as they are released.`,
    },
    {
      question: 'Is the Product Course free?',
      answer:
        'Lesson 1.1 can be read without an account, and a free Starter account includes all of Product Course Pillar 1, AI Course 01, and 10 fixed Quiz Arena drills. Product Mastery Pro unlocks every live Product Course lesson, all 30 AI courses, all 131 Arena drills, and Pillars 4-7 as they are released.',
    },
    {
      question: 'How long does each Product Course lesson take?',
      answer: `The ${liveLessonCount} live lessons are estimated at ${minMinutes}-${maxMinutes} minutes each. Each lesson includes visual explanations, worked practical examples, a quick check, and an action playbook.`,
    },
    {
      question: 'What does the 7-pillar Product Management syllabus cover?',
      answer: `The seven pillars cover ${pillars
        .map((pillar) => `Pillar ${pillar.number}: ${pillar.title}`)
        .join('; ')}.`,
    },
  ];
  const syllabusHtml = pillars
    .map((pillar) => {
      const isLive = pillar.topics.every((topic) => topic.status === 'completed');
      const topicsHtml = pillar.topics.map(renderSyllabusTopic).join('\n            ');
      return `<article class="seo-pillar-card ${
        isLive ? 'seo-pillar-card--live' : 'seo-pillar-card--roadmap'
      }">
          <div class="seo-pillar-head">
            <div>
              <p class="seo-kicker">Pillar ${pillar.number}</p>
              <h3>${esc(pillar.title)}</h3>
            </div>
            <span class="seo-pill ${isLive ? 'seo-pill--live' : 'seo-pill--roadmap'}">${
              isLive ? 'Live now' : 'Roadmap'
            }</span>
          </div>
          <p>${esc(pillar.subtitle)}</p>
          <ul class="seo-syllabus-list">
            ${topicsHtml}
          </ul>
        </article>`;
    })
    .join('\n        ');

  const body = `
        ${renderBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Product Course', path: pathName },
        ])}
        <header class="seo-hero">
          <div class="seo-hero-copy">
            <p class="seo-kicker">Path 1 · 7-pillar Product Management curriculum</p>
            <h1>Product Management Course: 7 Pillars</h1>
            ${renderDirectAnswer(
              `Product Mastery is a structured Product Management course covering ${totalLessonCount} lessons across 7 pillars. ${liveLessonCount} lessons in Pillars 1-3 are live today with ${exampleCount} worked practical examples, while Pillars 4-7 are on the product roadmap.`
            )}
            ${renderMetaChips([
              `${liveLessonCount} live lessons`,
              `${livePillars.length} live pillars`,
              `${exampleCount} worked examples`,
              `${totalLessonCount} planned lessons`,
            ])}
            ${renderActions({
              primaryLabel: 'Start Pillar 1 Free →',
              primaryHref: '/#topic/1.1/study',
              secondaryLabel: 'Open the Product Course',
              secondaryHref: '/#overview',
            })}
          </div>
          ${renderAtAGlance([
            ['Pillars', `${pillars.length} total · ${livePillars.length} live · ${roadmapPillars.length} roadmap`],
            ['Live lessons', String(liveLessonCount)],
            ['Estimated live study time', `${totalLiveMinutes} minutes`],
            ['Free access', 'Lesson 1.1 guest preview + Pillar 1 with a free account'],
          ])}
        </header>

        ${renderProductCourseFigure(pillars, livePillars)}
        ${renderPreviewFigure(PREVIEW_IMAGES.productCourse)}

        <section class="seo-section" aria-labelledby="syllabus-heading">
          <div class="seo-section-head">
            <p class="seo-kicker">The full curriculum</p>
            <h2 id="syllabus-heading">All 7 Product Management pillars</h2>
            <p class="seo-section-lead">Start with the live lessons in Pillars 1-3, then follow the roadmap as Pillars 4-7 ship. Every live lesson links to its preview and opens directly in the Product Mastery app.</p>
          </div>
          <div class="seo-pillar-grid">
            ${syllabusHtml}
          </div>
        </section>

        <section class="seo-section" aria-labelledby="product-pricing-heading">
          <h2 id="product-pricing-heading">Free to start. Pro when you want every path.</h2>
          <p>A free Starter account includes Product Course Pillar 1, AI Course 01, and 10 fixed Quiz Arena drills. Product Mastery Pro is ${formatCents(
            bundleTier.monthlyCents
          )}/month or ${formatCents(
            bundleTier.yearlyMonthlyCents
          )}/month when billed yearly (${formatCents(
            bundleTier.yearlyTotalCents
          )}/year), and includes all live Product Course lessons, all 30 AI Knowledge Hub courses, all 131 Quiz Arena drills, and future Product Course pillars as they ship.</p>
          <p><a class="seo-text-link" href="/#pricing">See current pricing in the app</a> · <a class="seo-text-link" href="/ai-hub/">Explore the AI Knowledge Hub</a> · <a class="seo-text-link" href="/quiz-arena/">Practice in the Quiz Arena</a></p>
        </section>

        ${renderFaqSection(faqs, 'faq')}
        ${renderCtaPanel({
          heading: 'Start with Lesson 1.1 free',
          lead: 'Open the interactive Product Course lesson, check your understanding, and map your next step across the 7-pillar curriculum.',
          primaryLabel: 'Start Pillar 1 Free →',
          primaryHref: '/#topic/1.1/study',
          secondaryLabel: 'Create a free account',
          secondaryHref: '/#auth/signup',
        })}
      `;

  const canonicalUrl = `${SITE_URL}${pathName}`;
  const courseNode = {
    '@type': 'Course',
    '@id': `${canonicalUrl}#course`,
    name: 'Product Mastery — 7-Pillar Product Management Course',
    description,
    url: canonicalUrl,
    image: imageObject({
      imagePath: PREVIEW_IMAGES.productCourse.path,
      alt: PREVIEW_IMAGES.productCourse.alt,
    }),
    provider: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
    educationalLevel: 'Aspiring to Principal Product Manager',
    teaches: pillars.map((pillar) => pillar.title),
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: isoDuration(totalLiveMinutes),
    },
    syllabusSections: pillars.map((pillar) => ({
      '@type': 'Syllabus',
      name: `Pillar ${pillar.number}: ${pillar.title}`,
      description: pillar.subtitle,
      timeRequired: isoDuration(
        pillar.topics.reduce((total, topic) => total + topic.estimatedMinutes, 0)
      ),
    })),
    offers: [
      {
        '@type': 'Offer',
        name: 'Starter (Free)',
        price: '0',
        priceCurrency: 'USD',
        category: 'Free',
        description:
          'Free account includes Product Course Pillar 1 (lessons 1.1-1.3 plus the Pillar 1 capstone), AI Course 01, and 10 fixed Quiz Arena drills.',
      },
      {
        '@type': 'Offer',
        name: 'Product Mastery Pro',
        price: priceToNumber(bundleTier.monthlyCents),
        priceCurrency: 'USD',
        category: 'Subscription',
        description:
          'Includes every live Product Course lesson, all 30 AI Knowledge Hub courses, all 131 Quiz Arena drills, and future Product Course pillars as they ship.',
      },
    ],
  };

  return {
    canonicalPath: pathName,
    title,
    description,
    html: renderPage({
      title,
      description,
      canonicalPath: pathName,
      ogImagePath: '/og-product-course.png',
      imageAlt: PREVIEW_IMAGES.productCourse.alt,
      schemaImagePath: PREVIEW_IMAGES.productCourse.path,
      currentNav: 'course',
      jsonLdNodes: [
        buildBreadcrumbList(
          [
            { name: 'Home', path: '/' },
            { name: 'Product Course', path: pathName },
          ],
          canonicalUrl
        ),
        courseNode,
        buildFaqPage(faqs, canonicalUrl),
      ],
      body,
    }),
  };
}

function buildAiHub({ tracks, aiEntries, bundleTier, formatCents }) {
  const pathName = '/ai-hub/';
  const title = fitMetaTitle(
    [
      'AI for Product Managers: 30 Visual AI Courses | Product Mastery',
      'AI for Product Managers: 30 Visual Courses | Product Mastery',
      'AI Knowledge Hub: 30 Visual AI Courses for PMs | Product Mastery',
      'AI for PMs: 30 Visual AI Courses | Product Mastery',
    ],
    {
      fallbackBase: 'AI for Product Managers',
      fallbackSuffix: ': 30 Visual AI Courses',
      context: 'AI Hub',
    }
  );
  const description = fitMetaDescription(
    'Explore 30 visual AI courses for product managers across 5 tracks: ML foundations, RAG and memory, MCP and agent skills, multi-agent teams, HITL guardrails, and enterprise AI infrastructure.',
    ' Build practical AI product judgment with interactive visuals and mastery checks.',
    'AI Hub'
  );
  const totalQuizQuestions = aiEntries.length * 5;
  const faqs = [
    {
      question: 'What is the AI Knowledge Hub?',
      answer: `The AI Knowledge Hub is a directory of ${aiEntries.length} visual AI-for-product-manager courses arranged in 5 tracks, with ${totalQuizQuestions} grounded quiz questions. Each course explains a technical AI topic through a visual model, product decision frameworks, and a five-question mastery check.`,
    },
    {
      question: 'Which AI courses are free?',
      answer:
        'AI Course 01, Machine Learning: A Guide to ML, AI, & Deep Learning, is free for everyone. Courses 02-30 are included with Product Mastery Pro and are available immediately.',
    },
    {
      question: 'How are the 30 AI courses organized?',
      answer: `The five tracks are ${tracks
        .map((track) => `Track ${track.number}: ${track.title}`)
        .join('; ')}.`,
    },
    {
      question: 'Do I need to code to learn from the AI Knowledge Hub?',
      answer:
        'No. The AI Knowledge Hub is designed for product managers, founders, and technical leaders who need to make informed build, buy, and ship decisions. It explains the core technical concepts and gives you product decision rules without requiring hands-on coding.',
    },
  ];
  const tracksHtml = tracks
    .map((track) => {
      const trackCourses = aiEntries
        .filter((entry) => entry.meta.trackId === track.id)
        .sort((left, right) => left.meta.number - right.meta.number);
      return `<section class="seo-track" aria-labelledby="track-${track.number}-heading">
          <div class="seo-track-head">
            <p class="seo-kicker">Track ${track.number} · Courses ${padNumber(track.courseNumbers[0])}-${padNumber(
              track.courseNumbers[track.courseNumbers.length - 1]
            )}</p>
            <h2 id="track-${track.number}-heading">${esc(track.title)}</h2>
            <p>${esc(track.subtitle)}</p>
          </div>
          <div class="seo-course-list">
            ${trackCourses.map(renderTrackCourseRow).join('\n            ')}
          </div>
        </section>`;
    })
    .join('\n        ');

  const body = `
        ${renderBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'AI Knowledge Hub', path: pathName },
        ])}
        <header class="seo-hero">
          <div class="seo-hero-copy">
            <p class="seo-kicker">Path 2 · AI Knowledge Hub</p>
            <h1>AI for Product Managers: 30 Visual AI Courses</h1>
            ${renderDirectAnswer(
              `The AI Knowledge Hub is a visual AI curriculum for product managers. It contains ${aiEntries.length} courses across ${tracks.length} tracks, explains modern AI foundations, RAG, agent protocols, multi-agent systems, and enterprise AI delivery, and ends each lesson with a five-question mastery check.`
            )}
            ${renderMetaChips([
              `${aiEntries.length} visual courses`,
              `${tracks.length} tracks`,
              `${totalQuizQuestions} quiz questions`,
              'Course 01 free',
            ])}
            ${renderActions({
              primaryLabel: 'Explore AI Course 01 Free →',
              primaryHref: '/#ai/course/1',
              secondaryLabel: 'Open AI Hub in the app',
              secondaryHref: '/#ai',
            })}
          </div>
          ${renderAtAGlance([
            ['Courses', String(aiEntries.length)],
            ['Tracks', String(tracks.length)],
            ['Free preview', 'AI Course 01'],
            ['Mastery checks', '5 questions per course'],
          ])}
        </header>

        ${renderAiHubFigure(tracks)}
        ${renderPreviewFigure(PREVIEW_IMAGES.aiHub)}

        <section class="seo-section" aria-labelledby="ai-directory-heading">
          <div class="seo-section-head">
            <p class="seo-kicker">The complete directory</p>
            <h2 id="ai-directory-heading">All 30 AI courses, grouped by track</h2>
            <p class="seo-section-lead">Each course preview includes a direct answer, the key frameworks covered, product manager takeaways, and links to every sibling course in the same track.</p>
          </div>
          <div class="seo-track-grid">
            ${tracksHtml}
          </div>
        </section>

        <section class="seo-section" aria-labelledby="ai-pricing-heading">
          <h2 id="ai-pricing-heading">Start with AI Course 01 free</h2>
          <p>AI Course 01 is free without an account. Product Mastery Pro unlocks all ${aiEntries.length} AI Knowledge Hub courses, all 131 Quiz Arena drills, and every live Product Course lesson for ${formatCents(
            bundleTier.monthlyCents
          )}/month or ${formatCents(
            bundleTier.yearlyMonthlyCents
          )}/month when billed yearly (${formatCents(bundleTier.yearlyTotalCents)}/year).</p>
          <p><a class="seo-text-link" href="/#pricing">See current pricing in the app</a> · <a class="seo-text-link" href="/product-course/">Explore the Product Course</a> · <a class="seo-text-link" href="/quiz-arena/">Practice in the Quiz Arena</a></p>
        </section>

        ${renderFaqSection(faqs, 'faq')}
        ${renderCtaPanel({
          heading: 'Open the AI Knowledge Hub',
          lead: 'Start with the free visual lesson, then continue through the track that matches the AI product decision in front of you.',
          primaryLabel: 'Explore AI Course 01 Free →',
          primaryHref: '/#ai/course/1',
          secondaryLabel: 'Create a free account',
          secondaryHref: '/#auth/signup',
        })}
      `;

  const canonicalUrl = `${SITE_URL}${pathName}`;
  const courseNode = {
    '@type': 'Course',
    '@id': `${canonicalUrl}#course`,
    name: 'AI Knowledge Hub — 30 Visual AI Courses for Product Managers',
    description,
    url: canonicalUrl,
    image: imageObject({
      imagePath: PREVIEW_IMAGES.aiHub.path,
      alt: PREVIEW_IMAGES.aiHub.alt,
    }),
    provider: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
    educationalLevel: 'Product Managers, AI Builders, and Technical Leaders',
    teaches: tracks.map((track) => track.title),
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: isoDuration(
        aiEntries.reduce((total, entry) => total + entry.meta.estimatedMinutes, 0)
      ),
    },
    syllabusSections: tracks.map((track) => ({
      '@type': 'Syllabus',
      name: `AI Track ${padNumber(track.number)}: ${track.title}`,
      description: track.subtitle,
      timeRequired: isoDuration(
        aiEntries
          .filter((entry) => entry.meta.trackId === track.id)
          .reduce((total, entry) => total + entry.meta.estimatedMinutes, 0)
      ),
    })),
    offers: [
      {
        '@type': 'Offer',
        name: 'AI Course 01 Free Preview',
        price: '0',
        priceCurrency: 'USD',
        category: 'Free',
        description:
          'AI Course 01 is free for everyone. Courses 02-30 are included with Product Mastery Pro.',
      },
      {
        '@type': 'Offer',
        name: 'Product Mastery Pro',
        price: priceToNumber(bundleTier.monthlyCents),
        priceCurrency: 'USD',
        category: 'Subscription',
        description:
          'Includes all 30 AI Knowledge Hub courses, all 131 Quiz Arena drills, and every live Product Course lesson.',
      },
    ],
  };

  return {
    canonicalPath: pathName,
    title,
    description,
    html: renderPage({
      title,
      description,
      canonicalPath: pathName,
      ogImagePath: '/og-ai-hub.png',
      imageAlt: PREVIEW_IMAGES.aiHub.alt,
      schemaImagePath: PREVIEW_IMAGES.aiHub.path,
      currentNav: 'ai',
      jsonLdNodes: [
        buildBreadcrumbList(
          [
            { name: 'Home', path: '/' },
            { name: 'AI Knowledge Hub', path: pathName },
          ],
          canonicalUrl
        ),
        courseNode,
        buildFaqPage(faqs, canonicalUrl),
      ],
      body,
    }),
  };
}

function buildQuizHub({ livePillars, starterDrills, arenaDrillCount }) {
  const pathName = '/quiz-arena/';
  const sample = starterDrills[0];
  const correctOption = sample.options.find((option) => option.id === sample.correctOptionId);
  const title = fitMetaTitle(
    [
      'Product Management Quiz Arena: 131 Scenario Drills | Product Mastery',
      'Product Quiz Arena: 131 PM Scenario Drills | Product Mastery',
      'PM Quiz Arena: 131 Product Management Drills | Product Mastery',
      'Product Management Quiz Arena: 131 PM Practice Drills',
    ],
    {
      fallbackBase: 'Product Management Quiz Arena',
      fallbackSuffix: ': 131 Scenario Drills',
      context: 'Quiz Arena hub',
    }
  );
  const description = fitMetaDescription(
    `Practice product management judgment with ${arenaDrillCount} scenario-based quiz drills on discovery, strategy, design, analytics, and AI. Try a sample question and open the Arena.`,
    ' See the answer explanation and start a five-minute practice session.',
    'Quiz Arena hub'
  );
  const faqs = [
    {
      question: 'What is the Product Quiz Arena?',
      answer: `The Product Quiz Arena is a practice library of ${arenaDrillCount} scenario-based product management drills. Each drill asks you to make a realistic product judgment, then explains why the correct answer works and why the distractors fail.`,
    },
    {
      question: 'Is the Quiz Arena free?',
      answer:
        'Visitors can try 5 fixed guest drills. A free Starter account includes 10 fixed repeatable Arena drills. Product Mastery Pro unlocks all 131 drills across the live Product Course pillars and capstones.',
    },
    {
      question: 'Which product skills does the Arena cover?',
      answer: `The live Arena drills cover ${livePillars
        .map((pillar) => pillar.title)
        .join('; ')}. Topics include operating models, customer discovery, problem framing, prioritization, interviews, usability, and habit design.`,
    },
    {
      question: 'How are Quiz Arena answers explained?',
      answer:
        'Every drill includes a worked explanation for the correct answer and specific reasons why each distractor fails. The goal is to train product judgment, not trivia recall, so the feedback cites the underlying product principle and the source reading.',
    },
  ];
  const contextHtml = sample.contextBox
    ? `<div class="seo-context-box">
            <p class="seo-context-label">${esc(sample.contextBox.label)}</p>
            <p>${esc(sample.contextBox.content)}</p>
          </div>`
    : '';
  const optionsHtml = sample.options
    .map(
      (option) =>
        `<li><span class="seo-option-id">${esc(
          String(option.id).toUpperCase()
        )}</span> <span>${esc(option.label)}</span></li>`
    )
    .join('\n            ');
  const body = `
        ${renderBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Quiz Arena', path: pathName },
        ])}
        <header class="seo-hero">
          <div class="seo-hero-copy">
            <p class="seo-kicker">Path 3 · Product Quiz Arena</p>
            <h1>Product Quiz Arena: ${arenaDrillCount} Scenario Drills</h1>
            ${renderDirectAnswer(
              `The Product Quiz Arena is a scenario-based practice library for product managers. It contains ${arenaDrillCount} interactive drills that test discovery, prioritization, usability, habit design, and AI product judgment, with an explanation for every answer choice.`
            )}
            ${renderMetaChips([
              `${arenaDrillCount} live drills`,
              '5 fixed guest drills',
              '10 free-account drills',
              'Answer explanations',
            ])}
            ${renderActions({
              primaryLabel: 'Open Quiz Arena →',
              primaryHref: '/#arena',
              secondaryLabel: 'Try the sample drill below',
              secondaryHref: '#sample-drill',
            })}
          </div>
          ${renderAtAGlance([
            ['Live drill bank', `${arenaDrillCount} drills`],
            ['Guest access', '5 fixed drills'],
            ['Free account', '10 fixed repeatable drills'],
            ['Pro access', 'All 131 drills'],
          ])}
        </header>

        ${renderQuizArenaFigure()}
        ${renderPreviewFigure(PREVIEW_IMAGES.quizArena)}

        <section class="seo-section" aria-labelledby="sample-drill-heading">
          <div class="seo-section-head">
            <p class="seo-kicker">Try a real drill</p>
            <h2 id="sample-drill-heading">Sample Product Quiz Arena question</h2>
            <p class="seo-section-lead">This is one of the fixed starter drills. Read the scenario, pick the sequence you would run, then compare your judgment with the explanation.</p>
          </div>
          <article class="seo-drill" id="sample-drill">
            <div class="seo-drill-meta">
              <span>${esc(sample.skillTag)}</span>
              <span>${esc(sample.difficulty)}</span>
              <span>${sample.estimatedSeconds} seconds</span>
            </div>
            <h3>${esc(sample.prompt)}</h3>
            ${contextHtml}
            <ol class="seo-option-list">
              ${optionsHtml}
            </ol>
            <div class="seo-drill-answer">
              <p class="seo-answer-label">Correct answer</p>
              <p><strong>${esc(String(correctOption.id).toUpperCase())}. ${esc(
                correctOption.label
              )}</strong></p>
              <p>${esc(correctOption.explanation)}</p>
            </div>
          </article>
        </section>

        <section class="seo-section" aria-labelledby="arena-how-heading">
          <h2 id="arena-how-heading">How the Quiz Arena works</h2>
          <p>Each five-minute session gives you a set of realistic product situations. You choose the best next move, then read why the correct option works and why each alternative fails. Every drill is tied to a Product Course pillar or capstone, so practice reinforces the same mental models you use in the lessons.</p>
          <p>Visitors can try 5 fixed guest drills. Create a free Starter account to unlock 10 fixed repeatable drills, or upgrade to Product Mastery Pro to unlock all 131 live drills and the full Product Course and AI Knowledge Hub.</p>
          <p><a class="seo-text-link" href="/#arena">Open the Quiz Arena</a> · <a class="seo-text-link" href="/product-course/">Explore the Product Course</a> · <a class="seo-text-link" href="/ai-hub/">Explore the AI Hub</a></p>
        </section>

        ${renderFaqSection(faqs, 'faq')}
        ${renderCtaPanel({
          heading: 'Practice product judgment in five minutes',
          lead: 'Open the Arena, answer a scenario, and read the explanation for every option. Start with the free guest set or unlock all drills with Pro.',
          primaryLabel: 'Open Quiz Arena →',
          primaryHref: '/#arena',
          secondaryLabel: 'Create a free account',
          secondaryHref: '/#auth/signup',
        })}
      `;

  const canonicalUrl = `${SITE_URL}${pathName}`;
  const learningResourceNode = {
    '@type': 'LearningResource',
    '@id': `${canonicalUrl}#resource`,
    name: 'Product Quiz Arena — 131 Product Management Scenario Drills',
    description,
    url: canonicalUrl,
    image: imageObject({
      imagePath: PREVIEW_IMAGES.quizArena.path,
      alt: PREVIEW_IMAGES.quizArena.alt,
    }),
    learningResourceType: 'Quiz',
    educationalLevel: 'Product Managers',
    teaches: livePillars.map((pillar) => pillar.title),
    inLanguage: 'en',
    provider: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };

  return {
    canonicalPath: pathName,
    title,
    description,
    html: renderPage({
      title,
      description,
      canonicalPath: pathName,
      ogImagePath: '/og-quiz-arena.png',
      imageAlt: PREVIEW_IMAGES.quizArena.alt,
      schemaImagePath: PREVIEW_IMAGES.quizArena.path,
      currentNav: 'arena',
      jsonLdNodes: [
        buildBreadcrumbList(
          [
            { name: 'Home', path: '/' },
            { name: 'Quiz Arena', path: pathName },
          ],
          canonicalUrl
        ),
        learningResourceNode,
        buildFaqPage(faqs, canonicalUrl),
      ],
      body,
    }),
  };
}

function buildLessonEntry({ topic, lesson, pillar, index, entries }) {
  const pathName = lessonPath(topic);
  const canonicalUrl = `${SITE_URL}${pathName}`;
  const title = buildLessonTitle(topic, lesson);
  const description = buildLessonDescription(topic, lesson);
  const accessLabel = getLessonAccessLabel(topic);
  const faqs = [
    {
      question: `What does Lesson ${topic.id} cover?`,
      answer: topic.skillSummary,
    },
    {
      question: `Is Lesson ${topic.id} free?`,
      answer: getLessonAccessAnswer(topic),
    },
    {
      question: `How long does Lesson ${topic.id} take?`,
      answer: `Lesson ${topic.id} is estimated at ${topic.estimatedMinutes} minutes. It includes visual explanations, worked examples, a quick check, and an action playbook in the interactive app.`,
    },
  ];
  const previous = entries[index - 1];
  const next = entries[index + 1];
  const previousLink = previous
    ? `<a class="seo-prev-next-link" href="${previous.path}">
            <span>Previous lesson</span>
            <strong>${esc(previous.topic.title)}</strong>
          </a>`
    : '';
  const nextLink = next
    ? `<a class="seo-prev-next-link seo-prev-next-link--next" href="${next.path}">
            <span>Next lesson</span>
            <strong>${esc(next.topic.title)}</strong>
          </a>`
    : '';
  const outcomeItems = lesson.hook.outcomes
    .map((outcome) => `<li>${esc(outcome)}</li>`)
    .join('\n            ');
  const chapterItems = lesson.chapters
    .map(
      (chapter) =>
        `<li><span class="seo-chapter-number">${esc(chapter.number)}</span><span>${esc(
          chapter.title
        )}</span></li>`
    )
    .join('\n            ');
  const takeaway = lesson.actionChecklist?.items?.[0];
  const takeawayHtml = takeaway
    ? `<blockquote class="seo-takeaway">${esc(takeaway.action)}</blockquote>
          <p class="seo-verify"><strong>Verify it:</strong> ${esc(takeaway.verification)}</p>`
    : '';

  const body = `
        ${renderBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Product Course', path: '/product-course/' },
          { name: `Lesson ${topic.id}`, path: pathName },
        ])}
        <header class="seo-hero">
          <div class="seo-hero-copy">
            <p class="seo-kicker">Pillar ${pillar.number} · Lesson ${topic.id} · ${topic.estimatedMinutes} min</p>
            <h1>${esc(LESSON_H1_TITLES[topic.id] ?? topic.title)}</h1>
            ${renderDirectAnswer(topic.skillSummary)}
            ${renderMetaChips([
              `Pillar ${pillar.number}`,
              `${topic.estimatedMinutes} min`,
              accessLabel,
              'Interactive lesson + quiz',
            ])}
            ${renderActions({
              primaryLabel: 'Study Interactive Lesson & Quiz →',
              primaryHref: `/#topic/${topic.id}/study`,
              secondaryLabel: 'Jump to the lesson quiz',
              secondaryHref: `/#topic/${topic.id}/test`,
            })}
          </div>
          ${renderAtAGlance([
            ['Pillar', `Pillar ${pillar.number}: ${pillar.title}`],
            ['Lesson', `${topic.id} of ${pillar.topics.length} in this pillar`],
            ['Estimated time', `${topic.estimatedMinutes} minutes`],
            ['Access', accessLabel],
          ])}
        </header>

        ${renderLessonFigure(topic, lesson)}

        <section class="seo-section" aria-labelledby="lesson-concepts-heading">
          <h2 id="lesson-concepts-heading">Key concepts you will master</h2>
          <ul class="seo-checklist">
            ${outcomeItems}
          </ul>
        </section>

        <section class="seo-section" aria-labelledby="lesson-takeaway-heading">
          <h2 id="lesson-takeaway-heading">One public takeaway</h2>
          ${takeawayHtml}
        </section>

        <section class="seo-section" aria-labelledby="lesson-why-heading">
          <h2 id="lesson-why-heading">Why this lesson matters</h2>
          <p>${esc(ensureSentence(lesson.tagline))}</p>
          <p>${esc(ensureSentence(topic.synthesisAngle))}</p>
        </section>

        <section class="seo-section" aria-labelledby="lesson-inside-heading">
          <h2 id="lesson-inside-heading">Inside the interactive lesson</h2>
          <ol class="seo-chapter-list">
            ${chapterItems}
          </ol>
        </section>

        ${renderFaqSection(faqs, 'faq')}
        <nav class="seo-prev-next" aria-label="Lesson navigation">
          ${previousLink}
          <a class="seo-prev-next-hub" href="/product-course/">All Product Course lessons</a>
          ${nextLink}
        </nav>
        ${renderCtaPanel({
          heading: `Study Lesson ${topic.id} in the app`,
          lead: 'Open the full interactive lesson, work through the visual examples, then take the quiz inside Product Mastery.',
          primaryLabel: 'Study Interactive Lesson & Quiz →',
          primaryHref: `/#topic/${topic.id}/study`,
          secondaryLabel: 'Open the quiz directly',
          secondaryHref: `/#topic/${topic.id}/test`,
        })}
      `;

  const learningResourceNode = {
    '@type': 'LearningResource',
    '@id': `${canonicalUrl}#lesson`,
    name: topic.title,
    description,
    url: canonicalUrl,
    image: imageObject({
      imagePath: PREVIEW_IMAGES.productCourse.path,
      alt: PREVIEW_IMAGES.productCourse.alt,
    }),
    learningResourceType: 'Lesson',
    educationalLevel: 'Product Managers',
    teaches: lesson.hook.outcomes,
    timeRequired: isoDuration(topic.estimatedMinutes),
    inLanguage: 'en',
    isAccessibleForFree: topic.pillarId === 'pillar-1',
    educationalUse: 'Professional development',
    provider: { '@id': `${SITE_URL}/#organization` },
    isPartOf: {
      '@type': 'Course',
      '@id': `${SITE_URL}/product-course/#course`,
      name: 'Product Mastery Product Course',
      url: `${SITE_URL}/product-course/`,
      image: imageObject({
        imagePath: PREVIEW_IMAGES.productCourse.path,
        alt: PREVIEW_IMAGES.productCourse.alt,
      }),
    },
  };

  return {
    canonicalPath: pathName,
    path: pathName,
    title,
    description,
    html: renderPage({
      title,
      description,
      canonicalPath: pathName,
      ogType: 'article',
      ogImagePath: '/og-product-course.png',
      currentNav: 'course',
      jsonLdNodes: [
        buildBreadcrumbList(
          [
            { name: 'Home', path: '/' },
            { name: 'Product Course', path: '/product-course/' },
            { name: `Lesson ${topic.id}`, path: pathName },
          ],
          canonicalUrl
        ),
        learningResourceNode,
        buildFaqPage(faqs, canonicalUrl),
      ],
      body,
    }),
  };
}

function buildAiCourseEntry({ meta, content, track, siblings, bundleTier }) {
  const pathName = aiCoursePath(meta);
  const canonicalUrl = `${SITE_URL}${pathName}`;
  const title = buildAiTitle(meta);
  const description = buildAiDescription(meta);
  const directAnswer = buildAiDirectAnswer(content, track);
  const number = padNumber(meta.number);
  const sectionHeadings = content.sections.map((section) => section.heading);
  const faqs = [
    {
      question: `What is ${meta.shortTitle}?`,
      answer: directAnswer,
    },
    {
      question: `Which frameworks does ${meta.shortTitle} cover?`,
      answer: `The lesson covers ${meta.keyTopics.join(
        ', '
      )}. Its visual walkthrough also works through ${sectionHeadings
        .slice(0, 3)
        .join('; ')}.`,
    },
    {
      question: 'What is the key product decision takeaway?',
      answer: `${content.productDecisionTakeaway.heading}: ${ensureSentence(
        content.productDecisionTakeaway.rule
      )} Watch out for: ${ensureSentence(content.productDecisionTakeaway.watchOut)}`,
    },
  ];
  const keyTopicItems = meta.keyTopics
    .map((topic) => `<li>${esc(topic)}</li>`)
    .join('\n              ');
  const sectionItems = content.sections
    .map(
      (section) =>
        `<li><strong>${esc(section.heading)}</strong>${
          section.badge ? `<span class="seo-section-badge">${esc(section.badge)}</span>` : ''
        }</li>`
    )
    .join('\n            ');
  const siblingLinks = siblings
    .map(
      (entry) =>
        `<a class="seo-card seo-card--compact" href="${entry.path}">
            <span class="seo-card-meta">Course ${padNumber(entry.meta.number)}</span>
            <strong>${esc(entry.meta.shortTitle)}</strong>
          </a>`
    )
    .join('\n            ');
  const accessLabel = meta.number === 1 ? 'Free preview' : 'Included with Pro';
  const body = `
        ${renderBreadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'AI Knowledge Hub', path: '/ai-hub/' },
          { name: `Course ${number}`, path: pathName },
        ])}
        <header class="seo-hero">
          <div class="seo-hero-copy">
            <p class="seo-kicker">AI Knowledge Hub · Track ${track.number} · Course ${number} of 30</p>
            <h1>${esc(meta.title)}</h1>
            ${renderDirectAnswer(directAnswer, { marker: true })}
            ${renderMetaChips([
              `Track ${track.number}`,
              `${meta.estimatedMinutes} min`,
              `${content.sections.length} visual sections`,
              '5-question mastery check',
              accessLabel,
            ])}
            ${renderActions({
              primaryLabel: 'Start Visual Course →',
              primaryHref: `/#ai/course/${meta.number}`,
              secondaryLabel: 'Explore all 30 AI courses',
              secondaryHref: '/ai-hub/',
            })}
          </div>
          ${renderAtAGlance([
            ['Course', `${number} of 30`],
            ['Track', track.title],
            ['Estimated time', `${meta.estimatedMinutes} minutes`],
            ['Access', accessLabel],
          ])}
        </header>

        ${renderAiCourseFigure(meta)}

        <section class="seo-section" aria-labelledby="ai-why-heading">
          <h2 id="ai-why-heading">Why this matters for product managers</h2>
          <p>${esc(ensureSentence(content.productBuilderWhy))}</p>
        </section>

        <section class="seo-section seo-two-column" aria-labelledby="ai-frameworks-heading">
          <div>
            <h2 id="ai-frameworks-heading">Key frameworks covered</h2>
            <ul class="seo-checklist">
              ${keyTopicItems}
            </ul>
          </div>
          <div>
            <h2>Inside the visual course</h2>
            <ol class="seo-step-list">
              ${sectionItems}
            </ol>
          </div>
        </section>

        <section class="seo-section" aria-labelledby="ai-takeaway-heading">
          <h2 id="ai-takeaway-heading">Product decision takeaway</h2>
          <h3>${esc(content.productDecisionTakeaway.heading)}</h3>
          <p>${esc(ensureSentence(content.productDecisionTakeaway.rule))}</p>
          <p class="seo-watchout"><strong>Watch out:</strong> ${esc(
            ensureSentence(content.productDecisionTakeaway.watchOut)
          )}</p>
        </section>

        ${renderFaqSection(faqs, 'faq')}

        <section class="seo-section" aria-labelledby="ai-siblings-heading">
          <h2 id="ai-siblings-heading">More in ${esc(track.title)}</h2>
          <p class="seo-section-lead">Continue through the sibling courses in this track, or open the AI Knowledge Hub to compare all ${30} visual courses.</p>
          <div class="seo-link-grid">
            ${siblingLinks}
          </div>
          <p><a class="seo-text-link" href="/ai-hub/">Explore all 30 AI Knowledge Hub courses</a></p>
        </section>

        ${renderCtaPanel({
          heading: `Start Course ${number}: ${meta.shortTitle}`,
          lead: 'Open the visual course in the Product Mastery app, inspect the diagram, and finish with the five-question mastery check.',
          primaryLabel: 'Start Visual Course →',
          primaryHref: `/#ai/course/${meta.number}`,
          secondaryLabel: 'Browse the AI Knowledge Hub',
          secondaryHref: '/ai-hub/',
        })}
      `;

  const courseNode = {
    '@type': 'Course',
    '@id': `${canonicalUrl}#course`,
    name: meta.title,
    description: directAnswer,
    url: canonicalUrl,
    image: imageObject({
      imagePath: PREVIEW_IMAGES.aiHub.path,
      alt: PREVIEW_IMAGES.aiHub.alt,
    }),
    courseCode: `AI-${number}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
    educationalLevel: 'Product Managers and AI Builders',
    teaches: meta.keyTopics,
    timeRequired: isoDuration(meta.estimatedMinutes),
    isAccessibleForFree: meta.number === 1,
    offers: [
      ...(meta.number === 1
        ? [
            {
              '@type': 'Offer',
              name: 'AI Course 01 Free Preview',
              price: '0',
              priceCurrency: 'USD',
              category: 'Free',
              description:
                'AI Course 01 is free for everyone. Courses 02-30 are included with Product Mastery Pro.',
            },
          ]
        : []),
      {
        '@type': 'Offer',
        name: 'Product Mastery Pro',
        price: priceToNumber(bundleTier.monthlyCents),
        priceCurrency: 'USD',
        category: 'Subscription',
        description:
          'Includes all 30 AI Knowledge Hub courses, all 131 Quiz Arena drills, and every live Product Course lesson.',
      },
    ],
    isPartOf: {
      '@type': 'Course',
      '@id': `${SITE_URL}/ai-hub/#course`,
      name: 'AI Knowledge Hub',
      url: `${SITE_URL}/ai-hub/`,
      image: imageObject({
        imagePath: PREVIEW_IMAGES.aiHub.path,
        alt: PREVIEW_IMAGES.aiHub.alt,
      }),
    },
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: isoDuration(meta.estimatedMinutes),
    },
  };

  return {
    canonicalPath: pathName,
    path: pathName,
    title,
    description,
    meta,
    content,
    track,
    directAnswer,
    html: renderPage({
      title,
      description,
      canonicalPath: pathName,
      ogType: 'article',
      ogImagePath: '/og-ai-hub.png',
      currentNav: 'ai',
      jsonLdNodes: [
        buildBreadcrumbList(
          [
            { name: 'Home', path: '/' },
            { name: 'AI Knowledge Hub', path: '/ai-hub/' },
            { name: `Course ${number}`, path: pathName },
          ],
          canonicalUrl
        ),
        courseNode,
        buildFaqPage(faqs, canonicalUrl),
      ],
      body,
    }),
  };
}

function buildSitemap(urls, lastmod) {
  const urlNodes = urls
    .map(
      (entry) => `  <url>
    <loc>${esc(entry.loc)}</loc>
    <lastmod>${esc(entry.lastmod ?? lastmod)}</lastmod>
    <changefreq>${esc(entry.changefreq)}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
}

function buildRobots() {
  return `# Product Mastery — search and AI crawler policy

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function buildLlmsIndex({ tracks, aiEntries, lessonEntries, bundleTier, lastmod, arenaDrillCount }) {
  const lessonLines = lessonEntries
    .map(
      (entry) =>
        `- [Lesson ${entry.topic.id}: ${entry.topic.title}](${SITE_URL}${entry.path})`
    )
    .join('\n');
  const trackLines = tracks
    .map(
      (track) =>
        `- Track ${track.number}: ${track.title} (${track.courseNumbers.length} courses)`
    )
    .join('\n');
  return `# Product Mastery

> Product Mastery is an interactive learning platform for practicing product managers: a 7-pillar Product Management course, a ${aiEntries.length}-course visual AI Knowledge Hub with ${aiEntries.length * 5} quiz questions across ${tracks.length} tracks, and a ${arenaDrillCount}-drill Product Quiz Arena.

Last updated: ${lastmod}
Canonical site: ${SITE_URL}/
Sitemap: ${SITE_URL}/sitemap.xml
Full Markdown catalog (all 10 live lessons + 30 AI course abstracts): ${SITE_URL}/llms-full.txt

## Learning paths

- [Product Course](${SITE_URL}/product-course/) — 7-pillar Product Management syllabus with 10 live lessons across Pillars 1-3 and a roadmap for Pillars 4-7.
- [AI Knowledge Hub](${SITE_URL}/ai-hub/) — ${aiEntries.length} visual AI-for-product-manager courses across ${tracks.length} tracks:
${trackLines
  .split('\n')
  .map((line) => `  ${line}`)
  .join('\n')}
- [Quiz Arena](${SITE_URL}/quiz-arena/) — ${arenaDrillCount} scenario-based product management drills with answer explanations and a free guest sample.

## Live Product Course lessons (Pillars 1-3)

${lessonLines}

## Pricing and access

- Starter (free): Product Course Pillar 1 (lessons 1.1-1.3 plus the Pillar 1 capstone), AI Course 01, and 10 fixed repeatable Quiz Arena drills. No credit card required.
- Product Mastery Pro: $${(bundleTier.monthlyCents / 100).toFixed(2)}/month or $${(
    bundleTier.yearlyMonthlyCents / 100
  ).toFixed(2)}/month when billed yearly ($${(bundleTier.yearlyTotalCents / 100).toFixed(
    2
  )}/year). Includes all 30 AI Knowledge Hub courses, all 131 Quiz Arena drills, every live Product Course lesson, and future Product Course pillars as they ship.
- Launch offer runs through 31 January 2027. The regular monthly list price is $${(
    bundleTier.regularMonthlyCents / 100
  ).toFixed(2)}/month.

## Key URLs

- [Home](${SITE_URL}/)
- [Product Course](${SITE_URL}/product-course/)
- [AI Knowledge Hub](${SITE_URL}/ai-hub/)
- [Quiz Arena](${SITE_URL}/quiz-arena/)
- [Pricing](${SITE_URL}/#pricing)
- [Sitemap](${SITE_URL}/sitemap.xml)
- [llms-full.txt](${SITE_URL}/llms-full.txt)

## Legal and support

- [Terms of Service](${SITE_URL}/terms.html)
- [Privacy Policy](${SITE_URL}/privacy.html)
- [Refund Policy](${SITE_URL}/refund.html)
- [Contact](${SITE_URL}/contact.html)
- Email: support@productmastery.app
`;
}

function buildLlmsFull({ lessonEntries, aiEntries, lastmod }) {
  const lessonSections = lessonEntries
    .map((entry) => {
      const takeaway = entry.lesson.actionChecklist?.items?.[0]?.action ?? '';
      return `### Lesson ${entry.topic.id} — ${entry.topic.title}

- Canonical URL: ${SITE_URL}${entry.path}
- Pillar: Pillar ${entry.pillar.number}: ${entry.pillar.title}
- Estimated time: ${entry.topic.estimatedMinutes} minutes
- Access: ${getLessonAccessLabel(entry.topic)}
- Summary: ${entry.topic.skillSummary}
- Key concepts:
${entry.lesson.hook.outcomes.map((outcome) => `  - ${outcome}`).join('\n')}
${takeaway ? `- Public takeaway: ${takeaway}\n` : ''}`;
    })
    .join('\n');

  const aiSections = aiEntries
    .map(
      (entry) => `#### AI Course ${padNumber(entry.meta.number)} — ${entry.meta.title}

- Canonical URL: ${SITE_URL}${entry.path}
- Track: Track ${entry.track.number}: ${entry.track.title}
- Estimated time: ${entry.meta.estimatedMinutes} minutes
- Direct answer: ${entry.directAnswer}
- Key frameworks: ${entry.meta.keyTopics.join('; ')}
- Product decision takeaway: ${entry.content.productDecisionTakeaway.heading}: ${entry.content.productDecisionTakeaway.rule}
`
    )
    .join('\n');

  return `# Product Mastery — Full Content Catalog

> Clean Markdown abstracts for AI agents and LLM search engines. Every live Product Course lesson and all 30 AI Knowledge Hub courses are listed with their canonical URLs. Published ${lastmod}.

Canonical site: ${SITE_URL}/
Concise index: ${SITE_URL}/llms.txt
Sitemap: ${SITE_URL}/sitemap.xml

## Product Course — 10 live lessons

${lessonSections}
## AI Knowledge Hub — 30 visual AI courses

${aiSections}
## Other entry pages

- [Product Course hub](${SITE_URL}/product-course/)
- [AI Knowledge Hub](${SITE_URL}/ai-hub/)
- [Quiz Arena](${SITE_URL}/quiz-arena/)
`;
}

async function writeFileDeep(filePath, contents) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, contents, 'utf8');
}

async function writePublicAndDist(relativePath, contents) {
  await Promise.all([
    writeFileDeep(path.join(PUBLIC_DIR, relativePath), contents),
    writeFileDeep(path.join(DIST_DIR, relativePath), contents),
  ]);
}

async function main() {
  await fs.access(path.join(DIST_DIR, 'index.html'));

  const data = await loadData();
  const {
    CURRICULUM_PILLARS: pillars,
    ALL_TOPICS,
    AI_TRACKS: tracks,
    AI_COURSE_CATALOG: catalog,
    liveTopics,
    lessonsByTopicId,
    aiContentByNumber,
    SUBSCRIPTION_TIERS,
    formatCents,
    ARENA_DRILL_COUNT,
    STARTER_ARENA_DRILLS,
  } = data;

  if (pillars.length !== 7) throw new Error(`Expected 7 pillars, found ${pillars.length}.`);
  if (liveTopics.length !== 10) {
    throw new Error(`Expected 10 live lessons, found ${liveTopics.length}.`);
  }
  if (catalog.length !== 30) {
    throw new Error(`Expected 30 AI courses, found ${catalog.length}.`);
  }
  if (aiContentByNumber.size !== 30) {
    throw new Error(`Expected 30 AI course content records, found ${aiContentByNumber.size}.`);
  }

  const pillarById = new Map(pillars.map((pillar) => [pillar.id, pillar]));
  const livePillars = pillars.filter((pillar) =>
    pillar.topics.every((topic) => topic.status === 'completed')
  );
  const lessonEntries = liveTopics.map((topic, index) => ({
    topic,
    pillar: pillarById.get(topic.pillarId),
    lesson: lessonsByTopicId.get(topic.id),
    index,
  }));
  for (const entry of lessonEntries) {
    if (!entry.pillar || !entry.lesson) {
      throw new Error(`Incomplete lesson data for ${entry.topic.id}.`);
    }
    entry.path = lessonPath(entry.topic);
  }
  const aiEntries = catalog.map((meta) => {
    const content = aiContentByNumber.get(meta.number);
    const track = tracks.find((candidate) => candidate.id === meta.trackId);
    if (!content || !track) {
      throw new Error(`Incomplete AI course data for course ${meta.number}.`);
    }
    return { meta, content, track, path: aiCoursePath(meta) };
  });

  const bundleTier = SUBSCRIPTION_TIERS.bundle;
  const productHub = buildProductHub({
    pillars,
    liveTopics,
    lessonEntries,
    aiEntries,
    bundleTier,
    formatCents,
  });
  const aiHub = buildAiHub({ tracks, aiEntries, bundleTier, formatCents });
  const quizHub = buildQuizHub({
    livePillars,
    starterDrills: STARTER_ARENA_DRILLS,
    arenaDrillCount: ARENA_DRILL_COUNT,
  });

  const lessonPages = lessonEntries.map((entry, index) =>
    buildLessonEntry({
      ...entry,
      index,
      entries: lessonEntries,
    })
  );
  const aiPages = aiEntries.map((entry) =>
    buildAiCourseEntry({
      meta: entry.meta,
      content: entry.content,
      track: entry.track,
      bundleTier,
      siblings: aiEntries.filter(
        (candidate) =>
          candidate.track.id === entry.track.id && candidate.meta.number !== entry.meta.number
      ),
    })
  );

  const pages = [
    { filePath: 'product-course/index.html', ...productHub },
    { filePath: 'ai-hub/index.html', ...aiHub },
    { filePath: 'quiz-arena/index.html', ...quizHub },
    ...lessonPages.map((page, index) => ({
      filePath: `lessons/${lessonEntries[index].topic.slug}/index.html`,
      ...page,
    })),
    ...aiPages.map((page) => ({
      filePath: `ai-courses/${path.basename(page.canonicalPath)}/index.html`,
      ...page,
    })),
  ];

  await Promise.all(
    pages.map((page) => writeFileDeep(path.join(DIST_DIR, page.filePath), page.html))
  );

  const lastmod = DEFAULT_LAST_MOD;
  const sitemapUrls = [
    { loc: `${SITE_URL}/`, lastmod, changefreq: 'weekly', priority: 1.0 },
    ...pages.map((page) => ({
      loc: `${SITE_URL}${page.canonicalPath}`,
      lastmod,
      changefreq: page.canonicalPath.startsWith('/lessons/') ? 'monthly' : 'weekly',
      priority: page.canonicalPath.startsWith('/lessons/') ? 0.7 : 0.8,
    })),
    { loc: `${SITE_URL}/terms.html`, lastmod, changefreq: 'yearly', priority: 0.3 },
    { loc: `${SITE_URL}/privacy.html`, lastmod, changefreq: 'yearly', priority: 0.3 },
    { loc: `${SITE_URL}/refund.html`, lastmod, changefreq: 'yearly', priority: 0.3 },
    { loc: `${SITE_URL}/contact.html`, lastmod, changefreq: 'yearly', priority: 0.3 },
  ];
  const sitemap = buildSitemap(sitemapUrls, lastmod);
  const robots = buildRobots();
  const llms = buildLlmsIndex({
    tracks,
    aiEntries,
    lessonEntries,
    bundleTier,
    lastmod,
    arenaDrillCount: ARENA_DRILL_COUNT,
  }).replace(/[\u2013\u2014]/g, '-');
  const llmsFull = buildLlmsFull({ lessonEntries, aiEntries, lastmod }).replace(
    /[\u2013\u2014]/g,
    '-'
  );

  await writePublicAndDist('sitemap.xml', sitemap);
  await writePublicAndDist('robots.txt', robots);
  await writePublicAndDist('llms.txt', llms);
  await writePublicAndDist('llms-full.txt', llmsFull);

  console.log(
    `Generated ${pages.length} static SEO pages, sitemap (${sitemapUrls.length} URLs), robots.txt, llms.txt, and llms-full.txt.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
