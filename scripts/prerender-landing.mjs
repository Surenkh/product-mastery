import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { DEFAULT_SAME_AS } from './lib/seo-html.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDEX_PATH = path.join(ROOT, 'dist', 'index.html');
const ROOT_MARKER = '<div id="root"></div>';
const SAME_AS = (process.env.SEO_SAME_AS || DEFAULT_SAME_AS.join(','))
  .split(',')
  .map((value) => value.trim())
  .filter((value) => /^https:\/\//i.test(value));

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
  const { LandingEntry } = await server.ssrLoadModule('/src/landing/LandingEntry.tsx');
  landingHtml = renderToString(
    React.createElement(LandingEntry, {
      onOpenAppRoute: noop,
      initialTheme: 'light',
      initialSoundEnabled: true,
      syncStoredPreferences: false,
    })
  );
} finally {
  await server.close();
}

// React 19 only emits resource hints during server rendering. Strip them so the
// snapshot remains clean, semantic body HTML inside the root mount.
landingHtml = landingHtml.replace(/<link\b[^>]*\brel="preload"[^>]*>/g, '');

const indexPath = INDEX_PATH;
let source = await fs.readFile(indexPath, 'utf8');

if (SAME_AS.length > 0) {
  const ldMatch = source.match(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/i
  );
  if (ldMatch) {
    const ld = JSON.parse(ldMatch[2]);
    const organization = ld['@graph']?.find(
      (node) => node['@type'] === 'EducationalOrganization'
    );
    if (organization) {
      organization.sameAs = SAME_AS;
      source = source.replace(
        ldMatch[0],
        `${ldMatch[1]}${JSON.stringify(ld, null, 2)}${ldMatch[3]}`
      );
    }
  }
}

if (!source.includes(ROOT_MARKER)) {
  throw new Error(
    `Could not find ${ROOT_MARKER} in dist/index.html. Run vite build before prerendering the landing page.`
  );
}

const output = source.replace(ROOT_MARKER, `<div id="root">${landingHtml}</div>`);
await fs.writeFile(indexPath, output, 'utf8');

console.log(
  `Injected semantic landing snapshot into dist/index.html (${landingHtml.length} chars).`
);
