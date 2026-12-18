import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Cpu,
  Home,
  Menu,
  Moon,
  PanelLeftOpen,
  Sun,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { AI_COURSE_MAP, AI_TRACKS, getTrackForCourse } from './data/aiHubCatalog';
import { getCachedAiCourseContent, loadAiCourseContent } from './data/aiTracks';
import { PILLAR_MAP, TOPIC_MAP } from './data/curriculum';
import { ARENA_CORRECT_MAP, ARENA_DRILL_COUNT } from './data/arena/arenaManifest';
import { XP_VALUES } from './data/gamification';
import {
  getCachedLessonContent,
  hasLessonContent,
  loadLessonContent,
} from './data/lessons';
import {
  getCachedPillarCapstone,
  hasPillarCapstone,
  loadPillarCapstone,
} from './data/capstones/capstoneManifest';
import {
  clearPasswordRecoveryPending,
  getPasswordRecoveryError,
  isPasswordRecoveryPending,
  loadCurrentSessionUser,
  signOutSession,
  subscribePasswordRecovery,
} from './state/authStore';
import {
  computeQuizStats,
  createEmptyProgress,
  GUEST_OWNER_KEY,
  hasMeaningfulProgress,
  loadProgress,
  saveProgress,
} from './state/progressStore';
import { mergeProgressStates } from './state/progressMerge';
import {
  applyEntitlementToUser,
  fetchProfile,
  fetchSubscription,
  fetchUserProgress,
  saveOnboardingGoal,
  saveUserProgress,
  saveUserProgressKeepalive,
  type OnboardingGoal,
  type ProfileRow,
  type SubscriptionRow,
} from './lib/cloudData';
import type { AuthGateReason, AuthMode, AuthUser, BillingCycle } from './types/auth';
import { isPricingLandingUrl } from './utils/landingLocation';
import type { CourseProgressState, LessonContent, PillarCapstone } from './types/course';
import {
  AI_TOTAL_COURSES,
  canAccessCapstone,
  canAccessTopic,
  isTopicFreeForGuest,
} from './utils/accessControl';
import { getUserDisplayName } from './utils/avatarImage';
import {
  applyXpActions,
  evaluateAchievements,
  hydrateGamificationFromExistingProgress,
  normalizeGamificationState,
  reconcileStreak,
  slugifyExampleKey,
  type GamificationToastItem,
  type XpAwardRequest,
} from './utils/gamificationEngine';
import {
  getSoundEnabled,
  playAchievementFanfare,
  playPageFlip,
  playShieldChime,
  playXpSpark,
  setSoundEnabled,
} from './utils/soundEngine';
import { GamificationFeedbackOverlay } from './components/GamificationFeedbackOverlay';
import { CheckoutConfirmation } from './components/CheckoutConfirmation';
import { OnboardingGoalPicker } from './components/OnboardingGoalPicker';
import {
  hasDismissedOnboarding,
  markOnboardingDismissed,
} from './lib/onboardingDismissal';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { ResetPasswordView } from './components/ResetPasswordView';
import { RouteErrorBoundary } from './components/RouteErrorBoundary';
import { SidebarTree } from './components/SidebarTree';
import { MobileBottomNav } from './components/MobileBottomNav';
import { SyncErrorBanner } from './components/SyncErrorBanner';
import { FoundingBetaBanner } from './components/FoundingBetaBanner';
import {
  getPolarPriceDetails,
  isBillingEnabled,
  startPolarCheckout,
} from './lib/polar';
import { getAttributionParams } from './lib/attribution';
import { TopbarGamificationHud, type XpBurstState } from './components/TopbarGamificationHud';
import { UserAvatar } from './components/UserAvatar';
import { isFoundingBetaPass } from './lib/foundingBeta';
import type { LessonTabId } from './components/LessonView';
import {
  flushPendingGaEvents,
  hasAnalyticsConsent,
  setAnalyticsIdentity,
  subscribeAnalyticsConsent,
  trackPageView,
  trackPurchaseOnce,
  trackValueEvent,
} from './lib/analytics';

const AchievementsModal = lazy(() =>
  import('./components/AchievementsModal').then((m) => ({ default: m.AchievementsModal }))
);

const LandingPage = lazy(() =>
  import('./components/LandingPage').then((m) => ({ default: m.LandingPage }))
);
const AuthView = lazy(() =>
  import('./components/AuthView').then((m) => ({ default: m.AuthView }))
);
const AccountView = lazy(() =>
  import('./components/AccountView').then((m) => ({ default: m.AccountView }))
);
const CourseOverview = lazy(() =>
  import('./components/CourseOverview').then((m) => ({ default: m.CourseOverview }))
);
const LessonView = lazy(() =>
  import('./components/LessonView').then((m) => ({ default: m.LessonView }))
);
const CapstoneView = lazy(() =>
  import('./components/CapstoneView').then((m) => ({ default: m.CapstoneView }))
);
const QuizArenaView = lazy(() =>
  import('./components/QuizArenaView').then((m) => ({ default: m.QuizArenaView }))
);
const AIHubRoadmapView = lazy(() =>
  import('./components/AIHubRoadmapView').then((m) => ({ default: m.AIHubRoadmapView }))
);
const AICourseView = lazy(() =>
  import('./components/AICourseView').then((m) => ({ default: m.AICourseView }))
);

type ThemeMode = 'light' | 'dark';
const THEME_STORAGE_KEY = 'pm_mastery_theme_v1';

const MOBILE_LESSON_LABELS: Record<string, string> = {
  '1.1': 'Empowered Teams',
  '1.2': 'Product Role',
  '1.3': 'Vision & OKRs',
  '2.1': 'Problem Space',
  '2.2': 'Segmentation',
  '2.3': 'Value Props',
  '2.4': 'Discovery',
  '3.1': 'Mental Models',
  '3.2': 'Usability',
  '3.3': 'Habit Design',
};

interface RouteState {
  view:
    | 'home'
    | 'auth'
    | 'account'
    | 'overview'
    | 'lesson'
    | 'capstone'
    | 'arena'
    | 'ai-hub'
    | 'ai-course';
  authMode: AuthMode;
  topicId: string | null;
  capstonePillarId: string | null;
  aiCourseNumber: number | null;
  tab: LessonTabId;
  returnHash: string | null;
  selectedPlan: 'course' | 'bundle' | null;
  selectedCycle: BillingCycle;
  gateReason: AuthGateReason;
}

interface ProgressEnvelope {
  ownerKey: string;
  data: CourseProgressState;
}

const SAFE_RETURN_HASH_RE =
  /^(hub|overview|arena|account|ai|ai\/course\/(?:[1-9]|[12][0-9]|30)|topic\/[0-9]+\.[0-9]+(?:\/(?:study|test))?|capstone\/pillar-[0-9]+)$/;

