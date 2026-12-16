const ONBOARDING_DISMISSED_PREFIX = 'pm_onboarding_dismissed_v1:';

export function hasDismissedOnboarding(userId: string): boolean {
  try {
    return window.localStorage.getItem(`${ONBOARDING_DISMISSED_PREFIX}${userId}`) === '1';
  } catch {
    return false;
  }
}

export function markOnboardingDismissed(userId: string): void {
  try {
    window.localStorage.setItem(`${ONBOARDING_DISMISSED_PREFIX}${userId}`, '1');
  } catch {
    // Dismissal remains in memory for this session if storage is unavailable.
  }
}
