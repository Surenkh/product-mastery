export type BillingCycle = 'monthly' | 'yearly';
export type UserPlan = 'free' | 'course' | 'bundle';

export const LAUNCH_OFFER_DEADLINE_ISO = '2027-01-31T23:59:59Z';

export function getOrCreateOfferDeadline(): number {
  return Date.parse(LAUNCH_OFFER_DEADLINE_ISO);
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
    tagline: 'Pillar 1, AI Course 01, and 10 fixed Arena drills',
    regularMonthlyCents: 0,
    monthlyCents: 0,
    yearlyMonthlyCents: 0,
    yearlyTotalCents: 0,
    monthlyDiscountPct: 0,
    yearlyTotalDiscountPct: 0,
    rank: 0,
    features: [
      'Pillar 1 (lessons 1.1–1.3 + Pillar 1 capstone)',
      'AI Knowledge Hub Course 01',
      '10 fixed repeatable Quiz Arena drills',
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
      'All 7 Product Pillars & 25 planned lessons (10 live today)',
      'Interactive diagrams & 59 live worked Practical Examples',
      'Chapter Quick Checks & Pillar Capstones',
      'Includes free AI Course 01 preview & 5 starter drills',
    ],
  },
  bundle: {
    id: 'bundle',
    name: 'Product Mastery Pro',
    tagline: 'All 3 paths: Product Course, AI Knowledge Hub, and Quiz Arena',
    regularMonthlyCents: 1399,
    monthlyCents: 899,
    yearlyMonthlyCents: 719,
    yearlyTotalCents: 8628,
    monthlyDiscountPct: 36,
    yearlyTotalDiscountPct: 49,
    rank: 2,
    badge: 'All 3 paths · Save 36%',
    features: [
      'All 30 visual AI courses, available immediately',
      'All live Product Course lessons, with sequential unlock',
      'All 131 Product Quiz Arena drills',
      'Pillars 4–7 included as they are released',
      'Unified XP, ranks, streaks, and achievements',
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
      billedNote: `Billed ${formatCents(tier.yearlyTotalCents)}/year · Save 20% vs monthly`,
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
