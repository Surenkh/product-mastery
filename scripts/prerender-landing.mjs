import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDEX_PATH = path.join(ROOT, 'dist', 'index.html');
const ROOT_MARKER = '<div id="root"></div>';

function noop() {}

const server = await createServer({
  root: ROOT,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
  optimizeDeps: { noDiscovery: true },
});

let landingHtml;
try {
  const { LandingPage } = await server.ssrLoadModule('/src/components/LandingPage.tsx');
  landingHtml = renderToStaticMarkup(
    React.createElement(LandingPage, {
      theme: 'light',
      soundEnabled: true,
      currentUser: null,
      onToggleTheme: noop,
      onToggleSound: noop,
      onStartLesson: noop,
      onOpenOverview: noop,
      onOpenAiHub: noop,
      onOpenAiCourse: noop,
      onOpenArena: noop,
      onOpenAuth: noop,
      onOpenAccount: noop,
      onStartCheckout: undefined,
      isPro: false,
      entitlementReady: true,
    })
  );
} finally {
  await server.close();
}

// React 19 only emits resource hints during server rendering. Strip them so the
// snapshot remains clean, semantic body HTML inside the root mount.
landingHtml = landingHtml.replace(/<link\b[^>]*\brel="preload"[^>]*>/g, '');

const snapshot = `<div class="pm-prerender-shell" data-prerender="landing">${landingHtml}</div>`;
const indexPath = INDEX_PATH;
const source = await fs.readFile(indexPath, 'utf8');

if (!source.includes(ROOT_MARKER)) {
  throw new Error(
    `Could not find ${ROOT_MARKER} in dist/index.html. Run vite build before prerendering the landing page.`
  );
}

const output = source.replace(ROOT_MARKER, `<div id="root">${snapshot}</div>`);
await fs.writeFile(indexPath, output, 'utf8');

console.log(
  `Injected semantic landing snapshot into dist/index.html (${landingHtml.length} chars).`
);
