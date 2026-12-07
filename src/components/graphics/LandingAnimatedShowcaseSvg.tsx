import { useId } from 'react';

export interface LandingAnimatedShowcaseSvgProps {
  className?: string;
}

/**
 * Uxcel-inspired 6-second continuous looping interactive showcase (pure SVG + CSS keyframes).
 * Stage 1 (0–2.2s): Cursor glides onto Option B on a Product Drill card → clicks → Lime Note flash + green check.
 * Stage 2 (2.2–4.0s): Connector arrow draws → Sticky-gold note pops up ("Spot on!" + "KEY PRINCIPLE").
 * Stage 3 (4.0–5.6s): Playbook box ticks lime + animated double graphite pencil strike → smooth loop reset.
 */
export function LandingAnimatedShowcaseSvg({ className }: LandingAnimatedShowcaseSvgProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `bfn-sc-grid-${uid}`;
  const frameClipId = `bfn-sc-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 680 340"
      role="img"
      aria-label="Animated six-second product learning loop inside a notebook frame: a cursor selects the correct Discovery Risk option on a Product Drill card, flashing lime with a green check, popping up a key principle insight note, and ticking off a Monday Playbook checklist item with a graphite pencil strike."
      className={className ? `bfn-showcase-svg ${className}` : 'bfn-showcase-svg'}
      style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
    >
      <title>Product Mastery — 6-Second Active Learning Loop</title>

      <defs>
        <pattern id={gridId} width="18" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M 18 0 L 0 0 0 18"
            fill="none"
            stroke="var(--color-graph-line)"
            strokeWidth="1"
          />
        </pattern>
        <clipPath id={frameClipId}>
          <rect x="10" y="10" width="654" height="314" rx="16" />
        </clipPath>
      </defs>

      {/* ─── Outer Notebook Showcase Frame ─── */}
      <rect x="16" y="16" width="654" height="314" rx="16" fill="var(--color-ink-shadow)" />
      <rect
        x="10"
        y="10"
        width="654"
        height="314"
        rx="16"
        fill="var(--color-stage-bg)"
        stroke="var(--color-ink-border)"
        strokeWidth="2.4"
      />

      {/* Clipped Graph Interior & Top Bar */}
      <g clipPath={`url(#${frameClipId})`}>
        <rect x="10" y="52" width="654" height="272" fill={`url(#${gridId})`} />
        <rect x="10" y="10" width="654" height="42" fill="var(--color-surface-sunk)" />
        <line x1="10" y1="52" x2="664" y2="52" stroke="var(--color-ink-border)" strokeWidth="2" />
        <rect x="10" y="49" width="654" height="3.5" fill="var(--p1-main)" className="bfn-sc-progress" />
      </g>

      {/* Window Stationery Dots */}
      <circle cx="30" cy="31" r="5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
      <circle cx="46" cy="31" r="5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
      <circle cx="62" cy="31" r="5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.6" />

      <text
        x="80"
        y="34.5"
        fill="var(--color-ink)"
        fontFamily="var(--font-mono)"
        fontSize="10"
        fontWeight="700"
        letterSpacing="0.04em"
      >
        ACTIVE LEARNING LOOP
      </text>

      {/* ─── Synchronized 3-Stage Stepper Pills ─── */}
      <g>
        <rect x="362" y="20" width="88" height="22" rx="11" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <rect x="362" y="20" width="88" height="22" rx="11" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.6" className="bfn-sc-step1" />
        <text x="406" y="34" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" className="bfn-sc-step1-idle">
          1. DRILL
        </text>
        <text x="406" y="34" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" className="bfn-sc-step1">
          1. DRILL
        </text>
      </g>

      <g>
        <rect x="459" y="20" width="100" height="22" rx="11" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <rect x="459" y="20" width="100" height="22" rx="11" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.6" className="bfn-sc-step2" />
        <text x="509" y="34" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" className="bfn-sc-step2-idle">
          2. INSIGHT
        </text>
        <text x="509" y="34" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" className="bfn-sc-step2">
          2. INSIGHT
        </text>
      </g>

      <g>
        <rect x="568" y="20" width="84" height="22" rx="11" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <rect x="568" y="20" width="84" height="22" rx="11" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.6" className="bfn-sc-step3" />
        <text x="610" y="34" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" className="bfn-sc-step3-idle">
          3. APPLY
        </text>
        <text x="610" y="34" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700" className="bfn-sc-step3">
          3. APPLY
        </text>
      </g>

      {/* ─── STAGE 1 (LEFT): MINI PRODUCT DRILL CARD ─── */}
      <rect x="30" y="72" width="348" height="238" rx="12" fill="var(--color-ink-shadow)" />
      <rect x="26" y="68" width="348" height="238" rx="12" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2.2" />

      <rect x="38" y="80" width="124" height="20" rx="5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
      <text x="100" y="93.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
        PRODUCT DRILL · 01
      </text>
      <text x="362" y="93.5" textAnchor="end" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
        DISCOVERY RISK
      </text>

      <text x="38" y="120" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="16" fontWeight="400">
        How should an empowered trio cut
      </text>
      <text x="38" y="138" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="16" fontWeight="400">
        risk BEFORE engineers build?
      </text>

      {/* Option A */}
      <g>
        <rect x="38" y="151" width="324" height="41" rx="8" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <rect x="48" y="160.5" width="22" height="22" rx="5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
        <text x="59" y="175" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          A
        </text>
        <text x="80" y="175.5" fill="var(--color-ink-secondary)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
          Wait for sign-off on a 40-page spec
        </text>
      </g>

      {/* Option B (Target) */}
      <g>
        <rect x="38" y="202" width="324" height="42" rx="8" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <rect x="38" y="202" width="324" height="42" rx="8" fill="var(--p2-tint)" stroke="var(--p2-main)" strokeWidth="2.4" className="bfn-sc-opt2-hover" />
        <rect x="40" y="204" width="324" height="42" rx="8" fill="var(--color-ink-shadow)" className="bfn-sc-opt2-lime" />
        <rect x="38" y="202" width="324" height="42" rx="8" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="2.2" className="bfn-sc-opt2-lime" />

        <rect x="48" y="212" width="22" height="22" rx="5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <text x="59" y="226.5" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          B
        </text>

        <text x="80" y="227" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="12.2" fontWeight="600" className="bfn-sc-opt2-text-idle">
          Test rapid prototypes with real users
        </text>
        <text x="80" y="227" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-sans)" fontSize="12.2" fontWeight="700" className="bfn-sc-opt2-lime">
          Test rapid prototypes with real users
        </text>

        <g className="bfn-sc-opt2-badge">
          <circle cx="342" cy="223" r="11.5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
          <path
            d="M 336.5 223.5 L 340.5 227.5 L 348 218.5"
            fill="none"
            stroke="var(--color-success)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            className="bfn-sc-opt2-check"
          />
        </g>
      </g>

      {/* Option C */}
      <g>
        <rect x="38" y="254" width="324" height="41" rx="8" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <rect x="48" y="263.5" width="22" height="22" rx="5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
        <text x="59" y="278" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          C
        </text>
        <text x="80" y="278.5" fill="var(--color-ink-secondary)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="600">
          Ship features fast &amp; check next quarter
        </text>
      </g>

      {/* ─── SYNCHRONIZED HAND-INKED FLOW ARROWS ─── */}
      <path d="M 378 219 C 397 219 394 134 411 134" fill="none" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" pathLength={100} className="bfn-sc-arrow-1" />
      <path d="M 405.5 129.5 L 412 134 L 405.5 138.5" fill="none" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="bfn-sc-arrow-1-head" />

      <path d="M 532 184 L 532 208" fill="none" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" pathLength={100} className="bfn-sc-arrow-2" />
      <path d="M 527.5 202.5 L 532 209 L 536.5 202.5" fill="none" stroke="var(--color-ink-border)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="bfn-sc-arrow-2-head" />

      {/* ─── STAGE 2 (RIGHT TOP): POP-UP STICKY-GOLD INSIGHT NOTE ─── */}
      <rect x="418" y="74" width="230" height="106" rx="8" fill="var(--color-surface-sunk)" stroke="var(--color-ink-muted)" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.7" />
      <text x="533" y="131" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="600">
        INSTANT FEEDBACK READY…
      </text>

      <g className="bfn-sc-sticky">
        <rect x="422" y="78" width="230" height="106" rx="5" fill="var(--color-ink-shadow)" />
        <rect x="418" y="74" width="230" height="106" rx="5" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="2.2" />
        <rect x="505" y="66" width="56" height="14" rx="2" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.5" transform="rotate(-1.5 533 73)" />
        <rect x="429" y="87" width="78" height="22" rx="11" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <text x="468" y="102" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-display)" fontSize="13.5" fontWeight="400">
          Spot on!
        </text>
        <rect x="514" y="87" width="124" height="22" rx="5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
        <text x="576" y="101" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="8.8" fontWeight="700">
          KEY PRINCIPLE
        </text>
        <text x="431" y="133" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-sans)" fontSize="12.4" fontWeight="600">
          Discovery tests value &amp;
        </text>
        <text x="431" y="153" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-sans)" fontSize="12.4" fontWeight="600">
          usability in days, not sprints.
        </text>
        <path
          d="M 638 69 L 640 74 L 645 76 L 640 78 L 638 83 L 636 78 L 631 76 L 636 74 Z"
          fill="var(--note-yellow)"
          stroke="var(--color-ink-border)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>

      {/* ─── STAGE 3 (RIGHT BOTTOM): MINI PLAYBOOK CHECKLIST BOX ─── */}
      <rect x="422" y="218" width="230" height="92" rx="10" fill="var(--color-ink-shadow)" />
      <rect x="418" y="214" width="230" height="92" rx="10" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2.2" />
      <line x1="420" y1="248" x2="646" y2="248" stroke="var(--color-ruled-line)" strokeWidth="1.2" />
      <line x1="420" y1="278" x2="646" y2="278" stroke="var(--color-ruled-line)" strokeWidth="1.2" />

      <text x="432" y="235" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
        MONDAY PLAYBOOK
      </text>

      <rect x="602" y="223" width="34" height="17" rx="8.5" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
      <rect x="602" y="223" width="34" height="17" rx="8.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" className="bfn-sc-check-bg" />
      <text x="619" y="234.5" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="8.3" fontWeight="700" className="bfn-sc-check-idle">
        0/1
      </text>
      <text x="619" y="234.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="8.3" fontWeight="700" className="bfn-sc-check-bg">
        1/1
      </text>

      <rect x="434" y="255" width="23" height="23" rx="6" fill="var(--color-ink-shadow)" />
      <rect x="432" y="253" width="23" height="23" rx="6" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
      <rect x="432" y="253" width="23" height="23" rx="6" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="2" className="bfn-sc-check-bg" />
      <path
        d="M 437.5 264.5 L 442 269.5 L 449.5 259"
        fill="none"
        stroke="var(--color-ink-on-sticker)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        className="bfn-sc-check-mark"
      />

      <text x="466" y="269" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="12.6" fontWeight="600">
        Test 3 user prototypes
      </text>
      <path d="M 463 264.5 Q 535 261 607 265.5" fill="none" stroke="var(--color-graphite)" strokeWidth="2.6" strokeLinecap="round" pathLength={100} className="bfn-sc-strike-main" />
      <path d="M 466 267.5 Q 538 265 604 263" fill="none" stroke="var(--color-graphite)" strokeWidth="1.5" strokeLinecap="round" pathLength={100} className="bfn-sc-strike-echo" />

      <text x="466" y="294" fill="var(--color-success)" fontFamily="var(--font-mono)" fontSize="8.3" fontWeight="700" className="bfn-sc-habit-tag">
        ✓ HABIT LOCKED IN
      </text>

      {/* ─── ANIMATED CLICK RIPPLE + POINTER CURSOR ─── */}
      <circle cx="216" cy="223" r="14" fill="none" stroke="var(--color-ink-border)" strokeWidth="2.2" className="bfn-sc-ripple" aria-hidden="true" />
      <g className="bfn-sc-cursor" aria-hidden="true">
        <path d="M 3 3 L 3 23 L 9 18.5 L 13 26.5 L 16.5 24.8 L 12.5 16.8 L 19.5 16.8 Z" fill="var(--color-ink-shadow)" />
        <path d="M 0 0 L 0 20 L 6 15.5 L 10 23.5 L 13.5 21.8 L 9.5 13.8 L 16.5 13.8 Z" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
