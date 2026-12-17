import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/platform.css';
import './styles/ai-hub.css';
import './styles/mobile.css';
import { captureAttributionFromUrl } from './lib/attribution';
import type { Root } from 'react-dom/client';

async function start() {
  captureAttributionFromUrl();
  const rootElement = document.getElementById('root')!;

  // The inline head bootstrap hides the prerendered landing shell when the
  // visitor is signed in, on an app hash route, or on a recovery/auth callback.
  // Those routes still boot the full workspace immediately.
  const isGuestLanding = !document.documentElement.classList.contains('pm-hide-prerender');

  if (isGuestLanding) {
    const { hydrateLandingEntry, mountLandingEntry } = await import('./landing/LandingEntry');
    let appStarted = false;
    let hydratedRoot: Root | null = null;
    const openAppRoute = (hash: string) => {
      if (hash && window.location.hash !== `#${hash}`) window.location.hash = hash;
      if (appStarted) return;
      appStarted = true;
      void import('./appBootstrap').then(({ startReactApp }) => {
        if (hydratedRoot) void startReactApp(hydratedRoot);
      });
    };
    hydratedRoot = rootElement.querySelector('.pm-prerender-shell')
      ? hydrateLandingEntry(rootElement, openAppRoute)
      : mountLandingEntry(rootElement, openAppRoute);
    return;
  }

  const { createRoot } = await import('react-dom/client');
  const root = createRoot(rootElement);
  const { startReactApp } = await import('./appBootstrap');
  await startReactApp(root);
}

void start();
