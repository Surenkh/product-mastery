import { useId } from 'react';
import type { QuizArenaDoodleKind } from '../../types/course';

export type QuizArenaDoodleId = QuizArenaDoodleKind;

export interface QuizArenaDoodleProps {
  variant: QuizArenaDoodleId;
  className?: string;
  ariaLabel?: string;
}

const DEFAULT_ARIA_LABELS: Record<QuizArenaDoodleId, string> = {
  'operating-model': 'Hand-inked sketch comparing rigid factory gears against a glowing empowered trio compass.',
  competencies: 'Hand-inked four-point competency radar chart beside a magnifying glass with an observant eye.',
  'strategy-okr': 'Hand-inked North Star beside a rising OKR confidence bar chart moving from 5 to 8.',
  'problem-space': 'Hand-inked split notebook comparing a magnifying glass over a user need cloud against a solution blueprint gear.',
  'value-prop': 'Hand-inked Importance versus Satisfaction scatter matrix highlighting the top-left opportunity sweet-spot star.',
  interviews: 'Hand-inked customer discovery doodle with two conversation bubbles, a cassette tape recorder, and a crossed-out pitch megaphone.',
  'stage-ladder': 'Hand-inked escalating cards from Startup to Growth to Enterprise crowned by a pulsing compass beacon.',
  'confidence-gate': 'Hand-inked 0 to 100 percent confidence gauge with an animated needle swinging past the 80 percent green Delivery Gate pin beside a stamped date tag.',
  'death-spiral-loop': 'Hand-inked circular Discover and Validate loop with an orbiting dot beside a crossed-out straight crash arrow.',
  'maslow-preconditions': 'Hand-inked layered 85, 70, 50, 40, and 10 percent partial-satisfaction staircase guarded by a pulsing Fairness and Safety shield.',
  'kano-drift-clock': 'Hand-inked ticking clock beside a sweeping curve sliding a gold Delighter star downward into Must-Have expectations.',
  'misbehavior-radar': 'Hand-inked sweeping sonar radar lighting up an off-label user signal spark beside a 3 of 3 Left and Right match checklist.',
  'waterfall-vs-loop': 'Hand-inked Waterfall staircase landing late beside a continuous cycling Dual-Track discovery loop.',
  'trio-sketch-bridge': 'Hand-inked Product, Design, and Engineering trio nodes co-sketching live across one shared wireframe pad.',
  'roadmap-wean-scale': 'Hand-inked balance beam weighing a rigid Q3 feature date brick against paired outcome and guardrail sticky notes.',
  'six-role-map': 'Hand-inked six-role enterprise buying web showing End User, Influencer, Recommender, Decision Maker, Economic Buyer, and Saboteur.',
  'opportunity-lens': 'Hand-inked Opportunity Assessment sheet with an animated magnifying lens highlighting Value Risk #1 before solution canvas boxes.',
  'benefit-ladder': 'Hand-inked Benefit Ladder climbing from a surface feature request up through functional outcomes to a deeper user goal.',
  'hiring-scorecard': 'Hand-inked Product Manager hiring scorecard comparing passive domain pedigree against high-curiosity discovery hustle.',
  'gulf-iceberg': 'Hand-inked UX Design Iceberg separating surface visual polish above the waterline from interaction, information architecture, and conceptual models below.',
  'trunk-error-shield': 'Hand-inked scannable Trunk Test wireframe beside a protective error-prevention and Undo shield.',
  'hook-ethics-loop': 'Hand-inked four-phase Trigger, Action, Variable Reward, and Investment cycle centered on an ethical Facilitator check.',
};

/**
 * Nineteen theme-aware animated hand-inked notebook doodles (`184x92`) for Quiz Arena & Pillar 2 cards.
 */
