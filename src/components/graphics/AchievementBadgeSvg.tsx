import type { AchievementBadgeArt } from '../../types/course';

interface BadgeSvgProps {
  art: AchievementBadgeArt;
  unlocked: boolean;
  size?: number;
}

const STROKE_INK = 'var(--color-ink-border)';
const STICKER_INK = 'var(--color-ink-on-sticker)';

const BADGE_BG_BY_ART: Record<AchievementBadgeArt, string> = {
  'first-spark': 'var(--note-yellow)',
  'field-analyst': 'var(--p2-tint)',
  'action-scribbler': 'var(--note-lime)',
  'first-mastery': 'var(--p1-tint)',
  'zero-defect': 'var(--p5-tint)',
  'pillar-1-champ': 'var(--p1-tint)',
  'pillar-2-champ': 'var(--p2-tint)',
  'pillar-3-champ': 'var(--p3-tint)',
  'arena-sprinter': 'var(--note-yellow)',
  'arena-tactician': 'var(--p3-tint)',
  'arena-legend': 'var(--note-gold)',
  'ai-pioneer': 'var(--p5-tint)',
  'ai-track-master': 'var(--p5-tint)',
  'ai-orchestrator': 'var(--note-sky)',
  'ai-systems-master': 'var(--note-gold)',
  'streak-3': 'var(--p4-tint)',
  'streak-7': 'var(--p3-tint)',
  'shield-saved': 'var(--note-sky)',
  'xp-1000': 'var(--note-gold)',
};