function sanitizeReturnHash(candidate: string | null): string | null {
  if (!candidate) return null;
  const trimmed = candidate.replace(/^#\/?/, '').trim();
  return SAFE_RETURN_HASH_RE.test(trimmed) ? trimmed : null;
}

function getCurrentWorkspaceHash(r: RouteState): string | null {
  if (r.view === 'overview') return 'overview';
  if (r.view === 'arena') return 'arena';
  if (r.view === 'account') return 'account';
  if (r.view === 'ai-hub') return 'ai';
  if (r.view === 'ai-course' && r.aiCourseNumber) return `ai/course/${r.aiCourseNumber}`;
  if (r.view === 'capstone' && r.capstonePillarId) return `capstone/${r.capstonePillarId}`;
  if (r.view === 'lesson' && r.topicId) {
    return r.tab === 'test' ? `topic/${r.topicId}/test` : `topic/${r.topicId}`;
  }
  return null;
}

function getAnalyticsRoutePath(r: RouteState): string {
  const workspaceHash = getCurrentWorkspaceHash(r);
  if (workspaceHash) return `/#${workspaceHash}`;
  if (r.view === 'auth') return `/#auth/${r.authMode}`;
  if (r.view === 'home') {
    return window.location.pathname.replace(/\/+$/, '').toLowerCase() === '/pricing'
      ? '/pricing'
      : '/';
  }
  return '/';
}

function createBaseRoute(overrides: Partial<RouteState> = {}): RouteState {
  return {
    view: 'home',
    authMode: 'signin',
    topicId: null,
    capstonePillarId: null,
    aiCourseNumber: null,
    tab: 'study',
    returnHash: null,
    selectedPlan: null,
    selectedCycle: 'yearly',
    gateReason: null,
    ...overrides,
  };
}

function parseHashRoute(): RouteState {
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  const [hashPath, queryStr] = rawHash.split('?');
  const params = new URLSearchParams(queryStr ?? '');
  const returnHash = sanitizeReturnHash(params.get('next'));
  const rawPlan = params.get('plan');
  const selectedPlan: 'course' | 'bundle' | null =
    rawPlan === 'course' || rawPlan === 'bundle' ? rawPlan : null;
  const rawCycle = params.get('cycle');
  const selectedCycle: BillingCycle = rawCycle === 'monthly' ? 'monthly' : 'yearly';
  const rawReason = params.get('reason');
  const gateReason: AuthGateReason =
    rawReason === 'lesson-gate' ||
    rawReason === 'arena-limit' ||
    rawReason === 'account-required' ||
    rawReason === 'ai-pro-gate'
      ? rawReason
      : null;

  if (!hashPath || hashPath === 'home') {
    return createBaseRoute({ view: 'home' });
  }
  if (hashPath === 'hub') {
    return createBaseRoute({ view: 'overview' });
  }
  if (hashPath === 'auth/signin' || hashPath === 'auth/signup') {
    return createBaseRoute({
      view: 'auth',
      authMode: hashPath === 'auth/signup' ? 'signup' : 'signin',
      returnHash,
      selectedPlan,
      selectedCycle,
      gateReason,
    });
  }
  if (hashPath === 'account') {
    return createBaseRoute({ view: 'account' });
  }
  if (hashPath === 'overview') {
    return createBaseRoute({ view: 'overview' });
  }
  if (hashPath === 'arena') {
    return createBaseRoute({ view: 'arena' });
  }
  if (hashPath === 'ai') {
    return createBaseRoute({ view: 'ai-hub' });
  }
  const aiCourseMatch = hashPath.match(/^ai\/course\/([0-9]+)$/);
  if (aiCourseMatch) {
    const num = Number(aiCourseMatch[1]);
    if (Number.isInteger(num) && num >= 1 && num <= AI_TOTAL_COURSES && AI_COURSE_MAP[num]) {
      return createBaseRoute({ view: 'ai-course', aiCourseNumber: num });
    }
    return createBaseRoute({ view: 'ai-hub' });
  }
  const capMatch = hashPath.match(/^capstone\/([^/]+)$/);
  if (capMatch) {
    const pid = capMatch[1];
    if (PILLAR_MAP[pid] && hasPillarCapstone(pid)) {
      return createBaseRoute({ view: 'capstone', capstonePillarId: pid });
    }
  }
  const match = hashPath.match(/^topic\/([^/]+)(?:\/(study|test))?$/);
  if (match) {
    const topicId = match[1];
    const tab: LessonTabId = match[2] === 'test' ? 'test' : 'study';
    const topic = TOPIC_MAP[topicId];
    if (topic && topic.status === 'completed' && hasLessonContent(topicId)) {
      return createBaseRoute({ view: 'lesson', topicId, tab });
    }
  }
  return createBaseRoute({ view: 'home' });
}

function loadInitialTheme(): ThemeMode {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute());
  const lastTrackedPageRef = useRef<string | null>(null);
  const initialPageViewCheckedRef = useRef(false);
  const [theme, setTheme] = useState<ThemeMode>(() => loadInitialTheme());
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => getSoundEnabled());
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [arenaDrillActive, setArenaDrillActive] = useState(false);
  const [arenaExitSignal, setArenaExitSignal] = useState(0);

  const showMobileBottomNav =
    route.view === 'overview' ||
    route.view === 'ai-hub' ||
    route.view === 'account' ||
    (route.view === 'arena' && !arenaDrillActive);
  const isMobileFocusedView =
    route.view === 'lesson' ||
    route.view === 'ai-course' ||
    route.view === 'capstone' ||
    (route.view === 'arena' && arenaDrillActive);
  const showMobileFocusBar =
    route.view === 'lesson' ||
    route.view === 'capstone' ||
    (route.view === 'arena' && arenaDrillActive);

  useEffect(() => {
    if (route.view !== 'arena' && arenaDrillActive) {
      setArenaDrillActive(false);
    }
  }, [route.view, arenaDrillActive]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('pm-mobile-has-nav', showMobileBottomNav);
    root.classList.toggle('pm-mobile-has-focus-bar', showMobileFocusBar);
    return () => {
      root.classList.remove('pm-mobile-has-nav', 'pm-mobile-has-focus-bar');
    };
  }, [showMobileBottomNav, showMobileFocusBar]);

  const initialUserRef = useRef<AuthUser | null | undefined>(undefined);
  if (initialUserRef.current === undefined) {
    initialUserRef.current = loadCurrentSessionUser();
  }
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(initialUserRef.current);
  const currentUserRef = useRef<AuthUser | null>(currentUser);
  currentUserRef.current = currentUser;
  const [envelope, setEnvelope] = useState<ProgressEnvelope>(() => {
    const ownerKey = initialUserRef.current?.id ?? GUEST_OWNER_KEY;
    return {
      ownerKey,
      data: loadProgress(ownerKey),
    };
  });
  const envelopeRef = useRef<ProgressEnvelope>(envelope);
  envelopeRef.current = envelope;
  const progress = envelope.data;

  const [toastQueue, setToastQueue] = useState<GamificationToastItem[]>([]);
  const [recentXpBurst, setRecentXpBurst] = useState<XpBurstState | null>(null);
  const [achievementsModalOpen, setAchievementsModalOpen] = useState(false);
  const [cloudSyncError, setCloudSyncError] = useState<string | null>(null);
  const [cloudRetryNonce, setCloudRetryNonce] = useState(0);
  const [subscription, setSubscription] = useState<SubscriptionRow | null>(null);
  const subscriptionRef = useRef<SubscriptionRow | null>(null);
  const [entitlementReady, setEntitlementReady] = useState<boolean>(
    () => !initialUserRef.current
  );
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [onboardingSavingGoal, setOnboardingSavingGoal] = useState<OnboardingGoal | null>(null);
  const [onboardingError, setOnboardingError] = useState<string | null>(null);
  const [onboardingDismissedUserId, setOnboardingDismissedUserId] = useState<string | null>(null);
  const [passwordRecovery, setPasswordRecovery] = useState<boolean>(() =>
    isPasswordRecoveryPending()
  );
  const [checkoutConfirmOpen, setCheckoutConfirmOpen] = useState<boolean>(() => {
    try {
      return new URLSearchParams(window.location.search).get('checkout') === 'success';
    } catch {
      return false;
    }
  });
  const [analyticsConsent, setAnalyticsConsent] = useState<boolean>(() =>
    hasAnalyticsConsent()
  );
  const cloudReadyOwnerRef = useRef<string | null>(null);
  const cloudLoadGenerationRef = useRef(0);
  const cloudSaveTimerRef = useRef<number | null>(null);
  const cloudSaveVersionRef = useRef(0);

  const dismissToast = useCallback((id: string) => {
    setToastQueue((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToasts = useCallback((items: GamificationToastItem[], playAmbientSound: boolean = false) => {
    if (items.length > 0) {
      setToastQueue((prev) => {
        const seen = new Set(prev.map((i) => i.id));
        const next = items.filter((n) => !seen.has(n.id));
        return next.length > 0 ? [...prev, ...next] : prev;
      });
    }
    const hasMajor = items.some((n) => n.kind === 'achievement' || n.kind === 'rank-up');
    const hasShield = items.some((n) => n.kind === 'shield-applied');
    if (hasMajor) {
      playAchievementFanfare();
    } else if (hasShield) {
      playShieldChime();
    } else if (playAmbientSound) {
      playXpSpark();
    }
  }, []);

  // Password recovery normally clears the URL and signs in without a reload.
  // If no in-memory user is available yet, it falls back to a clean reload;
  // surface the confirmation toast on that fresh mount.
  useEffect(() => {
    let showPasswordUpdatedToast = false;
    try {
      if (window.sessionStorage.getItem('pm_password_updated') === '1') {
        window.sessionStorage.removeItem('pm_password_updated');
        showPasswordUpdatedToast = true;
      }
    } catch {
      // Ignore storage access errors.
    }
    if (showPasswordUpdatedToast) {
      pushToasts(
        [{ id: `password-updated-${Date.now()}`, kind: 'password-updated' }],
        false
      );
    }
  }, [pushToasts]);

  const setProgress = useCallback(
    (updater: (prev: CourseProgressState) => CourseProgressState) => {
      setEnvelope((current) => {
        const next = {
          ownerKey: current.ownerKey,
          data: updater(current.data),
        };
        envelopeRef.current = next;
        return next;
      });
    },
    []
  );

  const commitProgressWithXp = useCallback(
    (
      mutator: (prev: CourseProgressState) => {
        nextState: CourseProgressState;
        xpRequests: XpAwardRequest[];
        playSparkIfNoMajor?: boolean;
      }
    ) => {
      const current = envelopeRef.current;
      const { nextState, xpRequests, playSparkIfNoMajor = false } = mutator(current.data);

      // Guests can save learning/practice progress locally, but XP, streaks,
      // rank, achievements and their toasts are registered-account only.
      if (!currentUserRef.current) {
        const guestEnv: ProgressEnvelope = {
          ownerKey: current.ownerKey,
          data: nextState,
        };
        envelopeRef.current = guestEnv;
        setEnvelope(guestEnv);
        return;
      }

      const result = applyXpActions(nextState, xpRequests);
      const updatedEnv: ProgressEnvelope = {
        ownerKey: current.ownerKey,
        data: result.nextProgress,
      };
      envelopeRef.current = updatedEnv;
      setEnvelope(updatedEnv);

      if (result.totalXpGained > 0) {
        setRecentXpBurst({
          id: Date.now() + Math.random(),
          amount: result.totalXpGained,
          label: result.lastXpLabel ?? 'XP Earned',
        });
      }
      if (result.notifications.length > 0 || (playSparkIfNoMajor && result.totalXpGained > 0)) {
        pushToasts(result.notifications, playSparkIfNoMajor && result.totalXpGained > 0);
      }
    },
    [pushToasts]
  );

  const trackStudyCompleteOnce = useCallback((topicId: string) => {
    const markerKey = `pm_study_complete_v1_${envelopeRef.current.ownerKey}_${topicId}`;
    try {
      if (window.localStorage.getItem(markerKey) === '1') return;
    } catch {
      // Best-effort dedupe; still send the event if storage is unavailable.
    }
    trackValueEvent('lesson_study_complete', {
      content_id: topicId,
      pillar_id: TOPIC_MAP[topicId]?.pillarId,
    });
    try {
      window.localStorage.setItem(markerKey, '1');
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const [loadedLesson, setLoadedLesson] = useState<LessonContent | undefined>(() =>
    route.topicId ? getCachedLessonContent(route.topicId) : undefined
  );
  const [lessonLoading, setLessonLoading] = useState<boolean>(() =>
    Boolean(route.view === 'lesson' && route.topicId && !getCachedLessonContent(route.topicId))
  );

  useEffect(() => {
    if (route.view !== 'lesson' || !route.topicId) {
      setLessonLoading(false);
      return;
    }
    const tid = route.topicId;
    const cached = getCachedLessonContent(tid);
    if (cached) {
      setLoadedLesson(cached);
      setLessonLoading(false);
      return;
    }
    let cancelled = false;
    setLessonLoading(true);
    void loadLessonContent(tid).then((lesson) => {
      if (cancelled) return;
      setLoadedLesson(lesson);
      setLessonLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [route.view, route.topicId]);

  const [loadedCapstone, setLoadedCapstone] = useState<PillarCapstone | undefined>(() =>
    route.capstonePillarId ? getCachedPillarCapstone(route.capstonePillarId) : undefined
  );
  const [capstoneLoading, setCapstoneLoading] = useState<boolean>(() =>
    Boolean(
      route.view === 'capstone' &&
        route.capstonePillarId &&
        !getCachedPillarCapstone(route.capstonePillarId)
    )
  );

  useEffect(() => {
    if (route.view !== 'capstone' || !route.capstonePillarId) {
      setCapstoneLoading(false);
      return;
    }
    const pid = route.capstonePillarId;
    const cached = getCachedPillarCapstone(pid);
    if (cached) {
      setLoadedCapstone(cached);
      setCapstoneLoading(false);
      return;
    }
    let cancelled = false;
    setCapstoneLoading(true);
    void loadPillarCapstone(pid).then((cap) => {
      if (cancelled) return;
      setLoadedCapstone(cap);
      setCapstoneLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [route.view, route.capstonePillarId]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    // Flush computed styles synchronously so background and ink snap together with zero white flash
    void root.offsetHeight;
    root.classList.remove('theme-switching');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => subscribePasswordRecovery(setPasswordRecovery), []);

  useEffect(() => subscribeAnalyticsConsent(setAnalyticsConsent), []);

  useEffect(() => {
    if (analyticsConsent) flushPendingGaEvents();
  }, [analyticsConsent]);

  // Keep the analytics identity in sync with the server-derived plan. The
  // analyticsConsent dependency re-applies the opaque GA4 User-ID when a learner
  // accepts analytics after an earlier page load.
  useLayoutEffect(() => {
    setAnalyticsIdentity(
      currentUser
        ? {
            userId: currentUser.id,
            userPlan: currentUser.plan === 'bundle' ? 'pro' : 'free',
            signedUpAt: currentUser.createdAt,
          }
        : null
    );
  }, [currentUser?.id, currentUser?.plan, currentUser?.createdAt, analyticsConsent]);

  useEffect(() => {
    if (!recentXpBurst) return;
    const timer = window.setTimeout(() => setRecentXpBurst(null), 1600);
    return () => window.clearTimeout(timer);
  }, [recentXpBurst]);

  // Load cloud progress, profile, and server-derived entitlement for the signed-in user.
  useEffect(() => {
    const userId = currentUser?.id ?? null;
    const generation = ++cloudLoadGenerationRef.current;
    setEntitlementReady(!userId);
    cloudReadyOwnerRef.current = null;
    cloudSaveVersionRef.current += 1;
    if (cloudSaveTimerRef.current) {
      window.clearTimeout(cloudSaveTimerRef.current);
      cloudSaveTimerRef.current = null;
    }

    if (!userId) {
      subscriptionRef.current = null;
      setSubscription(null);
      setProfile(null);
      setOnboardingError(null);
      setCloudSyncError(null);
      return;
    }

    setCloudSyncError(null);
    setProfile(null);
    setOnboardingError(null);
    void (async () => {
      const [progressResult, profileResult, subscriptionResult] = await Promise.all([
        fetchUserProgress(userId),
        fetchProfile(userId),
        fetchSubscription(userId),
      ]);
      if (cloudLoadGenerationRef.current !== generation) return;

      subscriptionRef.current = subscriptionResult.data;
      setSubscription(subscriptionResult.data);
      setCurrentUser((prev) =>
        prev && prev.id === userId
          ? applyEntitlementToUser(prev, subscriptionResult.data)
          : prev
      );
      setProfile(profileResult.data);
      setEntitlementReady(true);
      setOnboardingError(null);

      if (profileResult.error || subscriptionResult.error) {
        console.warn('Profile or entitlement load issue:', {
          profileError: profileResult.error,
          subscriptionError: subscriptionResult.error,
        });
      }

      let merged =
        envelopeRef.current.ownerKey === userId
          ? envelopeRef.current.data
          : loadProgress(userId);
      if (progressResult.data?.progress) {
        merged = mergeProgressStates(merged, progressResult.data.progress);
      }

      const guestSnapshot = loadProgress(GUEST_OWNER_KEY);
      const guestMerged = hasMeaningfulProgress(guestSnapshot);
      if (guestMerged) {
        merged = mergeProgressStates(merged, guestSnapshot);
        saveProgress(createEmptyProgress(), GUEST_OWNER_KEY);
      }

      saveProgress(merged, userId);
      const nextEnv: ProgressEnvelope = { ownerKey: userId, data: merged };
      if (progressResult.error) {
        cloudReadyOwnerRef.current = null;
        setCloudSyncError(progressResult.error);
      } else {
        cloudReadyOwnerRef.current = userId;
      }
      envelopeRef.current = nextEnv;
      setEnvelope(nextEnv);

      if (guestMerged) {
        pushToasts([
          {
            id: `guest-merge-${userId}`,
            kind: 'progress-merged',
            message: 'Your guest progress has been merged into your account.',
          },
        ]);
      }
    })();

    return () => {
      if (cloudLoadGenerationRef.current === generation) {
        cloudLoadGenerationRef.current += 1;
      }
    };
  }, [currentUser?.id, cloudRetryNonce, pushToasts]);

  // A trialing entitlement with an explicit end date (including the Founding
  // Beta pass) should expire even if the tab stays open past the cutoff date.
  // Refetch the current subscription first so a real Polar trial that converted
  // to active during the open session is not incorrectly downgraded. Long
  // delays are chained because browsers cap a single setTimeout.
  useEffect(() => {
    if (!currentUser || !subscription) return;
    const userId = currentUser.id;
    const status = (subscription.status ?? '').toLowerCase();
    if (status !== 'trialing') return;
    const endsAt = subscription.current_period_end
      ? Date.parse(subscription.current_period_end)
      : Number.NaN;
    if (!Number.isFinite(endsAt) || endsAt <= Date.now()) return;

    let cancelled = false;
    let timer: number | undefined;
    const scheduleExpiryCheck = () => {
      const remaining = endsAt - Date.now();
      if (remaining <= 0) {
        void fetchSubscription(userId).then((result) => {
          if (cancelled || currentUserRef.current?.id !== userId) return;
          const nextSubscription = result.data ?? subscriptionRef.current;
          if (nextSubscription) {
            subscriptionRef.current = nextSubscription;
            setSubscription(nextSubscription);
            setCurrentUser((prev) =>
              prev ? applyEntitlementToUser(prev, nextSubscription) : prev
            );
          } else {
            setCurrentUser((prev) => (prev ? applyEntitlementToUser(prev, null) : prev));
          }
        });
        return;
      }
      timer = window.setTimeout(
        scheduleExpiryCheck,
        Math.min(remaining + 1_000, 2_000_000_000)
      );
    };

    scheduleExpiryCheck();
    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
    };
  }, [currentUser?.id, subscription]);

  // Keep a local cache and debounce cloud writes. The first load is handled above.
  useEffect(() => {
    saveProgress(envelope.data, envelope.ownerKey);
    if (cloudSaveTimerRef.current) {
      window.clearTimeout(cloudSaveTimerRef.current);
      cloudSaveTimerRef.current = null;
    }
    const ownerKey = envelope.ownerKey;
    const data = envelope.data;
    if (ownerKey === GUEST_OWNER_KEY) return;
    if (cloudReadyOwnerRef.current !== ownerKey) return;

    const version = ++cloudSaveVersionRef.current;
    cloudSaveTimerRef.current = window.setTimeout(() => {
      cloudSaveTimerRef.current = null;
      if (cloudReadyOwnerRef.current !== ownerKey) return;
      void saveUserProgress(ownerKey, data).then((result) => {
        if (cloudSaveVersionRef.current !== version) return;
        if (cloudReadyOwnerRef.current !== ownerKey) return;
        if (!result.ok) {
          setCloudSyncError(result.error ?? 'Could not save cloud progress.');
        } else {
          setCloudSyncError(null);
        }
      });
    }, 1200);

    return () => {
      if (cloudSaveTimerRef.current) {
        window.clearTimeout(cloudSaveTimerRef.current);
        cloudSaveTimerRef.current = null;
      }
    };
  }, [envelope]);

  // Best-effort flush when the tab is hidden, navigated away from, or closed.
  useEffect(() => {
    function flushCloudProgress() {
      const env = envelopeRef.current;
      if (cloudReadyOwnerRef.current === env.ownerKey && env.ownerKey !== GUEST_OWNER_KEY) {
        saveUserProgressKeepalive(env.ownerKey, env.data);
      }
    }
    function onVisibilityChange() {
      if (document.visibilityState === 'hidden') flushCloudProgress();
    }
    window.addEventListener('pagehide', flushCloudProgress);
    window.addEventListener('beforeunload', flushCloudProgress);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pagehide', flushCloudProgress);
      window.removeEventListener('beforeunload', flushCloudProgress);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const reconcileCurrentStreak = useCallback(() => {
    if (!currentUserRef.current) return;
    const current = envelopeRef.current;
    const norm = normalizeGamificationState(current.data.gamification);
    const reconciled = reconcileStreak(norm.streak);
    if (!reconciled.changed && current.data.gamification?.hydratedFromLegacy) return;

    const now = new Date();
    const baseState: CourseProgressState = {
      ...current.data,
      gamification: {
        ...norm,
        streak: reconciled.streak,
        hydratedFromLegacy: true,
      },
    };
    const nextEnv: ProgressEnvelope = { ownerKey: current.ownerKey, data: baseState };
    envelopeRef.current = nextEnv;
    setEnvelope(nextEnv);

    if (reconciled.shieldsApplied > 0) {
      pushToasts(
        [
          {
            id: `shield-${now.toISOString().slice(0, 10)}-${reconciled.shieldsApplied}`,
            kind: 'shield-applied',
            shieldsUsedNow: reconciled.shieldsApplied,
            remainingShields: reconciled.remainingShields,
            currentStreak: reconciled.streak.currentStreak,
          },
        ],
        false
      );
    }
    if (reconciled.wasReset) {
      pushToasts(
        [
          {
            id: `streak-reset-${now.toISOString().slice(0, 10)}-${reconciled.previousStreak}`,
            kind: 'streak-reset',
            previousStreak: reconciled.previousStreak,
          },
        ],
        false
      );
    }
  }, [pushToasts]);

  // Reconcile on load/account switch, at local midnight, and when the tab
  // returns to focus so shield application and streak-loss feedback are timely.
  useEffect(() => {
    reconcileCurrentStreak();
  }, [
    envelope.ownerKey,
    envelope.data.gamification?.streak.lastActiveDate,
    envelope.data.gamification?.streak.currentStreak,
    reconcileCurrentStreak,
  ]);

  useEffect(() => {
    let midnightTimer: number | null = null;

    function scheduleMidnightCheck() {
      if (midnightTimer !== null) window.clearTimeout(midnightTimer);
      const now = new Date();
      const nextMidnight = new Date(now);
      nextMidnight.setHours(24, 0, 0, 50);
      midnightTimer = window.setTimeout(() => {
        reconcileCurrentStreak();
        scheduleMidnightCheck();
      }, Math.max(1000, nextMidnight.getTime() - now.getTime()));
    }

    function onFocus() {
      reconcileCurrentStreak();
    }
    function onVisibilityChange() {
      if (document.visibilityState === 'visible') reconcileCurrentStreak();
    }

    scheduleMidnightCheck();
    window.addEventListener('focus', onFocus);
    window.addEventListener('pageshow', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      if (midnightTimer !== null) window.clearTimeout(midnightTimer);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('pageshow', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reconcileCurrentStreak]);

  // Auth & Unregistered Lesson/Capstone Route Guards
  useEffect(() => {
    if (passwordRecovery) return;
    if (route.view === 'account' && !currentUser) {
      window.location.hash = 'auth/signin?next=account&reason=account-required';
      setRoute(
        createBaseRoute({
          view: 'auth',
          authMode: 'signin',
          returnHash: 'account',
          gateReason: 'account-required',
        })
      );
    } else if (
      route.view === 'lesson' &&
      route.topicId &&
      !currentUser &&
      !isTopicFreeForGuest(route.topicId)
    ) {
      const targetNext =
        route.tab === 'test' ? `topic/${route.topicId}/test` : `topic/${route.topicId}`;
      window.location.hash = `auth/signup?next=${encodeURIComponent(targetNext)}&reason=lesson-gate`;
      setRoute(
        createBaseRoute({
          view: 'auth',
          authMode: 'signup',
          returnHash: targetNext,
          gateReason: 'lesson-gate',
        })
      );
    } else if (route.view === 'capstone' && route.capstonePillarId && !currentUser) {
      const targetNext = `capstone/${route.capstonePillarId}`;
      window.location.hash = `auth/signup?next=${encodeURIComponent(targetNext)}&reason=lesson-gate`;
      setRoute(
        createBaseRoute({
          view: 'auth',
          authMode: 'signup',
          returnHash: targetNext,
          gateReason: 'lesson-gate',
        })
      );
    } else if (
      route.view === 'lesson' &&
      route.topicId &&
      currentUser &&
      !canAccessTopic(currentUser, route.topicId)
    ) {
      window.location.hash = 'overview';
      setRoute(createBaseRoute({ view: 'overview' }));
    } else if (
      route.view === 'capstone' &&
      route.capstonePillarId &&
      currentUser &&
      !canAccessCapstone(currentUser, route.capstonePillarId)
    ) {
      window.location.hash = 'overview';
      setRoute(createBaseRoute({ view: 'overview' }));
    } else if (route.view === 'home' && currentUser && !isPricingLandingUrl()) {
      window.location.hash = 'overview';
      setRoute(createBaseRoute({ view: 'overview' }));
    } else if (route.view === 'auth' && currentUser) {
      const targetHash = route.returnHash ?? 'overview';
      window.location.hash = targetHash;
      setRoute(parseHashRoute());
    }
  }, [
    route.view,
    route.topicId,
    route.tab,
    route.capstonePillarId,
    route.returnHash,
    currentUser,
    passwordRecovery,
  ]);

  useEffect(() => {
    if (route.view === 'home') {
      document.title = isPricingLandingUrl()
        ? 'Pricing | Product Mastery'
        : 'Product Mastery — Interactive Product Management & AI Course';
    } else if (route.view === 'auth') {
      document.title =
        route.authMode === 'signup'
          ? 'Create Free Account | Product Mastery'
          : 'Sign In | Product Mastery';
    } else if (route.view === 'account') {
      document.title = 'Your Account | Product Mastery';
    } else if (route.view === 'overview') {
      document.title = 'Product Course Map | Product Mastery';
    } else if (route.view === 'ai-hub') {
      document.title = 'AI Knowledge Hub — 30 Visual AI Courses | Product Mastery';
    } else if (route.view === 'ai-course' && route.aiCourseNumber && AI_COURSE_MAP[route.aiCourseNumber]) {
      const meta = AI_COURSE_MAP[route.aiCourseNumber];
      document.title = `AI Course ${String(meta.number).padStart(2, '0')}: ${meta.shortTitle} | Product Mastery`;
    } else if (route.view === 'arena') {
      document.title = 'Product Quiz Arena — Interactive Drills | Product Mastery';
    } else if (route.view === 'capstone' && route.capstonePillarId && PILLAR_MAP[route.capstonePillarId]) {
      const p = PILLAR_MAP[route.capstonePillarId];
      document.title = `Pillar ${p.number} Capstone | Product Mastery`;
    } else if (route.topicId && TOPIC_MAP[route.topicId]) {
      const topic = TOPIC_MAP[route.topicId];
      const tabLabel = route.tab === 'test' ? 'Practice Quiz' : 'Study';
      document.title = `${topic.id} ${topic.title} — ${tabLabel} | Product Mastery`;
    }
  }, [route]);

  useEffect(() => {
    if (!analyticsConsent) {
      lastTrackedPageRef.current = null;
      return;
    }
    const path = getAnalyticsRoutePath(route);
    const routeKey = `${path}|${route.view}`;
    if (!initialPageViewCheckedRef.current) {
      initialPageViewCheckedRef.current = true;
      // Enhanced Measurement sends a page_view when gtag loads for this
      // document. A hard load / refresh of an app route is already covered by
      // that hit; only routes reached after load need a manual SPA page_view.
      const autoCoveredUrl = (
        window as Window & { __pmAutoPageViewUrl?: string }
      ).__pmAutoPageViewUrl;
      if (autoCoveredUrl === window.location.href) {
        lastTrackedPageRef.current = routeKey;
        return;
      }
    }
    // Tab switches update both the hash and local route state. De-duplicate
    // those consecutive identical route states so one navigation is one page_view.
    if (lastTrackedPageRef.current === routeKey) return;
    lastTrackedPageRef.current = routeKey;
    trackPageView({ path, view: route.view });
  }, [analyticsConsent, route]);

  useEffect(() => {
    if (!entitlementReady || route.view !== 'lesson' || !route.topicId) return;
    const topic = TOPIC_MAP[route.topicId];
    if (!topic) return;
    trackValueEvent('lesson_start', {
      content_id: route.topicId,
      pillar_id: topic.pillarId,
    });
  }, [entitlementReady, route.view, route.topicId]);

  useEffect(() => {
    if (!currentUser) return;
    let pendingGoogleAuth = false;
    try {
      pendingGoogleAuth =
        window.sessionStorage.getItem('pm_google_auth_pending') === '1';
      if (pendingGoogleAuth) {
        window.sessionStorage.removeItem('pm_google_auth_pending');
      }
    } catch {
      // Ignore storage errors.
    }
    if (!pendingGoogleAuth || currentUser.provider !== 'google') return;
    const createdAt = Date.parse(currentUser.createdAt);
    const isNewUser =
      Number.isFinite(createdAt) && Date.now() - createdAt < 5 * 60 * 1000;
    if (isNewUser) {
      trackValueEvent('sign_up', { method: 'google', ...getAttributionParams() });
    } else {
      trackValueEvent('login', { method: 'google' });
    }
  }, [currentUser]);

  const toggleSound = useCallback(() => {
    setSoundEnabledState((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) {
        playPageFlip();
      }
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    playPageFlip();
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigateHome = useCallback(() => {
    playPageFlip();
    if (currentUser) {
      window.location.hash = 'overview';
      setRoute(createBaseRoute({ view: 'overview' }));
    } else {
      window.location.hash = 'home';
      setRoute(createBaseRoute({ view: 'home' }));
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentUser]);

  const navigateAuth = useCallback(
    (
      mode: AuthMode,
      plan?: 'course' | 'bundle',
      nextHash?: string | null,
      gateReason: AuthGateReason = null,
      cycle: BillingCycle = 'yearly'
    ) => {
      const params = new URLSearchParams();
      const safeNext = sanitizeReturnHash(nextHash ?? null);
      if (safeNext) params.set('next', safeNext);
      if (plan) {
        params.set('plan', plan);
        params.set('cycle', cycle);
      }
      if (gateReason) params.set('reason', gateReason);
      const qs = params.toString();
      window.location.hash = qs ? `auth/${mode}?${qs}` : `auth/${mode}`;
      setRoute(
        createBaseRoute({
          view: 'auth',
          authMode: mode,
          returnHash: safeNext,
          selectedPlan: plan ?? null,
          selectedCycle: cycle,
          gateReason,
        })
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const navigateAccount = useCallback(() => {
    playPageFlip();
    if (!currentUser) {
      navigateAuth('signin', undefined, 'account', 'account-required');
      return;
    }
    window.location.hash = 'account';
    setRoute(createBaseRoute({ view: 'account' }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentUser, navigateAuth]);

  const navigateOverview = useCallback(() => {
    playPageFlip();
    window.location.hash = 'overview';
    setRoute(createBaseRoute({ view: 'overview' }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateAiHub = useCallback(() => {
    playPageFlip();
    window.location.hash = 'ai';
    setRoute(createBaseRoute({ view: 'ai-hub' }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateAiCourse = useCallback((courseNumber: number) => {
    if (!AI_COURSE_MAP[courseNumber]) {
      navigateAiHub();
      return;
    }
    playPageFlip();
    window.location.hash = `ai/course/${courseNumber}`;
    setRoute(createBaseRoute({ view: 'ai-course', aiCourseNumber: courseNumber }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [navigateAiHub]);

  const navigateArena = useCallback(() => {
    playPageFlip();
    window.location.hash = 'arena';
    setRoute(createBaseRoute({ view: 'arena' }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateTopic = useCallback(
    (topicId: string, tab: LessonTabId = 'study') => {
      const topic = TOPIC_MAP[topicId];
      if (!topic || topic.status !== 'completed' || !hasLessonContent(topicId)) return;
      if (!canAccessTopic(currentUser, topicId)) {
        if (currentUser) return;
        playPageFlip();
        const targetNext = tab === 'test' ? `topic/${topicId}/test` : `topic/${topicId}`;
        navigateAuth('signup', undefined, targetNext, 'lesson-gate');
        return;
      }
      playPageFlip();
      window.location.hash = tab === 'test' ? `topic/${topicId}/test` : `topic/${topicId}`;
      setRoute(createBaseRoute({ view: 'lesson', topicId, tab }));
      setProgress((prev) => {
        if (prev.visitedTopics[topicId]) return prev;
        return {
          ...prev,
          visitedTopics: { ...prev.visitedTopics, [topicId]: true },
        };
      });
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [currentUser, navigateAuth, setProgress]
  );

  const navigateCapstone = useCallback(
    (pillarId: string) => {
      if (!PILLAR_MAP[pillarId] || !hasPillarCapstone(pillarId)) return;
      if (!currentUser) {
        playPageFlip();
        navigateAuth('signup', undefined, `capstone/${pillarId}`, 'lesson-gate');
        return;
      }
      if (!canAccessCapstone(currentUser, pillarId)) return;
      playPageFlip();
      window.location.hash = `capstone/${pillarId}`;
      setRoute(createBaseRoute({ view: 'capstone', capstonePillarId: pillarId }));
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [currentUser, navigateAuth]
  );

  const handleAuthSuccess = useCallback(
    (user: AuthUser, isNewUser: boolean) => {
      setAnalyticsIdentity({
        userId: user.id,
        userPlan: user.plan === 'bundle' ? 'pro' : 'free',
        signedUpAt: user.createdAt,
      });
      setEntitlementReady(false);
      setCurrentUser(user);
      const nextEnv: ProgressEnvelope = {
        ownerKey: user.id,
        data: loadProgress(user.id),
      };
      envelopeRef.current = nextEnv;
      setEnvelope(nextEnv);

      const targetHash = route.returnHash ?? 'overview';
      window.location.hash = targetHash;
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (isNewUser) {
        trackValueEvent('sign_up', { method: 'email', ...getAttributionParams() });
      } else {
        trackValueEvent('login', { method: 'email' });
      }
    },
    [route.returnHash]
  );

  const handleOnboardingGoal = useCallback(
    async (goal: OnboardingGoal) => {
      if (!currentUser || onboardingSavingGoal) return;
      setOnboardingError(null);
      setOnboardingSavingGoal(goal);
      const result = await saveOnboardingGoal(currentUser.id, goal);
      setOnboardingSavingGoal(null);
      if (result.error || !result.data) {
        setOnboardingError(result.error ?? 'Could not save your goal. Please try again.');
        return;
      }
      setProfile(result.data);
      trackValueEvent('onboarding_goal_selected', { onboarding_goal: goal });
      if (goal === 'pm-foundations') {
        navigateTopic('1.1', 'study');
      } else if (goal === 'ai-for-pm') {
        navigateAiCourse(1);
      } else {
        navigateArena();
      }
    },
    [currentUser, onboardingSavingGoal, navigateTopic, navigateAiCourse, navigateArena]
  );

  const handleOnboardingClose = useCallback(() => {
    if (!currentUser) return;
    markOnboardingDismissed(currentUser.id);
    setOnboardingDismissedUserId(currentUser.id);
  }, [currentUser]);

  const handleLogout = useCallback(() => {
    const env = envelopeRef.current;
    if (currentUser && env.ownerKey === currentUser.id) {
      if (cloudReadyOwnerRef.current === currentUser.id) {
        saveUserProgressKeepalive(currentUser.id, env.data);
      }
    }
    cloudReadyOwnerRef.current = null;
    cloudLoadGenerationRef.current += 1;
    if (cloudSaveTimerRef.current) {
      window.clearTimeout(cloudSaveTimerRef.current);
      cloudSaveTimerRef.current = null;
    }
    setAnalyticsIdentity(null);
    signOutSession();
    setToastQueue([]);
    setRecentXpBurst(null);
    setAchievementsModalOpen(false);
    setMobileDrawerOpen(false);
    setEntitlementReady(true);
    setCurrentUser(null);
    const nextEnv: ProgressEnvelope = {
      ownerKey: GUEST_OWNER_KEY,
      data: loadProgress(GUEST_OWNER_KEY),
    };
    envelopeRef.current = nextEnv;
    setEnvelope(nextEnv);
    window.location.hash = 'home';
    setRoute(createBaseRoute({ view: 'home' }));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentUser]);

  const handleStartCheckout = useCallback(
    async (cycle: BillingCycle) => {
      if (!currentUser) return;
      if (!isBillingEnabled()) return;
      const result = await startPolarCheckout(cycle);
      if (!result.ok || !result.url) {
        window.alert(result.error ?? 'Could not open Polar checkout. Please try again.');
        return;
      }
      const priceDetails = result.priceDetails ?? getPolarPriceDetails(cycle);
      trackValueEvent('begin_checkout', {
        billing_cycle: cycle,
        price_id: priceDetails.priceId,
        value: priceDetails.value,
        currency: 'USD',
      });
      window.location.assign(result.url);
    },
    [currentUser]
  );

  const handleCheckoutConfirmed = useCallback((subscription: SubscriptionRow) => {
    subscriptionRef.current = subscription;
    setSubscription(subscription);
    setCurrentUser((prev) => (prev ? applyEntitlementToUser(prev, subscription) : prev));

    const user = currentUserRef.current;
    if (!user) return;

    setAnalyticsIdentity({
      userId: user.id,
      userPlan: 'pro',
      signedUpAt: user.createdAt,
    });

    const transactionId = subscription.polar_subscription_id;
    if (!transactionId) return;
    const cycle: BillingCycle = subscription.billing_cycle === 'yearly' ? 'yearly' : 'monthly';
    const priceDetails = getPolarPriceDetails(cycle);

    void trackPurchaseOnce({
      transaction_id: transactionId,
      billing_cycle: cycle,
      value: priceDetails.value,
      currency: 'USD',
    });
  }, []);

  const handleCheckoutClose = useCallback(() => {
    setCheckoutConfirmOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('checkout');
    url.searchParams.delete('checkout_id');
    url.searchParams.delete('upgrade');
    url.searchParams.delete('cycle');
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

  const handleChangeTab = useCallback(
    (tab: LessonTabId) => {
      if (!route.topicId) return;
      playPageFlip();
      window.location.hash = tab === 'test' ? `topic/${route.topicId}/test` : `topic/${route.topicId}`;
      setRoute((prev) => ({ ...prev, tab }));
    },
    [route.topicId]
  );

  const handleToggleSidebar = useCallback(() => {
    setSidebarCollapsed((c) => !c);
  }, []);

  const handleCloseMobileDrawer = useCallback(() => {
    setMobileDrawerOpen(false);
  }, []);

  const handleSelectTopicStudy = useCallback(
    (id: string) => {
      navigateTopic(id, 'study');
    },
    [navigateTopic]
  );

  const activeTopic = route.topicId ? TOPIC_MAP[route.topicId] : null;
  const activePillar = activeTopic
    ? PILLAR_MAP[activeTopic.pillarId]
    : route.capstonePillarId
      ? PILLAR_MAP[route.capstonePillarId]
      : null;
  const activeLesson =
    route.view === 'lesson' && loadedLesson && loadedLesson.topicId === route.topicId
      ? loadedLesson
      : undefined;
  const activeCapstone =
    route.view === 'capstone' && loadedCapstone && loadedCapstone.pillarId === route.capstonePillarId
      ? loadedCapstone
      : undefined;

  // Silently sync pre-existing Quick Check / Quiz answers for lazy-loaded lessons without popup spam
  useEffect(() => {
    if (!activeLesson || !currentUser) return;
    const current = envelopeRef.current;
    const tid = activeLesson.topicId;
    const prevGamification = normalizeGamificationState(current.data.gamification);
    const awarded = { ...prevGamification.awardedKeys };
    let addedXp = 0;

    for (const ch of activeLesson.chapters) {
      if (
        ch.quickCheck &&
        current.data.quickChecks[tid]?.[ch.quickCheck.id] === ch.quickCheck.correctOptionId
      ) {
        const key = `qc:${tid}:${ch.quickCheck.id}`;
        if (awarded[key] === undefined) {
          awarded[key] = XP_VALUES.quickCheck;
          addedXp += XP_VALUES.quickCheck;
        }
      }
    }

    const qProgress = current.data.quizzes[tid];
    if (qProgress) {
      for (const q of activeLesson.masteryCheck.questions) {
        if (qProgress.checkedQuestions?.[q.id] && qProgress.selectedAnswers?.[q.id] === q.correctOptionId) {
          const key = `mq-q:${tid}:${q.id}`;
          if (awarded[key] === undefined) {
            awarded[key] = XP_VALUES.masteryQuestion;
            addedXp += XP_VALUES.masteryQuestion;
          }
        }
      }
    }

    const allQcsDone = activeLesson.chapters.every(
      (c) => !c.quickCheck || current.data.quickChecks[tid]?.[c.quickCheck.id] === c.quickCheck.correctOptionId
    );
    const allPlaybookDone = activeLesson.actionChecklist.items.every((item) =>
      Boolean(current.data.playbookChecks[tid]?.[item.id])
    );
    if (allQcsDone && allPlaybookDone && awarded[`study:${tid}`] === undefined) {
      awarded[`study:${tid}`] = XP_VALUES.lessonStudyComplete;
      addedXp += XP_VALUES.lessonStudyComplete;
    }

    if (addedXp === 0) return;

    const syncedData = hydrateGamificationFromExistingProgress({
      ...current.data,
      gamification: {
        ...prevGamification,
        xp: prevGamification.xp + addedXp,
        awardedKeys: awarded,
        hydratedFromLegacy: true,
      },
    });
    const evalList = evaluateAchievements(syncedData);
    const nextAch = { ...syncedData.gamification!.achievements };
    const nowIso = new Date().toISOString();
    for (const item of evalList) {
      if (item.unlocked && !nextAch[item.definition.id]) {
        nextAch[item.definition.id] = { unlockedAt: nowIso };
      }
    }
    const finalEnv: ProgressEnvelope = {
      ownerKey: current.ownerKey,
      data: {
        ...syncedData,
        gamification: {
          ...syncedData.gamification!,
          achievements: nextAch,
        },
      },
    };
    envelopeRef.current = finalEnv;
    setEnvelope(finalEnv);
  }, [activeLesson, envelope.ownerKey, currentUser]);

  const handleInspectPracticalExample = useCallback(
    (exampleTitle: string) => {
      if (!route.topicId) return;
      const tid = route.topicId;
      const slug = slugifyExampleKey(exampleTitle);
      commitProgressWithXp((prev) => {
        const prevTopicExamples = prev.openedExamples?.[tid] ?? {};
        const nextState: CourseProgressState = {
          ...prev,
          openedExamples: {
            ...(prev.openedExamples ?? {}),
            [tid]: { ...prevTopicExamples, [slug]: true },
          },
        };
        return {
          nextState,
          xpRequests: [
            {
              key: `pe:${tid}:${slug}`,
              amount: XP_VALUES.practicalExample,
              label: `Practical Example (${tid})`,
            },
          ],
          playSparkIfNoMajor: true,
        };
      });
      trackValueEvent('practical_example_opened', {
        content_id: tid,
        pillar_id: TOPIC_MAP[tid]?.pillarId,
        example_key: slug.slice(0, 100),
      });
    },
    [route.topicId, commitProgressWithXp]
  );

  const handleTogglePlaybook = useCallback(
    (itemId: string) => {
      if (!route.topicId) return;
      const tid = route.topicId;
      let studyCompleted = false;
      commitProgressWithXp((prev) => {
        const current = prev.playbookChecks[tid] ?? {};
        const nextVal = !current[itemId];
        const nextPlaybookTopic = { ...current, [itemId]: nextVal };
        const nextState: CourseProgressState = {
          ...prev,
          playbookChecks: {
            ...prev.playbookChecks,
            [tid]: nextPlaybookTopic,
          },
        };
        const xpRequests: XpAwardRequest[] = [];
        if (nextVal) {
          xpRequests.push({
            key: `pb:${tid}:${itemId}`,
            amount: XP_VALUES.playbookItem,
            label: `Playbook Action (${tid})`,
          });
          if (activeLesson && activeLesson.topicId === tid) {
            const allPlaybookDone = activeLesson.actionChecklist.items.every((item) =>
              Boolean(nextPlaybookTopic[item.id])
            );
            const allQcsDone = activeLesson.chapters.every(
              (c) =>
                !c.quickCheck ||
                nextState.quickChecks[tid]?.[c.quickCheck.id] === c.quickCheck.correctOptionId
            );
            if (allPlaybookDone && allQcsDone) {
              studyCompleted = true;
              xpRequests.push({
                key: `study:${tid}`,
                amount: XP_VALUES.lessonStudyComplete,
                label: `Lesson ${tid} Study Complete`,
              });
            }
          }
        }
        return { nextState, xpRequests };
      });
      if (studyCompleted) trackStudyCompleteOnce(tid);
    },
    [route.topicId, activeLesson, commitProgressWithXp, trackStudyCompleteOnce]
  );

  const handleSelectQuickCheck = useCallback(
    (checkId: string, optionId: string) => {
      if (!route.topicId) return;
      const tid = route.topicId;
      const targetChapter =
        activeLesson && activeLesson.topicId === tid
          ? activeLesson.chapters.find((c) => c.quickCheck?.id === checkId)
          : undefined;
      const isCorrect = Boolean(
        targetChapter?.quickCheck && targetChapter.quickCheck.correctOptionId === optionId
      );
      let studyCompleted = false;
      commitProgressWithXp((prev) => {
        const current = prev.quickChecks[tid] ?? {};
        const nextQuickTopic = { ...current, [checkId]: optionId };
        const nextState: CourseProgressState = {
          ...prev,
          quickChecks: {
            ...prev.quickChecks,
            [tid]: nextQuickTopic,
          },
        };
        const xpRequests: XpAwardRequest[] = [];
        if (activeLesson && activeLesson.topicId === tid) {
          if (targetChapter?.quickCheck && isCorrect) {
            xpRequests.push({
              key: `qc:${tid}:${checkId}`,
              amount: XP_VALUES.quickCheck,
              label: `Lesson ${tid} Ch. ${targetChapter.number} Quick Check`,
            });
            const allQcsDone = activeLesson.chapters.every(
              (c) => !c.quickCheck || nextQuickTopic[c.quickCheck.id] === c.quickCheck.correctOptionId
            );
            const allPlaybookDone = activeLesson.actionChecklist.items.every((item) =>
              Boolean(nextState.playbookChecks[tid]?.[item.id])
            );
            if (allQcsDone && allPlaybookDone) {
              studyCompleted = true;
              xpRequests.push({
                key: `study:${tid}`,
                amount: XP_VALUES.lessonStudyComplete,
                label: `Lesson ${tid} Study Complete`,
              });
            }
          }
        }
        return { nextState, xpRequests };
      });
      trackValueEvent('quick_check_answered', {
        content_id: tid,
        pillar_id: TOPIC_MAP[tid]?.pillarId,
        chapter_id: checkId,
        correct: isCorrect,
      });
      if (studyCompleted) trackStudyCompleteOnce(tid);
    },
    [route.topicId, activeLesson, commitProgressWithXp, trackStudyCompleteOnce]
  );

  const handleResetQuickCheck = useCallback(
    (checkId: string) => {
      if (!route.topicId) return;
      const tid = route.topicId;
      setProgress((prev) => {
        const nextTopicChecks = { ...(prev.quickChecks[tid] ?? {}) };
        delete nextTopicChecks[checkId];
        const prevSeeds = prev.quickCheckSeeds?.[tid] ?? {};
        return {
          ...prev,
          quickChecks: {
            ...prev.quickChecks,
            [tid]: nextTopicChecks,
          },
          quickCheckSeeds: {
            ...(prev.quickCheckSeeds ?? {}),
            [tid]: {
              ...prevSeeds,
              [checkId]: (prevSeeds[checkId] ?? 0) + 1,
            },
          },
        };
      });
    },
    [route.topicId]
  );

  const updateQuizState = useCallback(
    (
      updater: (
        selected: Record<string, string>,
        checked: Record<string, boolean>
      ) => { selected: Record<string, string>; checked: Record<string, boolean> }
    ) => {
      if (!route.topicId || !activeLesson) return;
      const tid = route.topicId;
      const correctMap = Object.fromEntries(
        activeLesson.masteryCheck.questions.map((q) => [q.id, q.correctOptionId])
      );
      commitProgressWithXp((prev) => {
        const existing = prev.quizzes[tid];
        const next = updater(
          { ...(existing?.selectedAnswers ?? {}) },
          { ...(existing?.checkedQuestions ?? {}) }
        );
        const stats = computeQuizStats(
          next.selected,
          next.checked,
          correctMap,
          activeLesson.masteryCheck.passingPercentage
        );
        const nextState: CourseProgressState = {
          ...prev,
          quizzes: {
            ...prev.quizzes,
            [tid]: {
              ...stats,
              bestScore: Math.max(existing?.bestScore ?? 0, stats.bestScore),
              passed: Boolean(existing?.passed || stats.passed),
              attemptSeed: existing?.attemptSeed ?? 0,
              lastUpdated: new Date().toISOString(),
            },
          },
        };
        const xpRequests: XpAwardRequest[] = [];
        for (const [qId, correctOpt] of Object.entries(correctMap)) {
          if (next.checked[qId] && next.selected[qId] === correctOpt) {
            xpRequests.push({
              key: `mq-q:${tid}:${qId}`,
              amount: XP_VALUES.masteryQuestion,
              label: `Lesson ${tid} Quiz Question`,
            });
          }
        }
        if (stats.passed) {
          xpRequests.push({
            key: `lesson:${tid}`,
            amount: XP_VALUES.lessonMastered,
            label: `Lesson ${tid} Mastered`,
          });
          if (stats.totalQuestions > 0 && stats.bestScore >= stats.totalQuestions) {
            xpRequests.push({
              key: `lesson-100:${tid}`,
              amount: XP_VALUES.lessonPerfect,
              label: `Lesson ${tid} Perfect Score`,
            });
          }
        }
        return { nextState, xpRequests };
      });
    },
    [route.topicId, activeLesson, commitProgressWithXp]
  );

  const updateCapstoneState = useCallback(
    (
      updater: (
        selected: Record<string, string>,
        checked: Record<string, boolean>
      ) => { selected: Record<string, string>; checked: Record<string, boolean> }
    ) => {
      if (!route.capstonePillarId || !activeCapstone) return;
      const pid = route.capstonePillarId;
      const correctMap = Object.fromEntries(
        activeCapstone.questions.map((q) => [q.id, q.correctOptionId])
      );
      commitProgressWithXp((prev) => {
        const existing = prev.capstones[pid];
        const next = updater(
          { ...(existing?.selectedAnswers ?? {}) },
          { ...(existing?.checkedQuestions ?? {}) }
        );
        const stats = computeQuizStats(
          next.selected,
          next.checked,
          correctMap,
          activeCapstone.passingPercentage
        );
        const nextState: CourseProgressState = {
          ...prev,
          capstones: {
            ...prev.capstones,
            [pid]: {
              ...stats,
              bestScore: Math.max(existing?.bestScore ?? 0, stats.bestScore),
              passed: Boolean(existing?.passed || stats.passed),
              attemptSeed: existing?.attemptSeed ?? 0,
              lastUpdated: new Date().toISOString(),
            },
          },
        };
        const xpRequests: XpAwardRequest[] = [];
        for (const [qId, correctOpt] of Object.entries(correctMap)) {
          if (next.checked[qId] && next.selected[qId] === correctOpt) {
            xpRequests.push({
              key: `cap-q:${pid}:${qId}`,
              amount: XP_VALUES.capstoneQuestion,
              label: `Capstone Question Solved`,
            });
          }
        }
        if (stats.passed) {
          xpRequests.push({
            key: `capstone:${pid}`,
            amount: XP_VALUES.capstonePassed,
            label: `Pillar Capstone Passed`,
          });
          if (stats.totalQuestions > 0 && stats.bestScore >= stats.totalQuestions) {
            xpRequests.push({
              key: `capstone-100:${pid}`,
              amount: XP_VALUES.capstonePerfect,
              label: `Capstone Perfect Score`,
            });
          }
        }
        return { nextState, xpRequests };
      });
    },
    [route.capstonePillarId, activeCapstone, commitProgressWithXp]
  );

  const updateArenaState = useCallback(
    (
      updater: (
        selected: Record<string, string>,
        checked: Record<string, boolean>
      ) => { selected: Record<string, string>; checked: Record<string, boolean> },
      questionIds?: string[]
    ) => {
      const correctMap = ARENA_CORRECT_MAP;
      const sessionCorrectMap = questionIds?.length
        ? Object.fromEntries(
            questionIds
              .filter((id) => Object.prototype.hasOwnProperty.call(ARENA_CORRECT_MAP, id))
              .map((id) => [id, ARENA_CORRECT_MAP[id]])
          )
        : correctMap;
      commitProgressWithXp((prev) => {
        const existing = prev.arena;
        const next = updater(
          { ...(existing?.selectedAnswers ?? {}) },
          { ...(existing?.checkedQuestions ?? {}) }
        );
        const stats = computeQuizStats(next.selected, next.checked, sessionCorrectMap, 80);
        const nextState: CourseProgressState = {
          ...prev,
          arena: {
            ...stats,
            bestScore: Math.min(
              Math.max(existing?.bestScore ?? 0, stats.bestScore),
              stats.totalQuestions
            ),
            passed: Boolean(
              (existing?.totalQuestions === stats.totalQuestions && existing.passed) || stats.passed
            ),
            attemptSeed: existing?.attemptSeed ?? 0,
            lastUpdated: new Date().toISOString(),
          },
        };
        const xpRequests: XpAwardRequest[] = [];
        const existingAwarded = normalizeGamificationState(prev.gamification).awardedKeys;
        const solvedKeys = new Set<string>(
          Object.keys(existingAwarded)
            .filter((k) => k.startsWith('arena-q:'))
            .map((k) => k.slice('arena-q:'.length))
        );
        for (const [qId, correctOpt] of Object.entries(correctMap)) {
          if (next.checked[qId] && next.selected[qId] === correctOpt) {
            solvedKeys.add(qId);
            xpRequests.push({
              key: `arena-q:${qId}`,
              amount: XP_VALUES.arenaDrill,
              label: `Quiz Arena Drill Solved`,
            });
          }
        }
        for (let milestone = 5; milestone <= solvedKeys.size; milestone += 5) {
          xpRequests.push({
            key: `arena-5:${milestone}`,
            amount: XP_VALUES.arenaPack5,
            label: `${milestone}-Drill Arena Milestone`,
          });
        }
        return { nextState, xpRequests };
      });
    },
    [commitProgressWithXp]
  );

  const handleSelectQuizOption = useCallback(
    (questionId: string, optionId: string) => {
      updateQuizState((selected, checked) => ({
        selected: { ...selected, [questionId]: optionId },
        checked,
      }));
    },
    [updateQuizState]
  );

  const handleCheckQuizQuestion = useCallback(
    (questionId: string) => {
      updateQuizState((selected, checked) => ({
        selected,
        checked: { ...checked, [questionId]: true },
      }));
    },
    [updateQuizState]
  );

  const handleSelectAndCheckQuiz = useCallback(
    (questionId: string, optionId: string) => {
      updateQuizState((selected, checked) => ({
        selected: { ...selected, [questionId]: optionId },
        checked: { ...checked, [questionId]: true },
      }));
    },
    [updateQuizState]
  );

  const handleSelectAndCheckCapstone = useCallback(
    (questionId: string, optionId: string) => {
      updateCapstoneState((selected, checked) => ({
        selected: { ...selected, [questionId]: optionId },
        checked: { ...checked, [questionId]: true },
      }));
    },
    [updateCapstoneState]
  );

  const handleCheckAllQuiz = useCallback(() => {
    updateQuizState((selected, checked) => {
      const nextChecked = { ...checked };
      for (const qId of Object.keys(selected)) {
        nextChecked[qId] = true;
      }
      return { selected, checked: nextChecked };
    });
  }, [updateQuizState]);

  const handleResetQuiz = useCallback(() => {
    if (!route.topicId || !activeLesson) return;
    const tid = route.topicId;
    setProgress((prev) => {
      const existing = prev.quizzes[tid];
      return {
        ...prev,
        quizzes: {
          ...prev.quizzes,
          [tid]: {
            selectedAnswers: {},
            checkedQuestions: {},
            bestScore: existing?.bestScore ?? 0,
            totalQuestions: activeLesson.masteryCheck.questions.length,
            passed: Boolean(existing?.passed),
            attemptSeed: (existing?.attemptSeed ?? 0) + 1,
            lastUpdated: new Date().toISOString(),
          },
        },
      };
    });
  }, [route.topicId, activeLesson]);

  const handleResetCapstone = useCallback(() => {
    if (!route.capstonePillarId || !activeCapstone) return;
    const pid = route.capstonePillarId;
    setProgress((prev) => {
      const existing = prev.capstones[pid];
      return {
        ...prev,
        capstones: {
          ...prev.capstones,
          [pid]: {
            selectedAnswers: {},
            checkedQuestions: {},
            bestScore: existing?.bestScore ?? 0,
            totalQuestions: activeCapstone.questions.length,
            passed: Boolean(existing?.passed),
            attemptSeed: (existing?.attemptSeed ?? 0) + 1,
            lastUpdated: new Date().toISOString(),
          },
        },
      };
    });
  }, [route.capstonePillarId, activeCapstone]);

  const handleResetArena = useCallback((questionIds?: string[]) => {
    const correctMap = ARENA_CORRECT_MAP;
    setProgress((prev) => {
      const existing = prev.arena;
      const targetIds = questionIds ? new Set(questionIds) : null;
      const resetCorrectMap = targetIds?.size
        ? Object.fromEntries(
            [...targetIds]
              .filter((id) => Object.prototype.hasOwnProperty.call(correctMap, id))
              .map((id) => [id, correctMap[id]])
          )
        : correctMap;
      const isFullReset = !targetIds || targetIds.size >= ARENA_DRILL_COUNT;

      const nextSelected: Record<string, string> = {};
      const nextChecked: Record<string, boolean> = {};

      if (!isFullReset && existing) {
        for (const [qId, optId] of Object.entries(existing.selectedAnswers ?? {})) {
          if (!targetIds.has(qId)) nextSelected[qId] = optId;
        }
        for (const [qId, flag] of Object.entries(existing.checkedQuestions ?? {})) {
          if (!targetIds.has(qId) && flag) nextChecked[qId] = true;
        }
      }

      const stats = computeQuizStats(nextSelected, nextChecked, resetCorrectMap, 80);
      return {
        ...prev,
        arena: {
          ...stats,
          bestScore: Math.min(
            Math.max(existing?.bestScore ?? 0, stats.bestScore),
            stats.totalQuestions
          ),
          passed: Boolean(
            (existing?.totalQuestions === stats.totalQuestions && existing.passed) || stats.passed
          ),
          attemptSeed: (existing?.attemptSeed ?? 0) + 1,
          lastUpdated: new Date().toISOString(),
        },
      };
    });
  }, []);

  /* ─── AI Knowledge Hub Progress & Unified XP Handlers ─── */

  const handleMarkAiVisualStudied = useCallback(
    (courseNumber: number) => {
      let firstVisualStudy = false;
      commitProgressWithXp((prev) => {
        const already = Boolean(prev.aiVisualsStudied?.[courseNumber]);
        if (!already) firstVisualStudy = true;
        const nextState: CourseProgressState = already
          ? prev
          : {
              ...prev,
              aiVisualsStudied: {
                ...(prev.aiVisualsStudied ?? {}),
                [courseNumber]: true,
              },
            };
        const meta = AI_COURSE_MAP[courseNumber];
        return {
          nextState,
          xpRequests: [
            {
              key: `ai-vis:${courseNumber}`,
              amount: XP_VALUES.aiVisualStudied,
              label: `Studied AI Visual: ${meta?.shortTitle ?? `Course ${courseNumber}`}`,
            },
          ],
          playSparkIfNoMajor: true,
        };
      });
      if (firstVisualStudy) {
        trackValueEvent('ai_visual_studied', {
          content_id: String(courseNumber),
          track_id: getTrackForCourse(courseNumber)?.id,
        });
      }
    },
    [commitProgressWithXp]
  );

  const updateAiCourseQuizState = useCallback(
    (
      courseNumber: number,
      updater: (
        selected: Record<string, string>,
        checked: Record<string, boolean>
      ) => { selected: Record<string, string>; checked: Record<string, boolean> }
    ) => {
      const applyWithCourse = (courseObj: NonNullable<ReturnType<typeof getCachedAiCourseContent>>) => {
        const correctMap = Object.fromEntries(
          courseObj.quiz.questions.map((q) => [q.id, q.correctOptionId])
        );
        commitProgressWithXp((prev) => {
          const existing = prev.aiCourses?.[courseNumber];
          const next = updater(
            { ...(existing?.selectedAnswers ?? {}) },
            { ...(existing?.checkedQuestions ?? {}) }
          );
          const stats = computeQuizStats(
            next.selected,
            next.checked,
            correctMap,
            courseObj.quiz.passingPercentage
          );
          const nextAiCourses = {
            ...(prev.aiCourses ?? {}),
            [courseNumber]: {
              ...stats,
              bestScore: Math.max(existing?.bestScore ?? 0, stats.bestScore),
              passed: Boolean(existing?.passed || stats.passed),
              attemptSeed: existing?.attemptSeed ?? 0,
              lastUpdated: new Date().toISOString(),
            },
          };
          const nextState: CourseProgressState = {
            ...prev,
            aiCourses: nextAiCourses,
          };

          const xpRequests: XpAwardRequest[] = [];
          if (stats.passed) {
            xpRequests.push({
              key: `ai-pass:${courseNumber}`,
              amount: XP_VALUES.aiCoursePassed,
              label: `Passed AI Course ${String(courseNumber).padStart(2, '0')}`,
            });
            if (stats.totalQuestions > 0 && stats.bestScore >= stats.totalQuestions) {
              xpRequests.push({
                key: `ai-100:${courseNumber}`,
                amount: XP_VALUES.aiCoursePerfect,
                label: `Perfect 5/5 on AI Course ${String(courseNumber).padStart(2, '0')}`,
              });
            }
            const track = getTrackForCourse(courseNumber);
            if (track && track.courseNumbers.every((n) => Boolean(nextAiCourses[n]?.passed))) {
              xpRequests.push({
                key: `ai-track:${track.id}`,
                amount: XP_VALUES.aiTrackComplete,
                label: `Completed AI Track ${track.number}: ${track.title}`,
              });
            }
            const all30Passed = AI_TRACKS.every((t) =>
              t.courseNumbers.every((n) => Boolean(nextAiCourses[n]?.passed))
            );
            if (all30Passed) {
              xpRequests.push({
                key: 'ai-hub:all-30',
                amount: XP_VALUES.aiHubComplete,
                label: 'Mastered All 30 AI Knowledge Hub Courses',
              });
            }
          }

          return { nextState, xpRequests, playSparkIfNoMajor: stats.passed };
        });
      };

      const cached = getCachedAiCourseContent(courseNumber);
      if (cached) {
        applyWithCourse(cached);
      } else {
        void loadAiCourseContent(courseNumber).then((loaded) => {
          if (loaded) applyWithCourse(loaded);
        });
      }
    },
    [commitProgressWithXp]
  );

  const handleResetAiQuiz = useCallback((courseNumber: number) => {
    setProgress((prev) => {
      const existing = prev.aiCourses?.[courseNumber];
      return {
        ...prev,
        aiCourses: {
          ...(prev.aiCourses ?? {}),
          [courseNumber]: {
            selectedAnswers: {},
            checkedQuestions: {},
            bestScore: existing?.bestScore ?? 0,
            totalQuestions: existing?.totalQuestions ?? 5,
            passed: Boolean(existing?.passed),
            attemptSeed: (existing?.attemptSeed ?? 0) + 1,
            lastUpdated: new Date().toISOString(),
          },
        },
      };
    });
  }, [setProgress]);

  const finishPasswordRecovery = useCallback(() => {
    clearPasswordRecoveryPending();
    try {
      window.sessionStorage.removeItem('pm_password_recovery');
    } catch {
      // Ignore storage errors.
    }
    window.history.replaceState(null, '', '/');
    if (!currentUser) {
      try {
        window.sessionStorage.setItem('pm_password_updated', '1');
      } catch {
        // Ignore storage errors.
      }
      window.location.replace(`${window.location.origin}/`);
      return;
    }
    setRoute(createBaseRoute({ view: 'overview' }));
    pushToasts(
      [{ id: `password-updated-${Date.now()}`, kind: 'password-updated' }],
      false
    );
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentUser, pushToasts]);

  const leavePasswordRecovery = useCallback((openForgotPassword: boolean = false) => {
    clearPasswordRecoveryPending();
    try {
      window.sessionStorage.removeItem('pm_password_recovery');
      if (openForgotPassword) {
        window.sessionStorage.setItem('pm_open_forgot_password', '1');
      }
    } catch {
      // Ignore storage errors.
    }
    void signOutSession().finally(() => {
      window.history.replaceState(null, '', '/');
      window.location.assign(`${window.location.origin}/#auth/signin`);
    });
  }, []);

  if (passwordRecovery) {
    const recoveryError =
      getPasswordRecoveryError() ??
      (currentUser
        ? null
        : 'This password reset link is invalid or has expired. Request a new reset link to continue.');
    return (
      <ResetPasswordView
        initialError={recoveryError}
        onComplete={finishPasswordRecovery}
        onRequestNewResetLink={() => leavePasswordRecovery(true)}
        onBackToSignIn={() => leavePasswordRecovery(false)}
      />
    );
  }

  /* Full-Screen Landing Page (#home) — unregistered visitors only */
  if (route.view === 'home' && (!currentUser || isPricingLandingUrl())) {
    return (
      <>
        <RouteErrorBoundary>
          <Suspense fallback={<div className="route-loading-card">Opening Product Mastery Notebook…</div>}>
            <LandingPage
              theme={theme}
              soundEnabled={soundEnabled}
              currentUser={currentUser}
              onToggleTheme={toggleTheme}
              onToggleSound={toggleSound}
              onStartLesson={(id) => navigateTopic(id, 'study')}
              onOpenOverview={navigateOverview}
              onOpenAiHub={navigateAiHub}
              onOpenAiCourse={navigateAiCourse}
              onOpenArena={navigateArena}
              onOpenAuth={(mode, plan, cycle) => navigateAuth(mode, plan, null, null, cycle ?? 'yearly')}
              onOpenAccount={navigateAccount}
              onStartCheckout={
                isBillingEnabled() ? handleStartCheckout : undefined
              }
              isPro={currentUser?.plan === 'bundle'}
              entitlementReady={entitlementReady}
            />
          </Suspense>
        </RouteErrorBoundary>
        <SyncErrorBanner
          message={cloudSyncError}
          onRetry={() => setCloudRetryNonce((n) => n + 1)}
        />
      </>
    );
  }

  /* Minimalistic Authentication Flow (#auth/signin & #auth/signup) */
  if (route.view === 'auth') {
    return (
      <>
        <RouteErrorBoundary>
          <Suspense fallback={<div className="route-loading-card">Opening Sign In…</div>}>
            <AuthView
          mode={route.authMode}
          theme={theme}
          gateReason={route.gateReason}
          onToggleTheme={toggleTheme}
          onChangeMode={(nextMode) =>
            navigateAuth(
              nextMode,
              route.selectedPlan ?? undefined,
              route.returnHash,
              route.gateReason,
              route.selectedCycle
            )
          }
          onAuthSuccess={handleAuthSuccess}
          onBack={() => {
            if (route.returnHash && route.returnHash !== 'account') {
              const target = route.returnHash;
              // Do not bounce back into a gated topic or capstone when still unauthenticated
              const topicMatch = target.match(/^topic\/([^/]+)/);
              if (!currentUser && topicMatch && !isTopicFreeForGuest(topicMatch[1])) {
                navigateTopic('1.1', 'study');
                return;
              }
              if (!currentUser && target.startsWith('capstone/')) {
                navigateOverview();
                return;
              }
              window.location.hash = target;
              setRoute(parseHashRoute());
            } else {
              navigateHome();
            }
          }}
            />
          </Suspense>
        </RouteErrorBoundary>
        <SyncErrorBanner
          message={cloudSyncError}
          onRetry={() => setCloudRetryNonce((n) => n + 1)}
        />
      </>
    );
  }

  const activeQuizProgress = route.topicId ? progress.quizzes[route.topicId] : undefined;
  const currentWorkspaceHash = getCurrentWorkspaceHash(route);
  const isFoundingBeta = isFoundingBetaPass(subscription);
  const mobileNavPath: 'course' | 'ai' | 'arena' | null =
    route.view === 'overview'
      ? 'course'
      : route.view === 'ai-hub'
        ? 'ai'
        : route.view === 'arena'
          ? 'arena'
          : null;
  const aiCourseProgress =
    route.view === 'ai-course' && route.aiCourseNumber
      ? progress.aiCourses?.[route.aiCourseNumber]
      : undefined;
  const mobileTopbarTitle = (() => {
    if (route.view === 'overview') {
      return { kicker: 'Course Home', title: 'Product Mastery' };
    }
    if (route.view === 'ai-hub') {
      return { kicker: 'Path 2', title: `AI Hub · ${AI_TOTAL_COURSES} Courses` };
    }
    if (route.view === 'ai-course' && route.aiCourseNumber) {
      const meta = AI_COURSE_MAP[route.aiCourseNumber];
      const progressLabel = aiCourseProgress?.passed
        ? 'Passed'
        : `${aiCourseProgress?.bestScore ?? 0}/${aiCourseProgress?.totalQuestions ?? 5}`;
      return {
        kicker: `AI Course ${String(route.aiCourseNumber).padStart(2, '0')} · ${progressLabel}`,
        title: meta?.shortTitle ?? 'AI Course',
      };
    }
    if (route.view === 'arena') {
      return {
        kicker: arenaDrillActive ? 'Focus Mode' : 'Practice Hub',
        title: 'Quiz Arena',
      };
    }
    if (route.view === 'lesson' && activeTopic) {
      return {
        kicker: `Lesson ${activeTopic.id}`,
        title: MOBILE_LESSON_LABELS[activeTopic.id] ?? activeTopic.title,
      };
    }
    if (route.view === 'capstone' && activePillar) {
      return {
        kicker: `Pillar ${activePillar.number} Capstone`,
        title: 'Synthesis',
      };
    }
    if (route.view === 'account') {
      return { kicker: 'Workspace', title: 'Account' };
    }
    return { kicker: 'Workspace', title: 'Product Mastery' };
  })();
  const handleMobileFocusBack = () => {
    playPageFlip();
    if (route.view === 'lesson' || route.view === 'capstone') {
      navigateOverview();
      return;
    }
    if (route.view === 'ai-course') {
      navigateAiHub();
      return;
    }
    if (route.view === 'arena' && arenaDrillActive) {
      setArenaExitSignal((value) => value + 1);
    }
  };
  const onboardingDismissed = currentUser
    ? onboardingDismissedUserId === currentUser.id ||
      hasDismissedOnboarding(currentUser.id)
    : false;

  return (
    <>
    <div className="app-shell" data-sidebar-collapsed={sidebarCollapsed ? 'true' : 'false'}>
      <a href="#main-heading" className="skip-link">
        Skip to content
      </a>

      <SidebarTree
        activeView={route.view}
        activeTopicId={route.topicId}
        activeCapstonePillarId={route.capstonePillarId}
        activeAiCourseNumber={route.aiCourseNumber}
        progress={progress}
        currentUser={currentUser}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileDrawerOpen}
        theme={theme}
        soundEnabled={soundEnabled}
        onToggleCollapse={handleToggleSidebar}
        onToggleTheme={toggleTheme}
        onToggleSound={toggleSound}
        onCloseMobile={handleCloseMobileDrawer}
        onOpenAccount={navigateAccount}
        onSelectHome={navigateHome}
        onSelectOverview={navigateOverview}
        onSelectAiHub={navigateAiHub}
        onSelectAiCourse={navigateAiCourse}
        onSelectArena={navigateArena}
        onSelectTopic={handleSelectTopicStudy}
        onSelectCapstone={navigateCapstone}
      />

      <div
        className="workspace-column"
        data-pillar={activePillar?.id ?? (route.view === 'ai-hub' || route.view === 'ai-course' ? 'pillar-5' : 'pillar-1')}
      >
        <header
          className="workspace-topbar"
          data-mobile-focus={isMobileFocusedView ? 'true' : undefined}
        >
          <div className="topbar-left">
            {sidebarCollapsed && (
              <button
                type="button"
                className="icon-action-btn desktop-collapse-btn"
                aria-label="Expand sidebar"
                onClick={() => setSidebarCollapsed(false)}
              >
                <PanelLeftOpen size={17} aria-hidden="true" />
              </button>
            )}

            {isMobileFocusedView && (
              <button
                type="button"
                className="icon-action-btn mobile-focus-back-btn"
                aria-label={
                  route.view === 'ai-course'
                    ? 'Back to AI Knowledge Hub'
                    : route.view === 'arena'
                      ? 'Exit active Arena drill'
                      : 'Back to Course Home'
                }
                onClick={handleMobileFocusBack}
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              className="icon-action-btn mobile-menu-btn"
              aria-label="Open workspace menu"
              aria-expanded={mobileDrawerOpen}
              onClick={() => setMobileDrawerOpen(true)}
            >
              <Menu size={18} aria-hidden="true" />
            </button>

            <nav className="breadcrumb-nav" aria-label="Breadcrumb">
              <button
                type="button"
                className="breadcrumb-btn"
                onClick={navigateHome}
                title={currentUser ? 'Product Course' : 'Product Mastery Landing Page'}
              >
                <Home size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} aria-hidden="true" />
                Home
              </button>
              <span className="breadcrumb-sep" aria-hidden="true">/</span>
              {route.view === 'account' && <span className="breadcrumb-current">Account</span>}
              {route.view === 'arena' && <span className="breadcrumb-current">Product Quiz Arena</span>}
              {route.view === 'ai-hub' && <span className="breadcrumb-current">AI Knowledge Hub</span>}
              {route.view === 'ai-course' && route.aiCourseNumber && (
                <>
                  <button type="button" className="breadcrumb-btn" onClick={navigateAiHub}>
                    AI Knowledge Hub
                  </button>
                  <span className="breadcrumb-sep" aria-hidden="true">/</span>
                  <span className="breadcrumb-current">
                    Course {String(route.aiCourseNumber).padStart(2, '0')}
                    {AI_COURSE_MAP[route.aiCourseNumber] ? ` · ${AI_COURSE_MAP[route.aiCourseNumber].shortTitle}` : ''}
                  </span>
                </>
              )}
              {(route.view === 'overview' || route.view === 'lesson' || route.view === 'capstone') && (
                <>
                  <button type="button" className="breadcrumb-btn" onClick={navigateOverview}>
                    Product Course
                  </button>
                  {activePillar && activeTopic && (
                    <>
                      <span className="breadcrumb-sep" aria-hidden="true">/</span>
                      <span className="breadcrumb-pillar-tag tabular-nums">P{activePillar.number}</span>
                      <span className="breadcrumb-sep" aria-hidden="true">/</span>
                      <span className="breadcrumb-current">
                        {activeTopic.id} · {activeTopic.title}
                      </span>
                    </>
                  )}
                  {route.view === 'capstone' && activePillar && (
                    <>
                      <span className="breadcrumb-sep" aria-hidden="true">/</span>
                      <span className="breadcrumb-pillar-tag tabular-nums">P{activePillar.number}</span>
                      <span className="breadcrumb-sep" aria-hidden="true">/</span>
                      <span className="breadcrumb-current">Pillar {activePillar.number} Capstone</span>
                    </>
                  )}
                </>
              )}
            </nav>
            <div className="mobile-topbar-title" title={mobileTopbarTitle.title}>
              <span className="mobile-topbar-kicker">{mobileTopbarTitle.kicker}</span>
              <span className="mobile-topbar-name">{mobileTopbarTitle.title}</span>
            </div>
          </div>

          <div className="topbar-right">
            <TopbarGamificationHud
              progress={progress}
              recentXpBurst={recentXpBurst}
              isGuest={!currentUser}
              onOpenAccount={navigateAccount}
              onOpenAllAchievements={() => setAchievementsModalOpen(true)}
              onOpenSignIn={() => navigateAuth('signin', undefined, currentWorkspaceHash)}
            />

            <button
              type="button"
              className="theme-toggle-btn"
              data-active={soundEnabled ? 'true' : undefined}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Mute notebook sound effects' : 'Enable notebook sound effects'}
              title={soundEnabled ? 'Notebook sound effects: ON' : 'Notebook sound effects: OFF'}
              onClick={toggleSound}
            >
              {soundEnabled ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="theme-toggle-btn"
              aria-label={theme === 'dark' ? 'Switch to light notebook desk' : 'Switch to dark night desk'}
              title={theme === 'dark' ? 'Switch to light notebook desk' : 'Switch to dark night desk'}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            {currentUser ? (
              <button
                type="button"
                className="nav-user-chip"
                title="Open account settings"
                aria-label={`Account: ${getUserDisplayName(currentUser)}`}
                aria-current={route.view === 'account' ? 'page' : undefined}
                onClick={navigateAccount}
              >
                <UserAvatar
                  firstName={currentUser.firstName}
                  lastName={currentUser.lastName}
                  email={currentUser.email}
                  photoUrl={currentUser.photoUrl}
                  avatarColor={currentUser.avatarColor}
                  size="sm"
                />
                <span className="nav-user-name">{getUserDisplayName(currentUser)}</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="nav-signin-btn"
                  onClick={() => navigateAuth('signin', undefined, currentWorkspaceHash)}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="nav-try-free-btn"
                  onClick={() => navigateAuth('signup', undefined, currentWorkspaceHash)}
                >
                  Try Free
                </button>
              </>
            )}
          </div>

          {route.view === 'lesson' && (
            <ReadingProgressBar
              resetKey={`${route.topicId ?? ''}:${route.tab}:${loadedLesson?.topicId ?? ''}`}
            />
          )}
        </header>

        {/* Mobile Quick-Switch 3-Path Strip (visible <= 1023px) */}
        <nav className="mobile-path-strip" aria-label="Switch learning path">
          <button
            type="button"
            className="mobile-path-pill"
            data-path="course"
            data-active={
              route.view === 'overview' || route.view === 'lesson' || route.view === 'capstone'
                ? 'true'
                : undefined
            }
            onClick={navigateOverview}
          >
            <BookOpen size={13} aria-hidden="true" />
            <span>Course</span>
          </button>
          <button
            type="button"
            className="mobile-path-pill"
            data-path="ai"
            data-active={route.view === 'ai-hub' || route.view === 'ai-course' ? 'true' : undefined}
            onClick={navigateAiHub}
          >
            <Cpu size={13} aria-hidden="true" />
            <span>AI Hub</span>
          </button>
          <button
            type="button"
            className="mobile-path-pill"
            data-path="arena"
            data-active={route.view === 'arena' ? 'true' : undefined}
            onClick={navigateArena}
          >
            <Zap size={13} aria-hidden="true" />
            <span>Arena</span>
          </button>
        </nav>

        <main className="workspace-main">
          {route.view !== 'account' && (
            <FoundingBetaBanner
              userId={currentUser?.id ?? null}
              subscription={subscription}
            />
          )}
          <RouteErrorBoundary>
          <Suspense fallback={<div className="route-loading-card">Turning notebook pages…</div>}>
            <div
              key={`${route.view}:${route.topicId ?? ''}:${route.capstonePillarId ?? ''}:${route.aiCourseNumber ?? ''}`}
              className="view-enter"
            >
            {route.view === 'ai-hub' ? (
              <AIHubRoadmapView
                key={envelope.ownerKey}
                currentUser={currentUser}
                progress={progress}
                isFoundingBeta={isFoundingBeta}
                analyticsReady={entitlementReady}
                onSelectCourse={navigateAiCourse}
                onRequireSignupPro={(cycle, num) =>
                  navigateAuth(
                    'signup',
                    'bundle',
                    num ? `ai/course/${num}` : 'ai',
                    'ai-pro-gate',
                    cycle
                  )
                }
                onSignIn={(num) =>
                  navigateAuth('signin', undefined, num ? `ai/course/${num}` : 'ai')
                }
                onUpgradeToPro={isBillingEnabled() ? handleStartCheckout : undefined}
              />
            ) : route.view === 'ai-course' && route.aiCourseNumber ? (
              <AICourseView
                key={`${envelope.ownerKey}-ai-${route.aiCourseNumber}`}
                courseNumber={route.aiCourseNumber}
                currentUser={currentUser}
                progress={progress}
                analyticsReady={entitlementReady}
                onBackToRoadmap={navigateAiHub}
                onSelectCourse={navigateAiCourse}
                onMarkVisualStudied={handleMarkAiVisualStudied}
                onSelectAiQuizOption={(num, qId, optId) =>
                  updateAiCourseQuizState(num, (selected, checked) => ({
                    selected: { ...selected, [qId]: optId },
                    checked,
                  }))
                }
                onCheckAiQuizQuestion={(num, qId) =>
                  updateAiCourseQuizState(num, (selected, checked) => ({
                    selected,
                    checked: { ...checked, [qId]: true },
                  }))
                }
                onSelectAndCheckAiQuiz={(num, qId, optId) =>
                  updateAiCourseQuizState(num, (selected, checked) => ({
                    selected: { ...selected, [qId]: optId },
                    checked: { ...checked, [qId]: true },
                  }))
                }
                onCheckAllAiQuiz={(num) =>
                  updateAiCourseQuizState(num, (selected, checked) => {
                    const nextChecked = { ...checked };
                    for (const qId of Object.keys(selected)) nextChecked[qId] = true;
                    return { selected, checked: nextChecked };
                  })
                }
                onResetAiQuiz={handleResetAiQuiz}
                onRequireSignupPro={(cycle, num) =>
                  navigateAuth(
                    'signup',
                    'bundle',
                    num ? `ai/course/${num}` : 'ai',
                    'ai-pro-gate',
                    cycle
                  )
                }
                onSignIn={(num) =>
                  navigateAuth('signin', undefined, num ? `ai/course/${num}` : 'ai')
                }
                onUpgradeToPro={isBillingEnabled() ? handleStartCheckout : undefined}
              />
            ) : route.view === 'account' && currentUser ? (
              <AccountView
                key={envelope.ownerKey}
                user={currentUser}
                progress={progress}
                onUpdateUser={(updated) =>
                  setCurrentUser(applyEntitlementToUser(updated, subscriptionRef.current))
                }
                onLogout={handleLogout}
                onBackToCourse={navigateOverview}
                onOpenAllAchievements={() => setAchievementsModalOpen(true)}
                subscription={subscription}
                onStartCheckout={
                  isBillingEnabled() ? handleStartCheckout : undefined
                }
              />
            ) : route.view === 'lesson' && activeTopic ? (
              lessonLoading || !activeLesson ? (
                <div className="route-loading-card">Opening Lesson {activeTopic.id}…</div>
              ) : (
                <LessonView
                  key={envelope.ownerKey}
                  topic={activeTopic}
                  lesson={activeLesson}
                  activeTab={route.tab}
                  isGuest={!currentUser}
                  onChangeTab={handleChangeTab}
                  quizProgress={activeQuizProgress}
                  playbookChecks={progress.playbookChecks[activeTopic.id] ?? {}}
                  quickChecks={progress.quickChecks[activeTopic.id] ?? {}}
                  quickCheckSeeds={progress.quickCheckSeeds?.[activeTopic.id] ?? {}}
                  openedExamples={progress.openedExamples?.[activeTopic.id] ?? {}}
                  awardedKeys={progress.gamification?.awardedKeys ?? {}}
                  onInspectPracticalExample={handleInspectPracticalExample}
                  onTogglePlaybookItem={handleTogglePlaybook}
                  onSelectQuickCheck={handleSelectQuickCheck}
                  onResetQuickCheck={handleResetQuickCheck}
                  onSelectQuizOption={handleSelectQuizOption}
                  onCheckQuizQuestion={handleCheckQuizQuestion}
                  onSelectAndCheckQuiz={handleSelectAndCheckQuiz}
                  onCheckAllQuiz={handleCheckAllQuiz}
                  onResetQuiz={handleResetQuiz}
                  onSelectTopic={(id) => navigateTopic(id, 'study')}
                />
              )
            ) : route.view === 'capstone' && activePillar ? (
              capstoneLoading || !activeCapstone ? (
                <div className="route-loading-card">Opening Pillar {activePillar.number} Capstone…</div>
              ) : (
                <CapstoneView
                  key={envelope.ownerKey}
                  pillar={activePillar}
                  capstone={activeCapstone}
                  progress={progress.capstones[activePillar.id]}
                  isSignedIn={Boolean(currentUser)}
                  onSelectOption={(qId, optId) =>
                    updateCapstoneState((selected, checked) => ({
                      selected: { ...selected, [qId]: optId },
                      checked,
                    }))
                  }
                  onCheckQuestion={(qId) =>
                    updateCapstoneState((selected, checked) => ({
                      selected,
                      checked: { ...checked, [qId]: true },
                    }))
                  }
                  onSelectAndCheck={handleSelectAndCheckCapstone}
                  onCheckAll={() =>
                    updateCapstoneState((selected, checked) => {
                      const nextChecked = { ...checked };
                      for (const qId of Object.keys(selected)) nextChecked[qId] = true;
                      return { selected, checked: nextChecked };
                    })
                  }
                  onReset={handleResetCapstone}
                  onBackOverview={navigateOverview}
                />
              )
            ) : route.view === 'arena' ? (
              <QuizArenaView
                key={envelope.ownerKey}
                currentUser={currentUser}
                progress={progress.arena}
                onDrillActiveChange={setArenaDrillActive}
                exitLobbySignal={arenaExitSignal}
                onSelectOption={(qId, optId, questionIds) =>
                  updateArenaState((selected, checked) => ({
                    selected: { ...selected, [qId]: optId },
                    checked,
                  }), questionIds)
                }
                onCheckQuestion={(qId, questionIds) =>
                  updateArenaState((selected, checked) => ({
                    selected,
                    checked: { ...checked, [qId]: true },
                  }), questionIds)
                }
                onSelectAndCheck={(qId, optId, questionIds) =>
                  updateArenaState((selected, checked) => ({
                    selected: { ...selected, [qId]: optId },
                    checked: { ...checked, [qId]: true },
                  }), questionIds)
                }
                onCheckAll={(questionIds) =>
                  updateArenaState((selected, checked) => {
                    const nextChecked = { ...checked };
                    const allowed = questionIds ? new Set(questionIds) : null;
                    for (const qId of Object.keys(selected)) {
                      if (!allowed || allowed.has(qId)) nextChecked[qId] = true;
                    }
                    return { selected, checked: nextChecked };
                  }, questionIds)
                }
                onReset={handleResetArena}
                onOpenTopic={(id) => navigateTopic(id, 'study')}
                onOpenOverview={navigateOverview}
                onRequireSignup={() => navigateAuth('signup', undefined, 'arena', 'arena-limit')}
              />
            ) : (
              <CourseOverview
                progress={progress}
                currentUser={currentUser}
                onOpenTopic={(id) => navigateTopic(id, 'study')}
                onOpenCapstone={navigateCapstone}
              />
            )}
            </div>
          </Suspense>
          </RouteErrorBoundary>
        </main>
      </div>

      {showMobileBottomNav && (
        <MobileBottomNav
          activePath={mobileNavPath}
          drawerOpen={mobileDrawerOpen}
          mapLabel={route.view === 'ai-hub' ? 'Tracks' : 'Map'}
          onOpenCourse={navigateOverview}
          onOpenAiHub={navigateAiHub}
          onOpenArena={() => {
            if (route.view === 'arena') {
              setArenaExitSignal((value) => value + 1);
            }
            navigateArena();
          }}
          onOpenDrawer={() => setMobileDrawerOpen(true)}
        />
      )}

      <GamificationFeedbackOverlay
        notifications={toastQueue}
        onDismiss={dismissToast}
        onOpenAchievements={() => setAchievementsModalOpen(true)}
      />

      {achievementsModalOpen && (
        <Suspense fallback={null}>
          <AchievementsModal
            open={achievementsModalOpen}
            progress={progress}
            onClose={() => setAchievementsModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
      <SyncErrorBanner
        message={cloudSyncError}
        onRetry={() => setCloudRetryNonce((n) => n + 1)}
      />
      {checkoutConfirmOpen && currentUser && (
        <CheckoutConfirmation
          userId={currentUser.id}
          onConfirmed={handleCheckoutConfirmed}
          onClose={handleCheckoutClose}
        />
      )}
      {currentUser &&
        profile &&
        !profile.onboarding_goal &&
        !checkoutConfirmOpen &&
        !onboardingDismissed && (
        <OnboardingGoalPicker
          onSelect={(goal) => {
            void handleOnboardingGoal(goal);
          }}
          onClose={handleOnboardingClose}
          savingGoal={onboardingSavingGoal}
          error={onboardingError}
        />
      )}
    </>
  );
}

export default App;
