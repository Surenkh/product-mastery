export type ArtifactCornerDoodleId =
  | 'quadrant-board'
  | 'comparison-table'
  | 'checklist-audit'
  | 'decision-memo'
  | 'interview-script'
  | 'matrix-score';

export interface ArtifactCornerDoodleProps {
  variant: ArtifactCornerDoodleId;
  className?: string;
  ariaLabel?: string;
}

const DEFAULT_ARTIFACT_LABELS: Record<ArtifactCornerDoodleId, string> = {
  'quadrant-board': 'Miniature four-quadrant team commitments whiteboard sticker.',
  'comparison-table': 'Miniature side-by-side comparison ledger sticker.',
  'checklist-audit': 'Miniature pre-flight checklist audit clipboard sticker.',
  'decision-memo': 'Miniature one-page product decision memo with a green Go stamp.',
  'interview-script': 'Miniature customer interview guide notebook with a Why speech bubble.',
  'matrix-score': 'Miniature opportunity scoring matrix sticker with a #1 winner star.',
};

/**
 * Compact hand-inked stationery corner stickers (`96x72`) for the Practical Example modal header.
 */
export function ArtifactCornerDoodle({ variant, className, ariaLabel }: ArtifactCornerDoodleProps) {
  return (
    <svg
      viewBox="0 0 96 72"
      role="img"
      aria-label={ariaLabel ?? DEFAULT_ARTIFACT_LABELS[variant]}
      className={className ? `bfn-artifact-doodle ${className}` : 'bfn-artifact-doodle'}
      style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
    >
      <title>{DEFAULT_ARTIFACT_LABELS[variant]}</title>

      {variant === 'quadrant-board' && (
        <g>
          <rect x="11" y="13" width="76" height="52" rx="7" fill="var(--color-ink-shadow)" />
          <rect x="8" y="10" width="76" height="52" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
          <rect x="14" y="16" width="30" height="18" rx="3" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="29" y="28" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7.5" fontWeight="700">OKR</text>

          <rect x="48" y="16" width="30" height="18" rx="3" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <line x1="53" y1="22.5" x2="73" y2="22.5" stroke="var(--color-ink-on-sticker)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="53" y1="28" x2="67" y2="28" stroke="var(--color-ink-on-sticker)" strokeWidth="1.6" strokeLinecap="round" />

          <rect x="14" y="38" width="30" height="18" rx="3" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <circle cx="22" cy="47" r="2.8" fill="var(--p1-main)" stroke="var(--color-ink-border)" strokeWidth="1" />
          <circle cx="29.5" cy="47" r="2.8" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1" />
          <circle cx="37" cy="47" r="2.8" fill="var(--color-error)" stroke="var(--color-ink-border)" strokeWidth="1" />

          <rect x="48" y="38" width="30" height="18" rx="3" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <line x1="53" y1="44.5" x2="73" y2="44.5" stroke="var(--color-ink-muted)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="53" y1="50" x2="68" y2="50" stroke="var(--color-ink-muted)" strokeWidth="1.6" strokeLinecap="round" />

          <circle cx="46" cy="9" r="4.5" fill="var(--marker-pink)" stroke="var(--color-ink-border)" strokeWidth="1.7" />
        </g>
      )}

      {variant === 'comparison-table' && (
        <g>
          <rect x="10" y="13" width="76" height="52" rx="7" fill="var(--color-ink-shadow)" />
          <rect x="7" y="10" width="76" height="52" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
          <path d="M 7 17 A 7 7 0 0 1 14 10 H 45 V 24 H 7 Z" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
          <path d="M 45 10 H 76 A 7 7 0 0 1 83 17 V 24 H 45 Z" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
          <line x1="45" y1="10" x2="45" y2="62" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <line x1="7" y1="36.5" x2="83" y2="36.5" stroke="var(--color-ruled-line)" strokeWidth="1.3" />
          <line x1="7" y1="49" x2="83" y2="49" stroke="var(--color-ruled-line)" strokeWidth="1.3" />

          {[30.5, 43, 55.5].map((y) => (
            <g key={`x-${y}`}>
              <path d={`M 14 ${y - 2.5} L 19 ${y + 2.5} M 19 ${y - 2.5} L 14 ${y + 2.5}`} stroke="var(--color-error)" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="24" y1={y} x2="39" y2={y} stroke="var(--color-ink-muted)" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ))}

          {[30.5, 43, 55.5].map((y) => (
            <g key={`c-${y}`}>
              <path d={`M 51 ${y} L 53.8 ${y + 2.6} L 58.2 ${y - 2.6}`} fill="none" stroke="var(--color-success)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="63" y1={y} x2="77" y2={y} stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          ))}

          <path d="M 86 4 L 87.6 8.5 L 92 10 L 87.6 11.5 L 86 16 L 84.4 11.5 L 80 10 L 84.4 8.5 Z" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.3" strokeLinejoin="round" />
        </g>
      )}

      {variant === 'checklist-audit' && (
        <g>
          <rect x="17" y="13" width="56" height="53" rx="6" fill="var(--color-ink-shadow)" />
          <rect x="14" y="10" width="56" height="53" rx="6" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
          <rect x="30" y="5" width="24" height="10" rx="3" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.8" />

          <rect x="21" y="22" width="10" height="10" rx="2.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <path d="M 23.3 27 L 25.3 29.2 L 28.8 24.8" fill="none" stroke="var(--color-ink-on-sticker)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="36" y1="27" x2="62" y2="27" stroke="var(--color-graphite)" strokeWidth="2" strokeLinecap="round" />

          <rect x="21" y="36" width="10" height="10" rx="2.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <path d="M 23.3 41 L 25.3 43.2 L 28.8 38.8" fill="none" stroke="var(--color-ink-on-sticker)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="36" y1="41" x2="58" y2="41" stroke="var(--color-graphite)" strokeWidth="2" strokeLinecap="round" />

          <rect x="21" y="50" width="10" height="10" rx="2.5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <line x1="36" y1="55" x2="60" y2="55" stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="round" />

          <g transform="translate(76 46) rotate(32)">
            <rect x="-3.5" y="-17" width="7" height="6" rx="1.5" fill="var(--marker-pink)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
            <rect x="-3.5" y="-11" width="7" height="23" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
            <polygon points="-3.5,12 3.5,12 0,20" fill="var(--note-cream)" stroke="var(--color-ink-border)" strokeWidth="1.5" strokeLinejoin="round" />
            <polygon points="-1.2,17 1.2,17 0,20" fill="var(--color-ink-border)" />
          </g>
        </g>
      )}

      {variant === 'decision-memo' && (
        <g>
          <path d="M 16 10 H 56 L 68 22 V 66 H 16 Z" fill="var(--color-ink-shadow)" />
          <path d="M 13 7 H 53 L 65 19 V 63 H 13 Z" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 53 7 V 19 H 65 Z" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.7" strokeLinejoin="round" />

          <rect x="20" y="16" width="27" height="7" rx="2" fill="var(--note-yellow)" />
          <line x1="20" y1="30" x2="56" y2="30" stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="38" x2="52" y2="38" stroke="var(--color-ink-secondary)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="20" y1="46" x2="46" y2="46" stroke="var(--color-ink-secondary)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="20" y1="54" x2="42" y2="54" stroke="var(--color-ink-muted)" strokeWidth="1.6" strokeLinecap="round" />

          <g transform="translate(70 49) rotate(-10)">
            <circle cx="2" cy="2" r="14.5" fill="var(--color-ink-shadow)" />
            <circle cx="0" cy="0" r="14.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="2" />
            <circle cx="0" cy="0" r="11" fill="none" stroke="var(--color-ink-on-sticker)" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="0" y="4.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-display)" fontSize="13" fontWeight="400">
              GO!
            </text>
          </g>
        </g>
      )}

      {variant === 'interview-script' && (
        <g>
          <rect x="11" y="18" width="54" height="48" rx="6" fill="var(--color-ink-shadow)" />
          <rect x="8" y="15" width="54" height="48" rx="6" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
          <line x1="18" y1="16" x2="18" y2="62" stroke="var(--color-margin-pink)" strokeWidth="1.5" />
          <circle cx="24" cy="28" r="2.4" fill="var(--p2-main)" />
          <line x1="30" y1="28" x2="53" y2="28" stroke="var(--color-ink)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="40" r="2.4" fill="var(--p2-main)" />
          <line x1="30" y1="40" x2="51" y2="40" stroke="var(--color-ink-secondary)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="52" r="2.4" fill="var(--p2-main)" />
          <line x1="30" y1="52" x2="46" y2="52" stroke="var(--color-ink-secondary)" strokeWidth="1.8" strokeLinecap="round" />

          <path d="M 52 9 H 86 A 5 5 0 0 1 91 14 V 25 A 5 5 0 0 1 86 30 H 63 L 55 36 L 57 30 H 52 A 5 5 0 0 1 47 25 V 14 A 5 5 0 0 1 52 9 Z" fill="var(--color-ink-shadow)" />
          <path d="M 49 6 H 83 A 5 5 0 0 1 88 11 V 22 A 5 5 0 0 1 83 27 H 60 L 52 33 L 54 27 H 49 A 5 5 0 0 1 44 22 V 11 A 5 5 0 0 1 49 6 Z" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.8" strokeLinejoin="round" />
          <text x="66" y="20" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-display)" fontSize="11" fontWeight="400">
            WHY?
          </text>

          <circle cx="74" cy="52" r="4.5" fill="var(--color-error)" stroke="var(--color-ink-border)" strokeWidth="1.5" className="bfn-qd-rec" />
          <path d="M 82 47 A 7 7 0 0 1 82 57 M 86 44 A 11 11 0 0 1 86 60" fill="none" stroke="var(--color-ink-border)" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}

      {variant === 'matrix-score' && (
        <g>
          <rect x="11" y="11" width="74" height="54" rx="7" fill="var(--color-ink-shadow)" />
          <rect x="8" y="8" width="74" height="54" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />

          <rect x="19" y="14" width="28" height="20" rx="3" fill="var(--note-yellow)" />
          <line x1="47" y1="14" x2="47" y2="54" stroke="var(--color-ink-muted)" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="19" y1="34" x2="75" y2="34" stroke="var(--color-ink-muted)" strokeWidth="1.2" strokeDasharray="3 2" />

          <path
            d="M 33 17 L 35 22 L 40.5 22.4 L 36.2 25.8 L 37.5 31 L 33 28.2 L 28.5 31 L 29.8 25.8 L 25.5 22.4 L 31 22 Z"
            fill="var(--note-gold)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.4"
            strokeLinejoin="round"
            className="bfn-qd-twinkle"
          />

          <circle cx="58" cy="24" r="3" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <circle cx="67" cy="20" r="2.6" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <circle cx="32" cy="44" r="2.8" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.3" />

          <path d="M 19 54 L 19 13 M 19 54 L 76 54" fill="none" stroke="var(--color-ink-border)" strokeWidth="1.9" strokeLinecap="round" />

          <rect x="63" y="47" width="26" height="17" rx="8.5" fill="var(--color-ink-shadow)" />
          <rect x="61" y="45" width="26" height="17" rx="8.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <text x="74" y="56.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="8.8" fontWeight="700">
            #1
          </text>
        </g>
      )}
    </svg>
  );
}