function renderBadgeArtwork(art: AchievementBadgeArt, unlocked: boolean) {
  const ink = unlocked ? STICKER_INK : 'var(--color-ink-muted)';
  const accent = unlocked ? 'var(--color-surface)' : 'var(--color-surface-sunk)';

  switch (art) {
    case 'first-spark':
      return (
        <>
          <g className={unlocked ? 'bfn-qd-twinkle' : undefined}>
            <path
              d="M40 16 L45.5 31 L61 36.5 L45.5 42 L40 57 L34.5 42 L19 36.5 L34.5 31 Z"
              fill={unlocked ? accent : 'var(--color-surface)'}
              stroke={ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="40" cy="36.5" r="4.2" fill={unlocked ? 'var(--p4-main)' : 'none'} stroke={ink} strokeWidth="2" />
          </g>
          <path d="M22 22 L26 26 M58 22 L54 26 M57 52 L53 48" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        </>
      );

    case 'field-analyst':
      return (
        <>
          <rect
            x="19"
            y="21"
            width="34"
            height="34"
            rx="5"
            fill={accent}
            stroke={ink}
            strokeWidth="2.2"
          />
          <line x1="25" y1="30" x2="46" y2="30" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="38" x2="41" y2="38" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="46" x2="36" y2="46" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <g className={unlocked ? 'bfn-qd-lens-sweep' : undefined}>
            <circle
              cx="49"
              cy="43"
              r="11"
              fill={unlocked ? 'var(--note-cream)' : 'var(--color-surface)'}
              stroke={ink}
              strokeWidth="2.4"
            />
            <line x1="57" y1="51" x2="64" y2="58" stroke={ink} strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </>
      );

    case 'action-scribbler':
      return (
        <>
          <rect x="20" y="21" width="38" height="38" rx="7" fill={accent} stroke={ink} strokeWidth="2.2" />
          <path
            d="M27 39 L35 47 L51 29"
            fill="none"
            stroke={unlocked ? 'var(--p1-main)' : ink}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className={unlocked ? 'bfn-hero-pen-float' : undefined}>
            <path
              d="M46 53 L59 40 L63 44 L50 57 L44 59 Z"
              fill={unlocked ? 'var(--note-yellow)' : 'var(--color-surface)'}
              stroke={ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </>
      );

    case 'first-mastery':
      return (
        <g className={unlocked ? 'bfn-badge-float' : undefined}>
          <rect
            x="17"
            y="25"
            width="46"
            height="30"
            rx="6"
            transform="rotate(-8 40 40)"
            fill={accent}
            stroke={unlocked ? 'var(--p1-main)' : ink}
            strokeWidth="2.4"
          />
          <rect
            x="21"
            y="29"
            width="38"
            height="22"
            rx="3.5"
            transform="rotate(-8 40 40)"
            fill="none"
            stroke={unlocked ? 'var(--p1-main)' : ink}
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
          <path
            d="M31 40 L37.5 46.5 L50.5 33"
            fill="none"
            stroke={unlocked ? 'var(--p1-main)' : ink}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'zero-defect':
      return (
        <>
          <polygon
            points="40,18 57,30 51,54 29,54 23,30"
            fill={accent}
            stroke={ink}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polyline
            points="23,30 40,36 57,30"
            fill="none"
            stroke={ink}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line x1="40" y1="18" x2="40" y2="54" stroke={ink} strokeWidth="1.8" />
          <g className={unlocked ? 'bfn-qd-twinkle' : undefined}>
            <circle cx="59" cy="21" r="2.8" fill={unlocked ? 'var(--note-yellow)' : 'none'} stroke={ink} strokeWidth="1.6" />
            <circle cx="20" cy="22" r="2.3" fill={unlocked ? 'var(--note-yellow)' : 'none'} stroke={ink} strokeWidth="1.5" />
          </g>
        </>
      );

    case 'pillar-1-champ':
      return (
        <>
          <g className={unlocked ? 'bfn-qd-gear-cw' : undefined}>
            <circle cx="32" cy="34" r="10.5" fill={accent} stroke={ink} strokeWidth="2.3" />
            <circle cx="32" cy="34" r="3.5" fill={unlocked ? 'var(--p1-main)' : 'none'} stroke={ink} strokeWidth="1.8" />
          </g>
          <g className={unlocked ? 'bfn-qd-gear-ccw' : undefined}>
            <circle cx="49" cy="46" r="9.5" fill={unlocked ? 'var(--note-lime)' : accent} stroke={ink} strokeWidth="2.3" />
            <circle cx="49" cy="46" r="3.2" fill={accent} stroke={ink} strokeWidth="1.8" />
          </g>
          <path d="M22 54 L36 54" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    case 'pillar-2-champ':
      return (
        <>
          <circle cx="40" cy="40" r="19" fill={accent} stroke={ink} strokeWidth="2.4" />
          <line x1="40" y1="21" x2="40" y2="25" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="55" x2="40" y2="59" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="21" y1="40" x2="25" y2="40" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="40" x2="59" y2="40" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <g className={unlocked ? 'bfn-qd-needle' : undefined}>
            <polygon points="40,26 45,40 40,43 35,40" fill={unlocked ? 'var(--p2-main)' : 'none'} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="40,54 45,40 40,37 35,40" fill={unlocked ? 'var(--note-yellow)' : 'none'} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
          </g>
        </>
      );

    case 'pillar-3-champ':
      return (
        <>
          <path
            d="M40 19 A21 21 0 1 1 21.5 50"
            fill="none"
            stroke={unlocked ? 'var(--p3-main)' : ink}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <polygon
            points="17,45 25,47 21,54"
            fill={unlocked ? 'var(--p3-main)' : ink}
            stroke={ink}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <polygon
            points="40,26 51,48 29,48"
            fill={unlocked ? 'var(--note-sky)' : accent}
            stroke={ink}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <line x1="25" y1="39" x2="55" y2="39" stroke={ink} strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="40" cy="34" r="3.2" fill={unlocked ? 'var(--note-yellow)' : accent} stroke={ink} strokeWidth="1.6" />
        </>
      );

    case 'arena-sprinter':
      return (
        <>
          <circle cx="38" cy="43" r="15.5" fill={accent} stroke={ink} strokeWidth="2.3" />
          <rect x="34" y="21" width="8" height="4.5" rx="1.5" fill={accent} stroke={ink} strokeWidth="2" />
          <g className={unlocked ? 'bfn-badge-spark' : undefined}>
            <polygon
              points="43,28 33,43 40,43 37,55 49,39 42,39"
              fill={unlocked ? 'var(--note-lime)' : accent}
              stroke={ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </>
      );

    case 'arena-tactician':
      return (
        <>
          <path
            d="M40 18 L58 25 V40 C58 51 50 58.5 40 62 C30 58.5 22 51 22 40 V25 Z"
            fill={accent}
            stroke={ink}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <line x1="29" y1="50" x2="51" y2="30" stroke={ink} strokeWidth="3" strokeLinecap="round" />
          <line x1="29" y1="30" x2="51" y2="50" stroke={unlocked ? 'var(--p3-main)' : ink} strokeWidth="3" strokeLinecap="round" />
          <circle cx="40" cy="40" r="4" fill={unlocked ? 'var(--note-yellow)' : accent} stroke={ink} strokeWidth="2" />
        </>
      );

    case 'arena-legend':
      return (
        <g className={unlocked ? 'bfn-badge-float' : undefined}>
          <path
            d="M27 28 H53 V38 C53 46 47 51 40 51 C33 51 27 46 27 38 Z"
            fill={accent}
            stroke={ink}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M27 31 H21 C21 38 24 41 27 41" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M53 31 H59 C59 38 56 41 53 41" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round" />
          <line x1="40" y1="51" x2="40" y2="58" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="30" y="57" width="20" height="5" rx="2" fill={unlocked ? 'var(--note-lime)' : accent} stroke={ink} strokeWidth="2" />
          <path d="M31 24 L35 18 L40 23 L45 18 L49 24 Z" fill={unlocked ? 'var(--note-yellow)' : accent} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );

    case 'streak-3':
      return (
        <g className={unlocked ? 'bfn-flame-flicker' : undefined}>
          <path
            d="M42 17 C44 26 55 31 55 43 C55 52.5 48.2 59.5 40 59.5 C31.5 59.5 25 52.5 25 43.5 C25 36.5 29 31.5 32.5 28 C33 33 35.5 34.5 37.5 34 C35.5 27.5 38 21.5 42 17 Z"
            fill={unlocked ? 'var(--p4-main)' : accent}
            stroke={ink}
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M40 37 C43.5 41 46 44 46 48.5 C46 52.5 43.3 55.5 40 55.5 C36.7 55.5 34 52.5 34 48.5 C34 44.5 36.8 40.8 40 37 Z"
            fill={unlocked ? 'var(--note-yellow)' : 'var(--color-surface)'}
            stroke={ink}
            strokeWidth="1.9"
          />
        </g>
      );

    case 'streak-7':
      return (
        <>
          <circle
            cx="40"
            cy="40"
            r="20.5"
            fill="none"
            stroke={ink}
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
            const angle = (idx * (Math.PI * 2)) / 7 - Math.PI / 2;
            const cx = 40 + Math.cos(angle) * 20.5;
            const cy = 40 + Math.sin(angle) * 20.5;
            return (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3.2"
                fill={unlocked ? 'var(--note-lime)' : accent}
                stroke={ink}
                strokeWidth="1.6"
              />
            );
          })}
          <g className={unlocked ? 'bfn-flame-flicker' : undefined}>
            <path
              d="M41 25 C43 31 49 34 49 41.5 C49 47.5 45 52 40 52 C35 52 31 47.5 31 41.5 C31 37 33.5 33.8 35.8 31.8 C36.2 35 37.8 36 39 35.5 C38 31.5 39 28 41 25 Z"
              fill={unlocked ? 'var(--note-gold)' : accent}
              stroke={ink}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
          </g>
        </>
      );

    case 'shield-saved':
      return (
        <g className={unlocked ? 'bfn-shield-shimmer' : undefined}>
          <path
            d="M40 18 L57 24.5 V39.5 C57 50 49.5 58 40 61.5 C30.5 58 23 50 23 39.5 V24.5 Z"
            fill={accent}
            stroke={ink}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M32.5 40 L37.8 45.5 L48.5 33.5"
            fill="none"
            stroke={unlocked ? 'var(--p2-main)' : ink}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );

    case 'xp-1000':
      return (
        <g className={unlocked ? 'bfn-badge-float' : undefined}>
          <rect x="21" y="22" width="38" height="32" rx="6" fill={accent} stroke={ink} strokeWidth="2.3" />
          <line x1="27" y1="31" x2="53" y2="31" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <line x1="27" y1="38" x2="45" y2="38" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <circle cx="48" cy="48" r="8.5" fill={unlocked ? 'var(--note-yellow)' : accent} stroke={ink} strokeWidth="2.2" />
          <path d="M44 55 L42 63 L48 59.5 L54 63 L52 55" fill={unlocked ? 'var(--p3-main)' : accent} stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      );

    case 'ai-pioneer':
      return (
        <g className={unlocked ? 'bfn-badge-spark' : undefined}>
          <circle cx="40" cy="40" r="19" fill={accent} stroke={ink} strokeWidth="2.3" />
          <circle cx="40" cy="40" r="12" fill={unlocked ? 'var(--p5-tint-soft)' : accent} stroke={ink} strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="40" cy="40" r="5" fill={unlocked ? 'var(--p5-main)' : accent} stroke={ink} strokeWidth="2" />
          <path d="M40 16 V21 M40 59 V64 M16 40 H21 M59 40 H64" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'ai-track-master':
      return (
        <>
          <rect x="20" y="21" width="40" height="10" rx="4" fill={unlocked ? 'var(--note-lime)' : accent} stroke={ink} strokeWidth="2.1" />
          <rect x="20" y="35" width="40" height="10" rx="4" fill={accent} stroke={ink} strokeWidth="2.1" />
          <rect x="20" y="49" width="40" height="10" rx="4" fill={unlocked ? 'var(--p5-tint-soft)' : accent} stroke={ink} strokeWidth="2.1" />
          <line x1="40" y1="31" x2="40" y2="35" stroke={ink} strokeWidth="2.2" />
          <line x1="40" y1="45" x2="40" y2="49" stroke={ink} strokeWidth="2.2" />
        </>
      );

    case 'ai-orchestrator':
      return (
        <>
          <circle cx="40" cy="25" r="7" fill={unlocked ? 'var(--p5-main)' : accent} stroke={ink} strokeWidth="2.2" />
          <circle cx="24" cy="51" r="6.5" fill={accent} stroke={ink} strokeWidth="2.1" />
          <circle cx="40" cy="54" r="6.5" fill={unlocked ? 'var(--note-yellow)' : accent} stroke={ink} strokeWidth="2.1" />
          <circle cx="56" cy="51" r="6.5" fill={accent} stroke={ink} strokeWidth="2.1" />
          <line x1="36" y1="31" x2="26.5" y2="45" stroke={ink} strokeWidth="2.1" />
          <line x1="40" y1="32" x2="40" y2="47.5" stroke={ink} strokeWidth="2.1" />
          <line x1="44" y1="31" x2="53.5" y2="45" stroke={ink} strokeWidth="2.1" />
        </>
      );

    case 'ai-systems-master':
      return (
        <g className={unlocked ? 'bfn-badge-float' : undefined}>
          <polygon
            points="40,15 58,25 58,47 40,59 22,47 22,25"
            fill={accent}
            stroke={ink}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon
            points="40,23 50,29 50,43 40,50 30,43 30,29"
            fill={unlocked ? 'var(--p5-tint)' : accent}
            stroke={ink}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="40" cy="36.5" r="4.5" fill={unlocked ? 'var(--p5-main)' : accent} stroke={ink} strokeWidth="1.8" />
        </g>
      );
  }
}

export function AchievementBadgeSvg({ art, unlocked, size = 56 }: BadgeSvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      role="img"
      aria-hidden="true"
      className={unlocked ? 'achievement-svg is-unlocked' : 'achievement-svg is-locked'}
    >
      <circle
        cx="40"
        cy="40"
        r="34"
        fill={unlocked ? BADGE_BG_BY_ART[art] : 'var(--color-surface-sunk)'}
        stroke={unlocked ? STROKE_INK : 'var(--color-border-card)'}
        strokeWidth={unlocked ? '2.5' : '2'}
        strokeDasharray={unlocked ? undefined : '5 4'}
        opacity={unlocked ? 1 : 0.72}
      />
      <g opacity={unlocked ? 1 : 0.65}>{renderBadgeArtwork(art, unlocked)}</g>
    </svg>
  );
}

export function StreakFlameSvg({ active, size = 18 }: { active: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={active ? 'bfn-flame-flicker' : undefined}
    >
      <path
        d="M13.2 2.4 C13.8 6.4 18.8 8.6 18.8 14 C18.8 18.2 15.8 21.4 12 21.4 C8.2 21.4 5.2 18.2 5.2 14 C5.2 10.9 7 8.5 8.8 7 C9 9.2 10.2 9.9 11.1 9.6 C10.3 6.9 11.5 4.2 13.2 2.4 Z"
        fill={active ? 'var(--note-gold)' : 'var(--color-surface-sunk)'}
        stroke={active ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {active && (
        <path
          d="M12 11.8 C13.5 13.4 14.5 14.8 14.5 16.6 C14.5 18.2 13.4 19.4 12 19.4 C10.6 19.4 9.5 18.2 9.5 16.6 C9.5 14.9 10.7 13.3 12 11.8 Z"
          fill="var(--note-yellow)"
        />
      )}
    </svg>
  );
}

export function AutoShieldSvg({ filled, size = 14 }: { filled: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={filled ? 'bfn-shield-shimmer' : undefined}
    >
      <path
        d="M12 2.6 L19.6 5.4 V11.9 C19.6 16.5 16.4 20.1 12 21.6 C7.6 20.1 4.4 16.5 4.4 11.9 V5.4 Z"
        fill={filled ? 'var(--note-sky)' : 'transparent'}
        stroke={filled ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
        strokeWidth="1.9"
        strokeDasharray={filled ? undefined : '2.5 2'}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function XpSparkSvg({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="bfn-badge-spark">
      <path
        d="M12 2.2 L14.5 9.5 L21.8 12 L14.5 14.5 L12 21.8 L9.5 14.5 L2.2 12 L9.5 9.5 Z"
        fill="var(--note-yellow)"
        stroke="var(--color-ink-on-sticker)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LongestTrophySvg({ active, size = 22 }: { active: boolean; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={active ? 'bfn-badge-float' : undefined}
    >
      <path
        d="M8.5 6.5 H19.5 V12.5 C19.5 16 17 18.5 14 18.5 C11 18.5 8.5 16 8.5 12.5 Z"
        fill={active ? 'var(--note-gold)' : 'var(--color-surface-sunk)'}
        stroke={active ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 8.5 H5.5 C5.5 12 7 13.5 8.5 13.5"
        fill="none"
        stroke={active ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M19.5 8.5 H22.5 C22.5 12 21 13.5 19.5 13.5"
        fill="none"
        stroke={active ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <line
        x1="14"
        y1="18.5"
        x2="14"
        y2="22"
        stroke={active ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="9.5"
        y="21.5"
        width="9"
        height="3"
        rx="1.2"
        fill={active ? 'var(--note-yellow)' : 'var(--color-surface-sunk)'}
        stroke={active ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function RankCrestSvg({ level, size = 46 }: { level: number; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" className="rank-crest-svg">
      <circle
        cx="28"
        cy="28"
        r="24"
        fill="var(--note-yellow)"
        stroke="var(--color-ink-border)"
        strokeWidth="2.2"
      />
      <circle
        cx="28"
        cy="28"
        r="18.5"
        fill="var(--color-surface)"
        stroke="var(--color-ink-border)"
        strokeWidth="1.4"
        strokeDasharray="3 2.5"
      />
      <g className="bfn-badge-spark">
        <path
          d="M46 9 L47.5 12.5 L51 14 L47.5 15.5 L46 19 L44.5 15.5 L41 14 L44.5 12.5 Z"
          fill="var(--note-lime)"
          stroke="var(--color-ink-on-sticker)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>
      <text
        x="28"
        y="24"
        textAnchor="middle"
        fill="var(--color-ink-muted)"
        fontSize="8"
        fontWeight="800"
        fontFamily="var(--font-mono)"
      >
        LVL
      </text>
      <text
        x="28"
        y="37"
        textAnchor="middle"
        fill="var(--color-ink)"
        fontSize="16"
        fontWeight="800"
        fontFamily="var(--font-display)"
      >
        {level}
      </text>
    </svg>
  );
}
