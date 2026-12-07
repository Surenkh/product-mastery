export type BillingCycle = 'monthly' | 'yearly';
export type UserPlan = 'free' | 'course' | 'bundle';

export const OFFER_DEADLINE_STORAGE_KEY = 'pm_mastery_offer_deadline_v1';
export const OFFER_WINDOW_MS = 72 * 60 * 60 * 1000;

export function getOrCreateOfferDeadline(): number {
  const now = Date.now();
  try {
    const raw = window.localStorage.getItem(OFFER_DEADLINE_STORAGE_KEY);
    if (raw) {
      const parsed = Number(raw);
      if (Number.isFinite(parsed) && parsed > now + 60_000) {
        return parsed;
      }
    }
    const fresh = now + OFFER_WINDOW_MS;
    window.localStorage.setItem(OFFER_DEADLINE_STORAGE_KEY, String(fresh));
    return fresh;
  } catch {
    return now + OFFER_WINDOW_MS;
  }
}

export function splitRemainingTime(msLeft: number) {
  const totalSecs = Math.max(0, Math.floor(msLeft / 1000));
  const days = Math.floor(totalSecs / 86_400);
  const hours = Math.floor((totalSecs % 86_400) / 3_600);
  const mins = Math.floor((totalSecs % 3_600) / 60);
  const secs = totalSecs % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

export interface SubscriptionTierSpec {
  id: UserPlan;
  name: string;
  tagline: string;
  regularMonthlyCents: number;
  monthlyCents: number;
  yearlyMonthlyCents: number;
  yearlyTotalCents: number;
  monthlyDiscountPct: number;
  yearlyTotalDiscountPct: number;
  rank: number;
  badge?: string;
  features: string[];
}

export const SUBSCRIPTION_TIERS: Record<UserPlan, SubscriptionTierSpec> = {
  free: {
    id: 'free',
    name: 'Starter (Free)',
    tagline: 'Try Lesson 1.1, AI Course 01 & 5 starter drills immediately',
    regularMonthlyCents: 0,
    monthlyCents: 0,
    yearlyMonthlyCents: 0,
    yearlyTotalCents: 0,
    monthlyDiscountPct: 0,
    yearlyTotalDiscountPct: 0,
    rank: 0,
    features: [
      'Lesson 1.1, AI Course 01 & 5 starter drills free before sign-up',
      'Product Course live lessons & 30 drills unlocked in Open Beta after free sign-up',
      'No credit card required',
    ],
  },
  course: {
    id: 'course',
    name: 'Product Course',
    tagline: 'Full 7-pillar structured product curriculum & workplace artifacts',
    regularMonthlyCents: 999,
    monthlyCents: 499,
    yearlyMonthlyCents: 399,
    yearlyTotalCents: 4788,
    monthlyDiscountPct: 50,
    yearlyTotalDiscountPct: 60,
    rank: 1,
    features: [
      'All 7 Product Pillars & 25 ordered lessons',
      'Interactive diagrams & 41 worked Practical Examples',
      'Chapter Quick Checks & Pillar Capstones',
      'Includes free AI Course 01 preview & 5 starter drills',
    ],
  },
  bundle: {
    id: 'bundle',
    name: 'Product Mastery Pro',
    tagline: 'All 3 Paths: 30 Visual AI Courses + Product Course + Quiz Arena',
    regularMonthlyCents: 1399,
    monthlyCents: 799,
    yearlyMonthlyCents: 639,
    yearlyTotalCents: 7668,
    monthlyDiscountPct: 43,
    yearlyTotalDiscountPct: 54,
    rank: 2,
    badge: 'All 3 Paths · Best Value',
    features: [
      'All 30 Visual AI Knowledge Hub Courses (sequential tracks + 5-Q gates)',
      'Full 7-Pillar Product Course (25 book-cited lessons + capstones)',
      'Unlimited Product Quiz Arena 5-minute daily drills',
      'Unified XP, Rank ladder, Streak Auto-Shields & 18 Achievements',
      'All future AI tracks, product pillars & drill packs included',
    ],
  },
};

export const SUBSCRIPTION_TIER_ORDER: UserPlan[] = ['free', 'course', 'bundle'];

/** Normalize persisted legacy plan IDs (e.g. 'free-preview') cleanly to 'free'. */
export function normalizeUserPlan(plan?: string | null): UserPlan {
  if (plan === 'course' || plan === 'bundle' || plan === 'free') {
    return plan;
  }
  return 'free';
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function getPriceSummary(plan: UserPlan, cycle: BillingCycle) {
  const tier = SUBSCRIPTION_TIERS[plan];
  if (tier.monthlyCents === 0) {
    return {
      monthlyDisplay: '$0',
      billedNote: 'Free forever · Zero credit card required',
      strikethroughMonthly: null as string | null,
      regularPriceLabel: null as string | null,
      savingsBadge: null as string | null,
    };
  }

  const regularStr = `${formatCents(tier.regularMonthlyCents)}/mo`;

  if (cycle === 'yearly') {
    return {
      monthlyDisplay: formatCents(tier.yearlyMonthlyCents),
      billedNote: `Billed ${formatCents(tier.yearlyTotalCents)}/year · Launch + Extra 20% yearly off`,
      strikethroughMonthly: regularStr,
      regularPriceLabel: `Regular price ${regularStr}`,
      savingsBadge: `Save ${tier.yearlyTotalDiscountPct}%`,
    };
  }

  return {
    monthlyDisplay: formatCents(tier.monthlyCents),
    billedNote: 'Launch rate · Billed monthly · Cancel anytime',
    strikethroughMonthly: regularStr,
    regularPriceLabel: `Regular price ${regularStr}`,
    savingsBadge: `Save ${tier.monthlyDiscountPct}%`,
  };
}
