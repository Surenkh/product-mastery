import { StrictMode, useEffect, useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import type { AuthMode, BillingCycle } from '../types/auth';
import { getSoundEnabled, setSoundEnabled } from '../utils/soundEngine';
import { LandingPage } from '../components/LandingPage';

const THEME_STORAGE_KEY = 'pm_mastery_theme_v1';
type ThemeMode = 'light' | 'dark';

function loadTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // Ignore storage access errors.
  }
  return 'light';
}

function authHash(
  mode: AuthMode,
  plan?: 'course' | 'bundle',
  cycle?: BillingCycle
): string {
  if (!plan) return `auth/${mode}`;
  const params = new URLSearchParams();
  params.set('plan', plan);
  params.set('cycle', cycle ?? 'yearly');
  return `auth/${mode}?${params.toString()}`;
}

interface LandingEntryProps {
  onOpenAppRoute: (hash: string) => void;
  initialTheme?: ThemeMode;
  initialSoundEnabled?: boolean;
  syncStoredPreferences?: boolean;
}

export function LandingEntry({
  onOpenAppRoute,
  initialTheme = 'light',
  initialSoundEnabled = true,
  syncStoredPreferences = false,
}: LandingEntryProps) {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);
  const [soundEnabled, setSoundEnabledState] =
    useState<boolean>(initialSoundEnabled);
  const [preferencesSynced, setPreferencesSynced] = useState(!syncStoredPreferences);

  useEffect(() => {
    if (!preferencesSynced) {
      setTheme(loadTheme());
      setSoundEnabledState(getSoundEnabled());
      setPreferencesSynced(true);
      return;
    }
    const root = document.documentElement;
    if (theme === 'dark') root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors.
    }
  }, [theme, preferencesSynced]);

  const toggleSound = () => {
    setSoundEnabledState((previous) => {
      const next = !previous;
      setSoundEnabled(next);
      return next;
    });
  };

  return (
    <div className="pm-prerender-shell" data-prerender="landing">
      <LandingPage
        theme={theme}
        soundEnabled={soundEnabled}
        currentUser={null}
        onToggleTheme={() => setTheme((previous) => (previous === 'dark' ? 'light' : 'dark'))}
        onToggleSound={toggleSound}
        onStartLesson={(topicId) => onOpenAppRoute(`topic/${topicId}/study`)}
        onOpenOverview={() => onOpenAppRoute('overview')}
        onOpenAiHub={() => onOpenAppRoute('ai')}
        onOpenAiCourse={(courseNumber) => onOpenAppRoute(`ai/course/${courseNumber}`)}
        onOpenArena={() => onOpenAppRoute('arena')}
        onOpenAuth={(mode, plan, cycle) => onOpenAppRoute(authHash(mode, plan, cycle))}
        onOpenAccount={() => onOpenAppRoute('account')}
        onStartCheckout={undefined}
        isPro={false}
        entitlementReady
      />
    </div>
  );
}

export function hydrateLandingEntry(
  container: HTMLElement,
  onOpenAppRoute: (hash: string) => void
): Root {
  return hydrateRoot(
    container,
    <StrictMode>
      <LandingEntry
        onOpenAppRoute={onOpenAppRoute}
        initialTheme="light"
        initialSoundEnabled
        syncStoredPreferences
      />
    </StrictMode>
  );
}

/**
 * Development fallback for Vite's unprerendered index.html. Production always
 * takes the hydrating path so the static landing markup is reused.
 */
export function mountLandingEntry(
  container: HTMLElement,
  onOpenAppRoute: (hash: string) => void
): Root {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <LandingEntry
        onOpenAppRoute={onOpenAppRoute}
        initialTheme="light"
        initialSoundEnabled
        syncStoredPreferences
      />
    </StrictMode>
  );
  return root;
}