export function QuizArenaDoodle({ variant, className, ariaLabel }: QuizArenaDoodleProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `bfn-doodle-grid-${uid}`;
  const clipId = `bfn-doodle-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 184 92"
      role="img"
      aria-label={ariaLabel ?? DEFAULT_ARIA_LABELS[variant]}
      className={className ? `bfn-doodle-svg ${className}` : 'bfn-doodle-svg'}
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <title>{DEFAULT_ARIA_LABELS[variant]}</title>

      <defs>
        <pattern id={gridId} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M 12 0 L 0 0 0 12" fill="none" stroke="var(--color-graph-line)" strokeWidth="0.9" />
        </pattern>
        <clipPath id={clipId}>
          <rect x="2" y="2" width="180" height="88" rx="9" />
        </clipPath>
      </defs>

      <rect x="2" y="2" width="180" height="88" rx="9" fill="var(--color-stage-bg)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
      <rect x="2" y="2" width="180" height="88" rx="9" fill={`url(#${gridId})`} clipPath={`url(#${clipId})`} />

      {variant === 'operating-model' && (
        <g>
          <rect x="10" y="9" width="52" height="15" rx="4" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="36" y="19.2" textAnchor="middle" fill="var(--color-ink-secondary)" fontFamily="var(--font-mono)" fontSize="7.2" fontWeight="700">
            FACTORY
          </text>

          <g transform="translate(34 51)">
            <g className="bfn-qd-gear-cw">
              <circle cx="0" cy="0" r="15" fill="none" stroke="var(--color-ink-border)" strokeWidth="4.2" strokeDasharray="4.5 3.35" />
              <circle cx="0" cy="0" r="12.5" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
              <circle cx="0" cy="0" r="4.5" fill="var(--color-stage-bg)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
            </g>
          </g>
          <g transform="translate(59 64)">
            <g className="bfn-qd-gear-ccw">
              <circle cx="0" cy="0" r="10.5" fill="none" stroke="var(--color-ink-border)" strokeWidth="3.6" strokeDasharray="3.8 2.8" />
              <circle cx="0" cy="0" r="8.5" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.7" />
              <circle cx="0" cy="0" r="3" fill="var(--color-stage-bg)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
            </g>
          </g>

          <line x1="92" y1="10" x2="92" y2="82" stroke="var(--color-ink-muted)" strokeWidth="1.3" strokeDasharray="3 3" />
          <rect x="80" y="38" width="24" height="16" rx="8" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="92" y="48.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7.8" fontWeight="700">
            VS
          </text>

          <rect x="136" y="9" width="38" height="15" rx="4" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="155" y="19.2" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7.4" fontWeight="700">
            TRIO
          </text>

          <circle cx="139" cy="54" r="24" fill="var(--note-lime)" opacity="0.34" className="bfn-qd-pulse" />
          <circle cx="139" cy="54" r="24" fill="none" stroke="var(--p1-main)" strokeWidth="1.3" strokeDasharray="3 3" />

          <circle cx="141" cy="56" r="17" fill="var(--color-ink-shadow)" />
          <circle cx="139" cy="54" r="17" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.9" />
          <g className="bfn-qd-needle">
            <polygon points="149,44 142,57 136,51" fill="var(--p1-main)" stroke="var(--color-ink-border)" strokeWidth="1.3" strokeLinejoin="round" />
            <polygon points="129,64 136,51 142,57" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.3" strokeLinejoin="round" />
            <circle cx="139" cy="54" r="2.6" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          </g>

          <circle cx="139" cy="31" r="4.5" fill="var(--p1-main)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <circle cx="118" cy="67" r="4.5" fill="var(--p3-main)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <circle cx="160" cy="67" r="4.5" fill="var(--p5-main)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
        </g>
      )}

      {variant === 'competencies' && (
        <g>
          <g transform="translate(58 47)">
            <polygon points="0,-25 25,0 0,25 -25,0" fill="var(--color-surface)" stroke="var(--color-ink-muted)" strokeWidth="1.3" strokeDasharray="3 2" />
            <polygon points="0,-13 13,0 0,13 -13,0" fill="none" stroke="var(--color-ink-muted)" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="0" y1="-25" x2="0" y2="25" stroke="var(--color-ink-muted)" strokeWidth="1.1" />
            <line x1="-25" y1="0" x2="25" y2="0" stroke="var(--color-ink-muted)" strokeWidth="1.1" />
            <polygon points="0,-22 19,0 0,18 -21,0" fill="var(--p2-tint)" stroke="var(--p2-main)" strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="0" cy="-22" r="3.4" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
            <circle cx="19" cy="0" r="3.4" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
            <circle cx="0" cy="18" r="3.4" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
            <circle cx="-21" cy="0" r="3.4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          </g>

          <text x="58" y="15" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">USER</text>
          <text x="58" y="84" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">DATA</text>
          <text x="20" y="49.5" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">BIZ</text>
          <text x="97" y="49.5" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">TECH</text>

          <g className="bfn-qd-float">
            <line x1="154" y1="56" x2="170" y2="75" stroke="var(--color-ink-shadow)" strokeWidth="8.5" strokeLinecap="round" />
            <line x1="152" y1="54" x2="168" y2="73" stroke="var(--color-ink-border)" strokeWidth="8.5" strokeLinecap="round" />
            <line x1="152" y1="54" x2="168" y2="73" stroke="var(--p5-main)" strokeWidth="4.6" strokeLinecap="round" />

            <circle cx="141.5" cy="40.5" r="20" fill="var(--color-ink-shadow)" />
            <circle cx="139" cy="38" r="20" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="2" />
            <circle cx="139" cy="38" r="15.5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" />

            <path d="M 127 38 Q 139 27 151 38 Q 139 49 127 38 Z" fill="var(--p2-tint-soft)" stroke="var(--color-ink-border)" strokeWidth="1.7" strokeLinejoin="round" />
            <circle cx="139" cy="38" r="5" fill="var(--p2-main)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
            <circle cx="139" cy="38" r="2.2" fill="var(--color-ink-border)" />
            <circle cx="140.8" cy="36.2" r="1.2" fill="var(--color-surface)" />
          </g>
        </g>
      )}

      {variant === 'strategy-okr' && (
        <g>
          <circle cx="44" cy="40" r="22" fill="var(--note-yellow)" opacity="0.34" className="bfn-qd-pulse" />
          <path d="M 28 24 L 33 29 M 60 24 L 55 29 M 28 56 L 33 51 M 60 56 L 55 51" stroke="var(--p4-main)" strokeWidth="1.6" strokeLinecap="round" />
          <g className="bfn-qd-twinkle">
            <path d="M 46.5 21.5 L 51 36.5 L 66 41 L 51 45.5 L 46.5 60.5 L 42 45.5 L 27 41 L 42 36.5 Z" fill="var(--color-ink-shadow)" />
            <path d="M 44 19 L 48.5 34 L 63.5 38.5 L 48.5 43 L 44 58 L 39.5 43 L 24.5 38.5 L 39.5 34 Z" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="44" cy="38.5" r="3" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          </g>

          <rect x="13" y="68" width="64" height="15" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="45" y="78.2" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">
            NORTH STAR
          </text>

          <rect x="86" y="9" width="86" height="16" rx="4" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="129" y="19.8" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7.3" fontWeight="700">
            CONFIDENCE 5→8
          </text>

          {[
            { x: 94, h: 16, fill: 'var(--color-surface-container)', label: '5' },
            { x: 113, h: 24, fill: 'var(--note-sky)', label: '' },
            { x: 132, h: 33, fill: 'var(--note-gold)', label: '' },
            { x: 151, h: 43, fill: 'var(--note-lime)', label: '8' },
          ].map((bar) => (
            <g key={bar.x}>
              <rect x={bar.x + 2} y={76 - bar.h} width="13" height={bar.h} rx="3" fill="var(--color-ink-shadow)" />
              <rect x={bar.x} y={75 - bar.h} width="13" height={bar.h} rx="3" fill={bar.fill} stroke="var(--color-ink-border)" strokeWidth="1.6" />
              {bar.label && (
                <text x={bar.x + 6.5} y="85.5" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="7.8" fontWeight="700">
                  {bar.label}
                </text>
              )}
            </g>
          ))}

          <line x1="88" y1="75" x2="171" y2="75" stroke="var(--color-ink-border)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 98 51 Q 124 46 150 28" fill="none" stroke="var(--p1-main)" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M 144.5 27.5 L 151 27.5 L 149 33.5" fill="none" stroke="var(--p1-main)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {variant === 'problem-space' && (
        <g>
          <rect x="13" y="12" width="162" height="72" rx="6" fill="var(--color-ink-shadow)" />

          <rect x="10" y="9" width="81" height="72" rx="5" fill="var(--p2-tint-soft)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <text x="50.5" y="22" textAnchor="middle" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="7.4" fontWeight="700">
            PROBLEM
          </text>

          <path
            d="M 27 61 Q 20 61 20 54 Q 20 48 26 47 Q 28 38 38 38 Q 47 38 50 45 Q 58 45 58 53 Q 58 61 51 61 Z"
            fill="var(--color-surface)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="39" cy="48" r="3.4" fill="var(--p2-main)" />
          <path d="M 33 58 C 33 53.5 45 53.5 45 58" fill="var(--p2-main)" />

          <g className="bfn-qd-float">
            <line x1="65" y1="59" x2="77" y2="71" stroke="var(--color-ink-border)" strokeWidth="4.4" strokeLinecap="round" />
            <circle cx="58" cy="52" r="10.5" fill="var(--note-yellow)" fillOpacity="0.68" stroke="var(--color-ink-border)" strokeWidth="1.9" />
            <path d="M 52.5 48 A 6.5 6.5 0 0 1 58 45" fill="none" stroke="var(--color-surface)" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          <rect x="91" y="9" width="81" height="72" rx="5" fill="var(--p5-tint-soft)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <line x1="101" y1="53" x2="162" y2="53" stroke="var(--p5-main)" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.45" />
          <line x1="131.5" y1="30" x2="131.5" y2="75" stroke="var(--p5-main)" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.45" />
          <text x="131.5" y="22" textAnchor="middle" fill="var(--p5-ink)" fontFamily="var(--font-mono)" fontSize="7.4" fontWeight="700">
            SOLUTION
          </text>

          <g transform="translate(131.5 53)">
            <g className="bfn-qd-gear-cw">
              <circle cx="0" cy="0" r="15.5" fill="none" stroke="var(--p5-main)" strokeWidth="4.4" strokeDasharray="4.6 3.5" />
              <circle cx="0" cy="0" r="12.5" fill="var(--p5-tint)" stroke="var(--p5-main)" strokeWidth="1.9" />
              <circle cx="0" cy="0" r="4.8" fill="var(--color-surface)" stroke="var(--p5-main)" strokeWidth="1.7" />
            </g>
          </g>

          <line x1="91" y1="9" x2="91" y2="81" stroke="var(--color-ink-border)" strokeWidth="2.2" />
        </g>
      )}

      {variant === 'value-prop' && (
        <g>
          <rect x="33" y="10" width="135" height="64" rx="5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
          <rect x="34" y="11" width="66.5" height="31" rx="4" fill="var(--note-yellow)" />
          <line x1="100.5" y1="10" x2="100.5" y2="74" stroke="var(--color-ink-muted)" strokeWidth="1.3" strokeDasharray="3 2" />
          <line x1="33" y1="42" x2="168" y2="42" stroke="var(--color-ink-muted)" strokeWidth="1.3" strokeDasharray="3 2" />

          <g className="bfn-qd-twinkle">
            <path
              d="M 54 15.5 L 56.6 22.2 L 63.6 22.8 L 58.2 27.4 L 59.8 34.4 L 54 30.8 L 48.2 34.4 L 49.8 27.4 L 44.4 22.8 L 51.4 22.2 Z"
              fill="var(--note-gold)"
              stroke="var(--color-ink-border)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </g>
          <text x="81" y="30.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-display)" fontSize="11.5" fontWeight="400">
            WIN!
          </text>

          <circle cx="118" cy="24" r="3.6" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="145" cy="20" r="3.6" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="136" cy="33" r="3.2" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="56" cy="58" r="3.4" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="80" cy="63" r="3.2" fill="var(--p3-tint)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="127" cy="56" r="3.5" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="152" cy="62" r="3.2" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.4" />

          <path d="M 33 74 L 33 8 M 29.5 12.5 L 33 8 L 36.5 12.5" fill="none" stroke="var(--color-ink-border)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 33 74 L 171 74 M 166.5 70.5 L 171 74 L 166.5 77.5" fill="none" stroke="var(--color-ink-border)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <text x="17" y="42" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700" transform="rotate(-90 17 42)">
            IMPORTANCE
          </text>
          <text x="102" y="85.5" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">
            SATISFACTION →
          </text>
        </g>
      )}

      {variant === 'interviews' && (
        <g>
          <path
            d="M 14 14 H 56 A 6 6 0 0 1 62 20 V 32 A 6 6 0 0 1 56 38 H 25 L 16 44 L 18 38 H 14 A 6 6 0 0 1 8 32 V 20 A 6 6 0 0 1 14 14 Z"
            fill="var(--note-sky)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <text x="35" y="29.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-display)" fontSize="11.5" fontWeight="400">
            WHY?
          </text>

          <path
            d="M 26 49 H 68 A 6 6 0 0 1 74 55 V 67 A 6 6 0 0 1 68 73 H 64 L 66 79 L 57 73 H 26 A 6 6 0 0 1 20 67 V 55 A 6 6 0 0 1 26 49 Z"
            fill="var(--note-lime)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <line x1="29" y1="58" x2="64" y2="58" stroke="var(--color-ink-on-sticker)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="29" y1="64.5" x2="54" y2="64.5" stroke="var(--color-ink-on-sticker)" strokeWidth="1.8" strokeLinecap="round" />

          <rect x="85" y="25" width="42" height="44" rx="6" fill="var(--color-ink-shadow)" />
          <rect x="82" y="22" width="42" height="44" rx="6" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <rect x="87.5" y="28" width="31" height="17" rx="3" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="96" cy="36.5" r="3.8" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <circle cx="110" cy="36.5" r="3.8" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <line x1="99.5" y1="36.5" x2="106.5" y2="36.5" stroke="var(--color-ink-border)" strokeWidth="1.2" />
          <line x1="88" y1="53" x2="105" y2="53" stroke="var(--color-ink-muted)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="88" y1="58" x2="105" y2="58" stroke="var(--color-ink-muted)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="116" cy="55.5" r="3.4" fill="var(--color-error)" stroke="var(--color-ink-border)" strokeWidth="1.2" className="bfn-qd-rec" />
          <text x="103" y="81" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">
            REC
          </text>

          <g transform="translate(153 45)">
            <path d="M -11 -4 L 7 -11 L 7 7 L -11 2 Z" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.7" strokeLinejoin="round" />
            <rect x="7" y="-12" width="4.5" height="20" rx="2" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
            <path d="M -8 2 L -5 12 L -1 11 L -3 2" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="0" cy="0" r="18" fill="none" stroke="var(--color-error)" strokeWidth="2.6" />
            <line x1="-12.5" y1="-12.5" x2="12.5" y2="12.5" stroke="var(--color-error)" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <text x="153" y="81" textAnchor="middle" fill="var(--color-error)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">
            NO PITCH
          </text>
        </g>
      )}

      {variant === 'stage-ladder' && (
        <g>
          {/* Top-Left Career Arc Badge */}
          <rect x="10" y="9" width="56" height="14" rx="4" fill="var(--p2-tint)" stroke="var(--p2-main)" strokeWidth="1.3" />
          <text x="38" y="18.6" textAnchor="middle" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            CAREER ARC
          </text>

          {/* Escalating Dashed Trajectory Arrow */}
          <path
            d="M 28 48 Q 66 28 108 16"
            fill="none"
            stroke="var(--p2-main)"
            strokeWidth="1.8"
            strokeDasharray="4 3"
            strokeLinecap="round"
            className="bfn-qd-dash-flow"
          />
          <path d="M 103 13.5 L 109 15.8 L 105.5 20.8" fill="none" stroke="var(--p2-main)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Step 1: Startup Card */}
          <g className="bfn-qd-step-1">
            <rect x="12.5" y="56.5" width="45" height="27" rx="5" fill="var(--color-ink-shadow)" />
            <rect x="10" y="54" width="45" height="27" rx="5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.7" />
            <text x="32.5" y="65" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.7" fontWeight="700">
              STARTUP
            </text>
            <text x="32.5" y="76" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-display)" fontSize="9.5" fontWeight="400">
              0→1
            </text>
          </g>

          {/* Step 2: Growth Card */}
          <g className="bfn-qd-step-2">
            <rect x="63.5" y="40.5" width="47" height="43" rx="5" fill="var(--color-ink-shadow)" />
            <rect x="61" y="38" width="47" height="43" rx="5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.7" />
            <text x="84.5" y="49.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
              GROWTH
            </text>
            <rect x="70" y="67" width="6" height="8" rx="1.5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.2" />
            <rect x="81" y="62" width="6" height="13" rx="1.5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.2" />
            <rect x="92" y="56" width="6" height="19" rx="1.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.2" />
          </g>

          {/* Step 3: Enterprise Card + Pulsing Compass Beacon */}
          <g className="bfn-qd-step-3">
            <rect x="116.5" y="24.5" width="59" height="59" rx="5" fill="var(--color-ink-shadow)" />
            <rect x="114" y="22" width="59" height="59" rx="5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
            <text x="143.5" y="34" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.3" fontWeight="700">
              ENTERPRISE
            </text>

            {/* Pulsing Beacon Ring */}
            <circle cx="143.5" cy="59" r="14.5" fill="none" stroke="var(--p1-main)" strokeWidth="1.6" className="bfn-qd-beacon-ring" />
            <circle cx="143.5" cy="59" r="11.5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.7" />
            <g className="bfn-qd-needle">
              <polygon points="150.5,52 145.5,61 141.5,57" fill="var(--p1-main)" stroke="var(--color-ink-border)" strokeWidth="1.1" strokeLinejoin="round" />
              <polygon points="136.5,66 141.5,57 145.5,61" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.1" strokeLinejoin="round" />
              <circle cx="143.5" cy="59" r="2" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.2" />
            </g>
          </g>
        </g>
      )}

      {variant === 'confidence-gate' && (
        <g>
          {/* Semi-Circular Confidence Gauge (cx=70, cy=66, r=41) */}
          <path d="M 29 66 A 41 41 0 0 1 70 25" fill="none" stroke="var(--color-surface-container)" strokeWidth="10.5" />
          <path d="M 70 25 A 41 41 0 0 1 103.2 41.9" fill="none" stroke="var(--note-gold)" strokeWidth="10.5" />
          <path d="M 103.2 41.9 A 41 41 0 0 1 111 66" fill="none" stroke="var(--note-lime)" strokeWidth="10.5" />
          {/* Hand-Inked Outer & Inner Gauge Borders */}
          <path d="M 23.8 66 A 46.2 46.2 0 0 1 116.2 66" fill="none" stroke="var(--color-ink-border)" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M 34.2 66 A 35.8 35.8 0 0 1 105.8 66" fill="none" stroke="var(--color-ink-border)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="23.8" y1="66" x2="34.2" y2="66" stroke="var(--color-ink-border)" strokeWidth="1.7" />
          <line x1="105.8" y1="66" x2="116.2" y2="66" stroke="var(--color-ink-border)" strokeWidth="1.7" />

          {/* Neutral Confidence Threshold Pin */}
          <line x1="99" y1="45" x2="112" y2="35.5" stroke="var(--p1-main)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="103.2" cy="41.9" r="4" fill="var(--p1-main)" stroke="var(--color-ink-border)" strokeWidth="1.4" className="bfn-qd-gate-glow" />
          <rect x="89" y="9" width="38" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="108" y="18.6" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            CONF %
          </text>

          {/* Scale Labels */}
          <text x="20" y="77.5" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            0%
          </text>
          <text x="70" y="83" textAnchor="middle" fill="var(--color-ink-secondary)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            CONFIDENCE
          </text>
          <text x="114" y="77.5" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            100%
          </text>

          {/* Exact-Pivot Animated Swinging Gauge Needle */}
          <g transform="translate(70 66)">
            <g className="bfn-qd-gauge-needle">
              <circle cx="0" cy="0" r="38" fill="transparent" />
              <polygon points="-2.6,0 0,-36 2.6,0" fill="var(--color-ink-border)" />
              <line x1="0" y1="-4" x2="0" y2="-33" stroke="var(--p1-main)" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="0" r="5.5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
            <circle cx="0" cy="0" r="2.2" fill="var(--p1-main)" />
          </g>

          {/* Right: Synchronized Stamped Date Tag */}
          <g transform="translate(152 46) rotate(-5.5)">
            <g className="bfn-qd-date-stamp">
              <rect x="-21" y="-19" width="46" height="42" rx="6" fill="var(--color-ink-shadow)" />
              <rect x="-23" y="-21" width="46" height="42" rx="6" fill="var(--color-surface)" stroke="var(--p1-main)" strokeWidth="2" />
              <path d="M -23 -15 A 6 6 0 0 1 -17 -21 H 17 A 6 6 0 0 1 23 -15 V -9 H -23 Z" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
              <text x="0" y="-12.4" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.3" fontWeight="700">
                SHIP BY
              </text>
              <text x="0" y="5" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-display)" fontSize="11.5" fontWeight="400">
                OCT 18
              </text>
              <text x="0" y="15.5" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6.2" fontWeight="700">
                TARGET
              </text>
            </g>
          </g>
        </g>
      )}

      {variant === 'death-spiral-loop' && (
        <g>
          {/* Left: Healthy Circular DISCOVER ⇄ VALIDATE Loop */}
          <circle cx="56" cy="46" r="23" fill="var(--p2-tint-soft)" stroke="var(--p2-main)" strokeWidth="2.3" />
          {/* Loop Direction Arrowheads */}
          <path d="M 29.5 49 L 33 43 L 36.5 49" fill="none" stroke="var(--p2-main)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 75.5 43 L 79 49 L 82.5 43" fill="none" stroke="var(--p2-main)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          <text x="56" y="51" textAnchor="middle" fill="var(--p2-ink)" fontFamily="var(--font-display)" fontSize="15.5" fontWeight="400">
            ⇄
          </text>

          {/* Exact-Center Orbiting Yellow Discovery Dot */}
          <g transform="translate(56 46)">
            <g className="bfn-qd-orbit">
              <circle cx="0" cy="0" r="28" fill="transparent" />
              <circle cx="0" cy="-23" r="4.6" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
            </g>
          </g>

          {/* Top & Bottom Cycle Pills */}
          <rect x="24" y="9" width="64" height="15" rx="7.5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="56" y="19.2" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7.2" fontWeight="700">
            DISCOVER
          </text>
          <rect x="24" y="68" width="64" height="15" rx="7.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="56" y="78.2" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7.2" fontWeight="700">
            VALIDATE
          </text>

          {/* Center Divider */}
          <line x1="112" y1="11" x2="112" y2="81" stroke="var(--color-ink-muted)" strokeWidth="1.3" strokeDasharray="3 3" />

          {/* Right: Crossed-Out Straight Crash Arrow */}
          <rect x="122" y="9" width="52" height="14" rx="4" fill="var(--color-error-soft)" stroke="var(--color-error)" strokeWidth="1.3" />
          <text x="148" y="18.6" textAnchor="middle" fill="var(--color-error)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            NO LOOP
          </text>

          {/* Straight Plunging Crash Arrow */}
          <line x1="126" y1="32" x2="165" y2="71" stroke="var(--color-ink-border)" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 156 71 L 166 72 L 165 62" fill="none" stroke="var(--color-ink-border)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Crash Impact Sparks */}
          <path d="M 168 76 L 173 78 M 162 77 L 160 82 M 170 67 L 175 66" stroke="var(--note-gold)" strokeWidth="1.8" strokeLinecap="round" />

          {/* Pulsing Red Prohibition Cross */}
          <g className="bfn-qd-rec">
            <line x1="132" y1="38" x2="163" y2="69" stroke="var(--color-error)" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="163" y1="38" x2="132" y2="69" stroke="var(--color-error)" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </g>
      )}

      {variant === 'maslow-preconditions' && (
        <g>
          {/* Layered 10 / 40 / 50 / 70 / 85 Partial-Satisfaction Staircase */}
          {[
            { y: 11, w: 32, pct: '10%', fill: 'var(--note-yellow)', stroke: 'var(--color-ink-border)', ink: 'var(--color-ink-on-sticker)', cls: 'bfn-qd-stair-5' },
            { y: 24.5, w: 50, pct: '40%', fill: 'var(--note-gold)', stroke: 'var(--color-ink-border)', ink: 'var(--color-ink-on-sticker)', cls: 'bfn-qd-stair-4' },
            { y: 38, w: 66, pct: '50%', fill: 'var(--note-sky)', stroke: 'var(--color-ink-border)', ink: 'var(--color-ink-on-sticker)', cls: 'bfn-qd-stair-3' },
            { y: 51.5, w: 84, pct: '70%', fill: 'var(--note-lime)', stroke: 'var(--color-ink-border)', ink: 'var(--color-ink-on-sticker)', cls: 'bfn-qd-stair-2' },
            { y: 65, w: 102, pct: '85%', fill: 'var(--p1-tint)', stroke: 'var(--p1-main)', ink: 'var(--p1-ink)', cls: 'bfn-qd-stair-1' },
          ].map((step) => (
            <g key={step.pct} className={step.cls}>
              <rect x="14" y={step.y + 1.5} width={step.w} height="11.5" rx="3" fill="var(--color-ink-shadow)" />
              <rect x="12" y={step.y} width={step.w} height="11.5" rx="3" fill={step.fill} stroke={step.stroke} strokeWidth="1.5" />
              <text x={12 + step.w / 2} y={step.y + 8.3} textAnchor="middle" fill={step.ink} fontFamily="var(--font-mono)" fontSize="6.9" fontWeight="700">
                {step.pct}
              </text>
            </g>
          ))}
          <text x="63" y="85.5" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            PARTIAL NEEDS
          </text>

          {/* Right: Pulsing Fairness / Safety Preconditions Shield */}
          <circle cx="149" cy="40" r="23" fill="var(--p2-tint)" className="bfn-qd-shield-pulse" />
          <circle cx="149" cy="40" r="22" fill="none" stroke="var(--p2-main)" strokeWidth="1.3" strokeDasharray="3 3" />

          {/* Shield Body */}
          <path d="M 151.5 22 L 168 27.5 V 41.5 C 168 51.5 159.5 57.5 151.5 61.5 C 143.5 57.5 135 51.5 135 41.5 V 27.5 Z" fill="var(--color-ink-shadow)" />
          <path
            d="M 149 19.5 L 165.5 25 V 39 C 165.5 49 157 55 149 59 C 141 55 132.5 49 132.5 39 V 25 Z"
            fill="var(--color-surface)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M 149 23.5 L 161.5 27.8 V 38.8 C 161.5 46.2 155 51 149 54.2 C 143 51 136.5 46.2 136.5 38.8 V 27.8 Z"
            fill="var(--note-sky)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          {/* Inner Fairness/Safety Check Emblem */}
          <path d="M 143 39.5 L 147.2 44 L 155.5 34.5" fill="none" stroke="var(--color-ink-on-sticker)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

          {/* Shield Caption Pill */}
          <rect x="121" y="68" width="56" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="149" y="77.6" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            FAIR · SAFE
          </text>
        </g>
      )}

      {variant === 'kano-drift-clock' && (
        <g>
          {/* Left: Ticking Hand-Inked Clock */}
          <circle cx="38.5" cy="44.5" r="21.5" fill="var(--color-ink-shadow)" />
          <circle cx="36" cy="42" r="21.5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.9" />
          {/* Cardinal Ticks */}
          <line x1="36" y1="24" x2="36" y2="27.5" stroke="var(--color-ink-border)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="54" y1="42" x2="50.5" y2="42" stroke="var(--color-ink-border)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="36" y1="60" x2="36" y2="56.5" stroke="var(--color-ink-border)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="18" y1="42" x2="21.5" y2="42" stroke="var(--color-ink-border)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Short Hour Hand */}
          <line x1="36" y1="42" x2="27.5" y2="36" stroke="var(--color-ink-border)" strokeWidth="2.4" strokeLinecap="round" />
          {/* Exact-Center Animated Ticking Hand */}
          <g transform="translate(36 42)">
            <g className="bfn-qd-clock-hand">
              <circle cx="0" cy="0" r="18" fill="transparent" />
              <line x1="0" y1="2" x2="0" y2="-15" stroke="var(--p3-main)" strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="0" r="2.8" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          </g>

          <rect x="14" y="70" width="44" height="14" rx="4" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="36" y="79.5" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            TIME →
          </text>

          {/* Right: Kano Drift Curve + Sliding Delighter Star */}
          <rect x="70" y="9" width="58" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="99" y="18.6" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.7" fontWeight="700">
            DELIGHTER
          </text>

          {/* Downward Sweeping Decay Curve */}
          <path
            d="M 85 31 Q 126 33 144 64"
            fill="none"
            stroke="var(--p3-main)"
            strokeWidth="2.2"
            strokeDasharray="4 3"
            strokeLinecap="round"
            className="bfn-qd-dash-flow"
          />
          <path d="M 139.5 59.5 L 144.5 65.5 L 148 58.5" fill="none" stroke="var(--p3-main)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Ghost Trail Dots Along Drift */}
          <circle cx="85" cy="31" r="2.6" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.1" opacity="0.55" />
          <circle cx="117" cy="40" r="2.4" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.1" opacity="0.55" />

          {/* Animated Sliding Gold Delighter Star */}
          <g transform="translate(85 31)">
            <g className="bfn-qd-kano-drift">
              <path
                d="M 0 -9.5 L 2.6 -3 L 9.5 -2.4 L 4.2 2 L 5.8 8.8 L 0 5.3 L -5.8 8.8 L -4.2 2 L -9.5 -2.4 L -2.6 -3 Z"
                fill="var(--note-gold)"
                stroke="var(--color-ink-border)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </g>
          </g>

          {/* Target Must-Have Pill */}
          <rect x="114" y="69" width="60" height="15" rx="4" fill="var(--p3-tint)" stroke="var(--p3-main)" strokeWidth="1.5" />
          <text x="144" y="79.2" textAnchor="middle" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            MUST-HAVE
          </text>
        </g>
      )}

      {variant === 'misbehavior-radar' && (
        <g>
          {/* Left: Sweeping Sonar Radar */}
          <circle cx="53.5" cy="51.5" r="30.5" fill="var(--color-ink-shadow)" />
          <circle cx="51" cy="49" r="30.5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.9" />
          <circle cx="51" cy="49" r="20.5" fill="none" stroke="var(--p6-main)" strokeWidth="1.1" opacity="0.45" />
          <circle cx="51" cy="49" r="10.5" fill="none" stroke="var(--p6-main)" strokeWidth="1.1" opacity="0.45" />
          <line x1="21" y1="49" x2="81" y2="49" stroke="var(--p6-main)" strokeWidth="0.9" opacity="0.35" />
          <line x1="51" y1="19" x2="51" y2="79" stroke="var(--p6-main)" strokeWidth="0.9" opacity="0.35" />

          {/* Exact-Center Animated Sweeping Sonar Arc */}
          <g transform="translate(51 49)">
            <g className="bfn-qd-sonar">
              <circle cx="0" cy="0" r="29" fill="transparent" />
              <path d="M 0 0 L 0 -28.5 A 28.5 28.5 0 0 1 24.7 -14.3 Z" fill="var(--p6-main)" opacity="0.28" />
              <line x1="0" y1="0" x2="24.7" y2="-14.3" stroke="var(--p6-main)" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            <circle cx="0" cy="0" r="2.6" fill="var(--p6-main)" stroke="var(--color-ink-border)" strokeWidth="1.2" />
          </g>

          {/* Off-Label User Spark Lit Up by Sonar */}
          <circle cx="67" cy="35" r="7.5" fill="none" stroke="var(--note-gold)" strokeWidth="1.6" className="bfn-qd-spark-ping" />
          <g className="bfn-qd-spark-glow">
            <path
              d="M 67 28 L 69 33 L 74 35 L 69 37 L 67 42 L 65 37 L 60 35 L 65 33 Z"
              fill="var(--note-yellow)"
              stroke="var(--color-ink-border)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>

          {/* Off-Label Signal Callout Sticker */}
          <rect x="52" y="7" width="40" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="72" y="16.6" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            SIGNAL
          </text>

          {/* Right: 3/3 Left/Right Match Checklist Card */}
          <rect x="99" y="13" width="75" height="70" rx="7" fill="var(--color-ink-shadow)" />
          <rect x="96" y="10" width="75" height="70" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.8" />

          <rect x="102" y="15" width="63" height="15" rx="4" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="133.5" y="25.2" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7.2" fontWeight="700">
            3/3 MATCH
          </text>

          {[
            { y: 37, cls: 'bfn-qd-match-1' },
            { y: 50, cls: 'bfn-qd-match-2' },
            { y: 63, cls: 'bfn-qd-match-3' },
          ].map((row) => (
            <g key={row.y}>
              <rect x="103" y={row.y} width="17" height="7.5" rx="2.5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.1" />
              <line x1="122" y1={row.y + 3.8} x2="133" y2={row.y + 3.8} stroke="var(--color-ink-muted)" strokeWidth="1.3" strokeDasharray="2.5 2" />
              <rect x="135" y={row.y} width="14" height="7.5" rx="2.5" fill="var(--note-gold)" stroke="var(--color-ink-border)" strokeWidth="1.1" />
              <path
                d={`M 154 ${row.y + 4} L 157.2 ${row.y + 7} L 163.5 ${row.y + 0.5}`}
                fill="none"
                stroke="var(--color-success)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={row.cls}
              />
            </g>
          ))}
          <text x="111.5" y="77.5" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6" fontWeight="700">L</text>
          <text x="142" y="77.5" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6" fontWeight="700">R</text>
        </g>
      )}

      {variant === 'waterfall-vs-loop' && (
        <g>
          {/* Left: Rigid Waterfall Staircase */}
          <rect x="10" y="9" width="60" height="14" rx="4" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="40" y="18.6" textAnchor="middle" fill="var(--color-ink-secondary)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">
            WATERFALL
          </text>
          <rect x="13" y="30" width="24" height="12" rx="3" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="25" y="38.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">SPEC</text>
          <rect x="29" y="45" width="24" height="12" rx="3" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="41" y="53.5" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">CODE</text>
          <rect x="46" y="60" width="28" height="14" rx="3" fill="var(--slab-blush-bg)" stroke="var(--color-error)" strokeWidth="1.5" />
          <text x="60" y="69.5" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">LATE!</text>

          <line x1="90" y1="10" x2="90" y2="82" stroke="var(--color-ink-muted)" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Right: Continuous Discovery Loop */}
          <rect x="104" y="9" width="68" height="14" rx="4" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="138" y="18.6" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">
            FAST LOOP
          </text>
          <circle cx="138" cy="54" r="21" fill="var(--color-surface)" stroke="var(--p1-main)" strokeWidth="2.4" strokeDasharray="5 3" className="bfn-qd-dash-flow" />
          <circle cx="138" cy="54" r="10.5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="138" y="56.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            LEARN
          </text>
          <g transform="translate(138 54)">
            <g className="bfn-qd-orbit">
              <circle cx="0" cy="-21" r="4.5" fill="var(--p1-main)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
            </g>
          </g>
        </g>
      )}

      {variant === 'trio-sketch-bridge' && (
        <g>
          {/* Central Co-Owned Prototype Pad */}
          <rect x="57" y="16" width="72" height="60" rx="7" fill="var(--color-ink-shadow)" />
          <rect x="54" y="13" width="72" height="60" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <rect x="61" y="20" width="58" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="90" y="29.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.6" fontWeight="700">
            HOLISTIC UX
          </text>
          <rect x="61" y="39" width="26" height="24" rx="4" fill="var(--p2-tint)" stroke="var(--p2-border)" strokeWidth="1.3" />
          <rect x="93" y="39" width="26" height="10" rx="3" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.2" className="bfn-qd-float" />
          <rect x="93" y="53" width="26" height="10" rx="3" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.2" />

          {/* Connecting Dashed Bridges */}
          <line x1="34" y1="31" x2="54" y2="39" stroke="var(--p1-main)" strokeWidth="2" strokeDasharray="4 2.5" className="bfn-qd-dash-flow" />
          <line x1="126" y1="39" x2="148" y2="31" stroke="var(--p3-main)" strokeWidth="2" strokeDasharray="4 2.5" className="bfn-qd-dash-flow" />
          <line x1="34" y1="64" x2="54" y2="56" stroke="var(--p5-main)" strokeWidth="2" strokeDasharray="4 2.5" className="bfn-qd-dash-flow" />

          {/* Trio Badges */}
          <circle cx="25" cy="27" r="12.5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.7" />
          <text x="25" y="29.8" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.6" fontWeight="700">PRD</text>

          <circle cx="159" cy="27" r="12.5" fill="var(--note-pink, var(--marker-pink))" stroke="var(--color-ink-border)" strokeWidth="1.7" className="bfn-qd-pulse" />
          <text x="159" y="29.8" textAnchor="middle" fill="#14181d" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">UX</text>

          <circle cx="25" cy="66" r="12.5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.7" />
          <text x="25" y="68.8" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">ENG</text>
        </g>
      )}

      {variant === 'roadmap-wean-scale' && (
        <g>
          {/* Fulcrum Base */}
          <polygon points="84,78 100,78 92,62" fill="var(--color-surface-container)" stroke="var(--color-ink-border)" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="68" y="78" width="48" height="6" rx="3" fill="var(--color-ink-border)" />

          {/* Tilting Scale Beam */}
          <g transform="translate(92 59)">
            <g className="bfn-qd-scale-beam">
              <line x1="-58" y1="0" x2="58" y2="0" stroke="var(--color-ink-border)" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="0" cy="0" r="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.5" />

              {/* Left Pan: Schedule Block */}
              <line x1="-46" y1="0" x2="-46" y2="-11" stroke="var(--color-ink-border)" strokeWidth="1.6" />
              <rect x="-71" y="-33" width="50" height="22" rx="4" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
              <text x="-46" y="-19.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.7" fontWeight="700">
                ROADMAP
              </text>

              {/* Right Pan: Goals & Metrics */}
              <line x1="46" y1="0" x2="46" y2="-11" stroke="var(--color-ink-border)" strokeWidth="1.6" />
              <rect x="20" y="-39" width="52" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
              <text x="46" y="-29.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.5" fontWeight="700">
                GOALS
              </text>
              <rect x="20" y="-23" width="52" height="13" rx="4" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
              <text x="46" y="-14" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
                METRICS
              </text>
            </g>
          </g>
        </g>
      )}

      {variant === 'six-role-map' && (
        <g>
          {/* Dashed Influence Links */}
          <line x1="36" y1="24" x2="92" y2="24" stroke="var(--p2-main)" strokeWidth="1.7" strokeDasharray="3.5 2.5" className="bfn-qd-dash-flow" />
          <line x1="92" y1="24" x2="148" y2="24" stroke="var(--p2-main)" strokeWidth="1.7" strokeDasharray="3.5 2.5" className="bfn-qd-dash-flow" />
          <line x1="36" y1="24" x2="36" y2="66" stroke="var(--color-ink-muted)" strokeWidth="1.3" />
          <line x1="148" y1="24" x2="148" y2="66" stroke="var(--color-error)" strokeWidth="1.5" strokeDasharray="2.5 2" />
          <line x1="36" y1="66" x2="92" y2="66" stroke="var(--color-ink-muted)" strokeWidth="1.3" />
          <line x1="92" y1="66" x2="148" y2="66" stroke="var(--color-error)" strokeWidth="1.5" strokeDasharray="2.5 2" />

          {/* Top Row: User -> Rec -> Econ Buyer */}
          <rect x="14" y="13" width="44" height="22" rx="5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="36" y="26.8" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">USER</text>

          <rect x="70" y="13" width="44" height="22" rx="5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="92" y="26.8" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">RECC</text>

          <rect x="126" y="13" width="46" height="22" rx="5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
          <text x="149" y="26.8" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="7" fontWeight="700">ECON $</text>

          {/* Bottom Row: Influencer -> Decision Maker -> Saboteur */}
          <rect x="14" y="55" width="44" height="22" rx="5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="36" y="68.8" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">INFL</text>

          <rect x="70" y="55" width="44" height="22" rx="5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="92" y="68.8" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">DECIDE</text>

          <rect x="126" y="55" width="46" height="22" rx="5" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="149" y="68.8" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">ROLE 6</text>
        </g>
      )}

      {variant === 'opportunity-lens' && (
        <g>
          {/* Opportunity Brief Card */}
          <rect x="17" y="13" width="96" height="70" rx="7" fill="var(--color-ink-shadow)" />
          <rect x="14" y="10" width="96" height="70" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <rect x="21" y="17" width="82" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="62" y="26.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.6" fontWeight="700">
            DISCOVERY DOC
          </text>
          <rect x="21" y="36" width="82" height="16" rx="4" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="62" y="46.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.5" fontWeight="700">
            HYPOTHESIS #1
          </text>
          <rect x="21" y="57" width="60" height="7" rx="3" fill="var(--color-surface-sunk)" stroke="var(--color-border-card)" strokeWidth="1" />
          <rect x="21" y="68" width="46" height="6" rx="3" fill="var(--color-surface-sunk)" stroke="var(--color-border-card)" strokeWidth="1" />

          {/* Sweeping Hand-Inked Magnifying Lens */}
          <g transform="translate(142 46)">
            <g className="bfn-qd-lens-sweep">
              <line x1="11" y1="11" x2="25" y2="25" stroke="var(--color-ink-border)" strokeWidth="4.2" strokeLinecap="round" />
              <circle cx="0" cy="0" r="17" fill="var(--p2-tint)" stroke="var(--color-ink-border)" strokeWidth="2.3" />
              <path d="M -8 -6 Q -2 -11, 5 -6" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
            </g>
          </g>
        </g>
      )}
      {variant === 'benefit-ladder' && (
        <g>
          {/* Ladder Rails */}
          <line x1="36" y1="12" x2="36" y2="82" stroke="var(--color-ink-border)" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="148" y1="12" x2="148" y2="82" stroke="var(--color-ink-border)" strokeWidth="2.4" strokeLinecap="round" />
          {/* Three Neutral Ladder Rungs */}
          <rect x="44" y="64" width="96" height="15" rx="4" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="92" y="74.2" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            RUNG 1 · FEATURE
          </text>
          <rect x="44" y="40" width="96" height="15" rx="4" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <text x="92" y="50.2" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            RUNG 2 · BENEFIT
          </text>
          <rect x="44" y="16" width="96" height="15" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
          <text x="92" y="26.2" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.8" fontWeight="700">
            RUNG 3 · ROOT NEED
          </text>
        </g>
      )}

      {variant === 'hiring-scorecard' && (
        <g>
          {/* Left Card: Candidate A */}
          <rect x="14" y="14" width="72" height="66" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
          <rect x="20" y="20" width="60" height="13" rx="3.5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.2" />
          <text x="50" y="29" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            CANDIDATE A
          </text>
          <rect x="22" y="40" width="44" height="6" rx="2.5" fill="var(--color-surface-sunk)" />
          <rect x="22" y="51" width="36" height="6" rx="2.5" fill="var(--color-surface-sunk)" />
          <rect x="22" y="62" width="50" height="6" rx="2.5" fill="var(--color-surface-sunk)" />

          {/* Right Card: Candidate B */}
          <rect x="101" y="15" width="72" height="66" rx="7" fill="var(--color-ink-shadow)" />
          <rect x="98" y="12" width="72" height="66" rx="7" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <rect x="104" y="18" width="60" height="13" rx="3.5" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.3" />
          <text x="134" y="27" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            CANDIDATE B
          </text>
          <rect x="106" y="38" width="48" height="6" rx="2.5" fill="var(--color-surface-sunk)" />
          <rect x="106" y="49" width="40" height="6" rx="2.5" fill="var(--color-surface-sunk)" />
          <rect x="106" y="60" width="52" height="6" rx="2.5" fill="var(--color-surface-sunk)" />
        </g>
      )}

      {variant === 'gulf-iceberg' && (
        <g>
          {/* Waterline separating tip and deep layers */}
          <line x1="14" y1="40" x2="170" y2="40" stroke="var(--p2-main)" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Iceberg Tip (Visual UI) */}
          <polygon points="92,11 116,40 68,40" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Iceberg Submerged Mass (Interaction, IA, Conceptual) */}
          <polygon points="68,40 116,40 138,79 46,79" fill="var(--p3-tint)" stroke="var(--color-ink-border)" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="60" y1="53" x2="124" y2="53" stroke="var(--p3-main)" strokeWidth="1.2" opacity="0.7" />
          <line x1="53" y1="66" x2="131" y2="66" stroke="var(--p3-main)" strokeWidth="1.2" opacity="0.7" />
          <text x="92" y="34" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            UI TIP
          </text>
          <text x="92" y="49" textAnchor="middle" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="6.2" fontWeight="700">
            INTERACTION
          </text>
          <text x="92" y="62" textAnchor="middle" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="6.2" fontWeight="700">
            INFO ARCH
          </text>
          <text x="92" y="75" textAnchor="middle" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="6.2" fontWeight="700">
            CONCEPTUAL
          </text>
        </g>
      )}

      {variant === 'trunk-error-shield' && (
        <g>
          {/* Left: Miniature Scannable Page with Trunk Test Markers */}
          <rect x="16" y="14" width="76" height="64" rx="6" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
          <rect x="22" y="20" width="22" height="9" rx="2.5" fill="var(--p3-main)" />
          <rect x="48" y="20" width="38" height="9" rx="2.5" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1" />
          <rect x="22" y="35" width="44" height="7" rx="2" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1" />
          <rect x="22" y="47" width="64" height="5" rx="2" fill="var(--color-surface-sunk)" />
          <rect x="22" y="56" width="52" height="5" rx="2" fill="var(--color-surface-sunk)" />
          <text x="54" y="73" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="6.2" fontWeight="700">
            TRUNK TEST
          </text>
          {/* Right: Error Prevention & Undo Shield */}
          <path
            d="M 136 16 L 160 23 V 43 C 160 57 148 66 136 72 C 124 66 112 57 112 43 V 23 Z"
            fill="var(--p3-tint)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M 127 42 A 10 10 0 1 1 139 51" fill="none" stroke="var(--p3-main)" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="122,42 129,37 129,47" fill="var(--p3-main)" />
          <text x="136" y="83" textAnchor="middle" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="6.2" fontWeight="700">
            UNDO · GUARD
          </text>
        </g>
      )}

      {variant === 'hook-ethics-loop' && (
        <g>
          {/* Four-Phase Ethical Hook Cycle */}
          <circle cx="92" cy="46" r="24" fill="none" stroke="var(--p3-main)" strokeWidth="2.2" strokeDasharray="5 3" className="bfn-qd-dash-flow" />
          <rect x="66" y="10" width="52" height="14" rx="4" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="92" y="19.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            TRIGGER
          </text>
          <rect x="118" y="39" width="50" height="14" rx="4" fill="var(--note-sky)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="143" y="48.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            ACTION
          </text>
          <rect x="66" y="68" width="52" height="14" rx="4" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.4" />
          <text x="92" y="77.5" textAnchor="middle" fill="var(--color-ink-on-sticker)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            REWARD
          </text>
          <rect x="16" y="39" width="50" height="14" rx="4" fill="var(--p3-tint)" stroke="var(--p3-main)" strokeWidth="1.4" />
          <text x="41" y="48.5" textAnchor="middle" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="6.4" fontWeight="700">
            INVEST
          </text>
          <circle cx="92" cy="46" r="10" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
          <path d="M 88 46 L 91 49 L 97 42.5" fill="none" stroke="var(--p1-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
}
