import { useId } from 'react';

export interface LandingHeroNotebookSvgProps {
  className?: string;
}

/**
 * Iconic hand-inked "Big Fat Product Notebook" open spread resting on a graph-paper desk.
 * Left page: ruled lines, pink margin, yellow highlighted Dual-Track heading & sketch + taped sticky-gold note.
 * Right page: checked lime pencil boxes with strike-throughs + red-ink "MASTERED!" rubber stamp.
 * Spine: tucked graphite pencil + cute angled yellow highlighter pen + peeking Pillar index tabs.
 */
export function LandingHeroNotebookSvg({ className }: LandingHeroNotebookSvgProps) {
  const uid = useId().replace(/:/g, '');
  const deskGridId = `bfn-hero-grid-${uid}`;
  const leftClipId = `bfn-hero-left-${uid}`;
  const rightClipId = `bfn-hero-right-${uid}`;

  const ruledYs = [72, 92, 112, 132, 152, 172, 192, 212, 232, 252, 272, 292, 312];

  return (
    <svg
      viewBox="0 0 560 400"
      role="img"
      aria-label="Open hand-inked Big Fat Product Notebook spread on a graph-paper desk showing a highlighted Dual-Track discovery diagram, a taped book note from Inspired, checked lime playbook boxes, a red Mastered rubber stamp, and a pencil and yellow highlighter tucked beside the spine."
      className={className ? `bfn-hero-svg ${className}` : 'bfn-hero-svg'}
      style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
    >
      <title>Big Fat Product Notebook — Study Spread</title>

      <defs>
        <pattern id={deskGridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="var(--color-graph-line)"
            strokeWidth="1"
          />
        </pattern>
        <clipPath id={leftClipId}>
          <rect x="42" y="47" width="217" height="282" rx="6" />
        </clipPath>
        <clipPath id={rightClipId}>
          <rect x="265" y="47" width="217" height="282" rx="6" />
        </clipPath>
      </defs>

      {/* ─── Graph-Paper Desk Blotter ─── */}
      <rect
        x="14"
        y="16"
        width="536"
        height="374"
        rx="16"
        fill="var(--color-ink-shadow)"
      />
      <rect
        x="10"
        y="12"
        width="536"
        height="374"
        rx="16"
        fill="var(--color-stage-bg)"
        stroke="var(--color-ink-border)"
        strokeWidth="2.2"
      />
      <rect
        x="11"
        y="13"
        width="534"
        height="372"
        rx="15"
        fill={`url(#${deskGridId})`}
      />

      {/* Playful Desk Margin Sparkles */}
      <g className="bfn-hero-sparkle" aria-hidden="true">
        <path
          d="M 27 24 L 29.5 31.5 L 37 34 L 29.5 36.5 L 27 44 L 24.5 36.5 L 17 34 L 24.5 31.5 Z"
          fill="var(--note-yellow)"
          stroke="var(--color-ink-border)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>
      <g className="bfn-hero-sparkle bfn-hero-sparkle-delay" aria-hidden="true">
        <path
          d="M 526 30 L 528 35.5 L 533.5 37.5 L 528 39.5 L 526 45 L 524 39.5 L 518.5 37.5 L 524 35.5 Z"
          fill="var(--note-sky)"
          stroke="var(--color-ink-border)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>
      <circle
        cx="526"
        cy="362"
        r="5"
        fill="var(--note-lime)"
        stroke="var(--color-ink-border)"
        strokeWidth="1.6"
        aria-hidden="true"
      />

      {/* ─── Peeking Pillar Index Tabs (Right Edge of Book) ─── */}
      {[
        { y: 68, fill: 'var(--note-lime)', label: 'P1' },
        { y: 106, fill: 'var(--note-sky)', label: 'P2' },
        { y: 144, fill: 'var(--note-gold)', label: 'P3' },
        { y: 182, fill: 'var(--note-yellow)', label: 'P4' },
      ].map((tab) => (
        <g key={tab.label}>
          <rect
            x="490"
            y={tab.y + 3}
            width="40"
            height="28"
            rx="6"
            fill="var(--color-ink-shadow)"
          />
          <rect
            x="487"
            y={tab.y}
            width="40"
            height="28"
            rx="6"
            fill={tab.fill}
            stroke="var(--color-ink-border)"
            strokeWidth="2"
          />
          <text
            x="511"
            y={tab.y + 18}
            textAnchor="middle"
            fill="var(--color-ink-on-sticker)"
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="700"
          >
            {tab.label}
          </text>
        </g>
      ))}

      {/* ─── Hardcover Notebook Backing ─── */}
      <rect
        x="34"
        y="50"
        width="468"
        height="300"
        rx="14"
        fill="var(--color-ink-shadow)"
      />
      <rect
        x="28"
        y="44"
        width="468"
        height="300"
        rx="14"
        fill="var(--p1-main)"
        stroke="var(--color-ink-border)"
        strokeWidth="2.5"
      />

      {/* Bottom Ribbon Bookmark Peeking Below Spine */}
      <path
        d="M 254 328 L 270 328 L 270 368 L 262 359 L 254 368 Z"
        fill="var(--marker-pink)"
        stroke="var(--color-ink-border)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Stacked Thick Page Edges ("Big Fat" Depth) */}
      <rect
        x="36"
        y="51"
        width="224"
        height="285"
        rx="6"
        fill="var(--color-surface-container)"
        stroke="var(--color-ink-border)"
        strokeWidth="2"
      />
      <rect
        x="264"
        y="51"
        width="224"
        height="285"
        rx="6"
        fill="var(--color-surface-container)"
        stroke="var(--color-ink-border)"
        strokeWidth="2"
      />
      <line x1="39" y1="56" x2="39" y2="331" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.6" />
      <line x1="485" y1="56" x2="485" y2="331" stroke="var(--color-ink-muted)" strokeWidth="1" opacity="0.6" />

      {/* ─── LEFT OPEN PAGE ─── */}
      <rect
        x="42"
        y="47"
        width="217"
        height="282"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--color-ink-border)"
        strokeWidth="2.2"
      />
      <g clipPath={`url(#${leftClipId})`}>
        {ruledYs.map((ry) => (
          <line
            key={`l-${ry}`}
            x1="42"
            y1={ry}
            x2="259"
            y2={ry}
            stroke="var(--color-ruled-line)"
            strokeWidth="1.2"
          />
        ))}
        <line
          x1="68"
          y1="47"
          x2="68"
          y2="329"
          stroke="var(--color-margin-pink)"
          strokeWidth="1.8"
        />
      </g>

      {/* Left Page Meta */}
      <text
        x="247"
        y="63"
        textAnchor="end"
        fill="var(--color-ink-muted)"
        fontFamily="var(--font-mono)"
        fontSize="8.5"
        fontWeight="700"
      >
        CH. 1 · PILLAR 1
      </text>

      {/* Yellow Highlighted Heading */}
      <g transform="rotate(-0.8 158 83)">
        <rect
          x="74"
          y="71"
          width="168"
          height="24"
          rx="4"
          fill="var(--note-yellow)"
          className="bfn-hero-highlight"
        />
      </g>
      <text
        x="82"
        y="88.5"
        fill="var(--color-ink-on-sticker)"
        fontFamily="var(--font-display)"
        fontSize="17"
        fontWeight="400"
        letterSpacing="0.02em"
      >
        DUAL-TRACK TEAMS
      </text>

      {/* Dual-Track Hand-Inked Mini Diagram */}
      <rect
        x="75"
        y="104"
        width="172"
        height="108"
        rx="8"
        fill="var(--color-stage-bg)"
        stroke="var(--color-ink-border)"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />
      <text
        x="83"
        y="118"
        fill="var(--p2-ink)"
        fontFamily="var(--font-mono)"
        fontSize="7.5"
        fontWeight="700"
      >
        CONTINUOUS DISCOVERY
      </text>

      {/* Empowered Trio Stacked Pills */}
      {[
        { y: 126, label: 'PROD', fill: 'var(--p1-main)' },
        { y: 148, label: 'UX', fill: 'var(--p3-main)' },
        { y: 170, label: 'ENG', fill: 'var(--p5-main)' },
      ].map((role) => (
        <g key={role.label}>
          <rect
            x="83"
            y={role.y}
            width="40"
            height="17"
            rx="4"
            fill={role.fill}
            stroke="var(--color-ink-border)"
            strokeWidth="1.4"
          />
          <text
            x="103"
            y={role.y + 11.5}
            textAnchor="middle"
            fill="var(--pillar-btn-text)"
            fontFamily="var(--font-mono)"
            fontSize="8.2"
            fontWeight="700"
          >
            {role.label}
          </text>
        </g>
      ))}

      {/* Trio → Prototype Connectors */}
      <path
        d="M 124 134 C 132 134 133 148 140 151 M 124 156 L 140 156 M 124 178 C 132 178 133 164 140 161"
        fill="none"
        stroke="var(--color-ink-border)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Prototype / Test Node */}
      <rect
        x="141"
        y="135"
        width="44"
        height="43"
        rx="7"
        fill="var(--p2-tint)"
        stroke="var(--p2-main)"
        strokeWidth="1.8"
      />
      <path
        d="M 164 141 L 158 152 L 163.5 152 L 161 160 L 169 149 L 163.5 149 Z"
        fill="var(--note-yellow)"
        stroke="var(--color-ink-border)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <text
        x="163"
        y="172"
        textAnchor="middle"
        fill="var(--p2-ink)"
        fontFamily="var(--font-mono)"
        fontSize="7.8"
        fontWeight="700"
      >
        TEST
      </text>

      {/* Prototype → Ship Arrow */}
      <path
        d="M 186 156 L 197 156 M 194 152.5 L 198 156 L 194 159.5"
        fill="none"
        stroke="var(--color-ink-border)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Validated Ship Node */}
      <rect
        x="200"
        y="139"
        width="39"
        height="35"
        rx="7"
        fill="var(--note-lime)"
        stroke="var(--color-ink-border)"
        strokeWidth="1.8"
      />
      <text
        x="219.5"
        y="160"
        textAnchor="middle"
        fill="var(--color-ink-on-sticker)"
        fontFamily="var(--font-mono)"
        fontSize="8.5"
        fontWeight="700"
      >
        SHIP
      </text>

      {/* Animated Feedback Loop Arrow */}
      <path
        d="M 220 177 C 220 198 103 200 103 190"
        fill="none"
        stroke="var(--p2-main)"
        strokeWidth="1.7"
        strokeDasharray="4 3"
        strokeLinecap="round"
        className="bfn-hero-flow"
      />
      <path
        d="M 99.5 193.5 L 103 189.5 L 106.5 193.5"
        fill="none"
        stroke="var(--p2-main)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="163"
        y="206"
        textAnchor="middle"
        fill="var(--color-ink-secondary)"
        fontFamily="var(--font-mono)"
        fontSize="7.5"
        fontWeight="700"
      >
        LEARN
      </text>

      {/* Taped Sticky-Gold Book Note */}
      <g transform="rotate(-2.2 162 270)">
        <g className="bfn-hero-float">
          <rect
            x="87.5"
            y="230.5"
            width="156"
            height="84"
            rx="4"
            fill="var(--color-ink-shadow)"
          />
          <rect
            x="84"
            y="227"
            width="156"
            height="84"
            rx="4"
            fill="var(--note-gold)"
            stroke="var(--color-ink-border)"
            strokeWidth="2"
          />
          <path
            d="M 224 311 L 224 296 L 240 296 Z"
            fill="var(--note-yellow)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect
            x="137"
            y="219"
            width="50"
            height="14"
            rx="2"
            fill="var(--note-sky)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.5"
            transform="rotate(2 162 226)"
          />
          <text
            x="94"
            y="248"
            fill="var(--color-ink-on-sticker)"
            fontFamily="var(--font-mono)"
            fontSize="8.3"
            fontWeight="700"
          >
            BOOK NOTE · INSPIRED
          </text>
          <text
            x="94"
            y="269"
            fill="var(--color-ink-on-sticker)"
            fontFamily="var(--font-sans)"
            fontSize="12.2"
            fontWeight="600"
          >
            Test value &amp; usability
          </text>
          <text
            x="94"
            y="289"
            fill="var(--color-ink-on-sticker)"
            fontFamily="var(--font-sans)"
            fontSize="12.2"
            fontWeight="700"
          >
            BEFORE writing code!
          </text>
          <path
            d="M 94 294 Q 112 291 130 294 T 166 294 T 204 293"
            fill="none"
            stroke="var(--color-ink-on-sticker)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* ─── RIGHT OPEN PAGE ─── */}
      <rect
        x="265"
        y="47"
        width="217"
        height="282"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--color-ink-border)"
        strokeWidth="2.2"
      />
      <g clipPath={`url(#${rightClipId})`}>
        {ruledYs.map((ry) => (
          <line
            key={`r-${ry}`}
            x1="265"
            y1={ry}
            x2="482"
            y2={ry}
            stroke="var(--color-ruled-line)"
            strokeWidth="1.2"
          />
        ))}
        <line
          x1="458"
          y1="47"
          x2="458"
          y2="329"
          stroke="var(--color-margin-pink)"
          strokeWidth="1.4"
          opacity="0.65"
        />
      </g>

      {/* Playbook Header Tag */}
      <rect
        x="283"
        y="63"
        width="116"
        height="20"
        rx="5"
        fill="var(--color-ink-shadow)"
      />
      <rect
        x="281"
        y="61"
        width="116"
        height="20"
        rx="5"
        fill="var(--note-sky)"
        stroke="var(--color-ink-border)"
        strokeWidth="1.7"
      />
      <text
        x="339"
        y="74.5"
        textAnchor="middle"
        fill="var(--color-ink-on-sticker)"
        fontFamily="var(--font-mono)"
        fontSize="8.5"
        fontWeight="700"
      >
        PLAYBOOK CHECK
      </text>

      {/* Row 1: Checked Lime Box + Animated Pencil Strike */}
      <rect x="283" y="98" width="22" height="22" rx="5" fill="var(--color-ink-shadow)" />
      <rect
        x="281"
        y="96"
        width="22"
        height="22"
        rx="5"
        fill="var(--note-lime)"
        stroke="var(--color-ink-border)"
        strokeWidth="2"
      />
      <path
        d="M 286.5 107.5 L 290.5 112 L 298 102"
        fill="none"
        stroke="var(--color-ink-on-sticker)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        className="bfn-hero-draw-1"
      />
      <text
        x="312"
        y="111.5"
        fill="var(--color-ink-muted)"
        fontFamily="var(--font-sans)"
        fontSize="12"
        fontWeight="600"
      >
        Kill 4 risks in discovery
      </text>
      <path
        d="M 310 107.5 Q 378 104 446 108"
        fill="none"
        stroke="var(--color-graphite)"
        strokeWidth="2.3"
        strokeLinecap="round"
        pathLength={100}
        className="bfn-hero-strike-1"
      />

      {/* Row 2: Checked Lime Box + Animated Pencil Strike */}
      <rect x="283" y="132" width="22" height="22" rx="5" fill="var(--color-ink-shadow)" />
      <rect
        x="281"
        y="130"
        width="22"
        height="22"
        rx="5"
        fill="var(--note-lime)"
        stroke="var(--color-ink-border)"
        strokeWidth="2"
      />
      <path
        d="M 286.5 141.5 L 290.5 146 L 298 136"
        fill="none"
        stroke="var(--color-ink-on-sticker)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        className="bfn-hero-draw-2"
      />
      <text
        x="312"
        y="145.5"
        fill="var(--color-ink-muted)"
        fontFamily="var(--font-sans)"
        fontSize="12"
        fontWeight="600"
      >
        Outcomes over outputs
      </text>
      <path
        d="M 310 141.5 Q 372 138.5 434 142"
        fill="none"
        stroke="var(--color-graphite)"
        strokeWidth="2.3"
        strokeLinecap="round"
        pathLength={100}
        className="bfn-hero-strike-2"
      />

      {/* Row 3: Open Next Habit */}
      <rect x="283" y="166" width="22" height="22" rx="5" fill="var(--color-ink-shadow)" />
      <rect
        x="281"
        y="164"
        width="22"
        height="22"
        rx="5"
        fill="var(--color-surface)"
        stroke="var(--color-ink-border)"
        strokeWidth="2"
      />
      <text
        x="312"
        y="179.5"
        fill="var(--color-ink)"
        fontFamily="var(--font-sans)"
        fontSize="12"
        fontWeight="600"
      >
        Run Monday OKR check
      </text>

      {/* Red-Ink "MASTERED!" Rubber Stamp */}
      <g transform="translate(372 246) rotate(-7)">
        <g className="bfn-hero-stamp">
          <rect
            x="-74"
            y="-29"
            width="148"
            height="58"
            rx="10"
            fill="var(--color-error-soft)"
            stroke="var(--color-error)"
            strokeWidth="3"
          />
          <rect
            x="-68"
            y="-23"
            width="136"
            height="46"
            rx="6"
            fill="none"
            stroke="var(--color-error)"
            strokeWidth="1.5"
            strokeDasharray="6 2.5"
          />
          <text
            x="0"
            y="1"
            textAnchor="middle"
            fill="var(--color-error)"
            fontFamily="var(--font-display)"
            fontSize="20.5"
            fontWeight="400"
            letterSpacing="0.06em"
          >
            ★ MASTERED! ★
          </text>
          <text
            x="0"
            y="16.5"
            textAnchor="middle"
            fill="var(--color-error-ink)"
            fontFamily="var(--font-mono)"
            fontSize="7.4"
            fontWeight="700"
          >
            UNIT 1 · 100% VERIFIED
          </text>
        </g>
      </g>

      {/* Right Page Footer */}
      <text
        x="453"
        y="319"
        textAnchor="end"
        fill="var(--color-ink-muted)"
        fontFamily="var(--font-mono)"
        fontSize="8.3"
        fontWeight="600"
      >
        p. 14 · 22 Books
      </text>

      {/* ─── Center Spine Crease ─── */}
      <rect x="259" y="47" width="6" height="282" fill="var(--color-surface-sunk)" />
      <line x1="262" y1="47" x2="262" y2="329" stroke="var(--color-ink-border)" strokeWidth="2.2" />

      {/* ─── Graphite Pencil Tucked Snugly Along the Spine ─── */}
      <g transform="translate(262 118) rotate(-3)">
        <path
          d="M -3.5 -91 L 9.5 -91 L 9.5 65 L 3 97 L -3.5 65 Z"
          fill="var(--color-ink-shadow)"
          opacity="0.85"
        />
        <path
          d="M -6.5 -86 Q -6.5 -94 0 -94 Q 6.5 -94 6.5 -86 L 6.5 -78 L -6.5 -78 Z"
          fill="var(--marker-pink)"
          stroke="var(--color-ink-border)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect
          x="-6.5"
          y="-78"
          width="13"
          height="12"
          fill="var(--color-surface-container)"
          stroke="var(--color-ink-border)"
          strokeWidth="2"
        />
        <line x1="-6.5" y1="-74" x2="6.5" y2="-74" stroke="var(--color-ink-border)" strokeWidth="1.2" />
        <line x1="-6.5" y1="-70" x2="6.5" y2="-70" stroke="var(--color-ink-border)" strokeWidth="1.2" />
        <rect
          x="-6.5"
          y="-66"
          width="13"
          height="128"
          fill="var(--note-gold)"
          stroke="var(--color-ink-border)"
          strokeWidth="2"
        />
        <line x1="-2.2" y1="-66" x2="-2.2" y2="62" stroke="var(--color-ink-border)" strokeWidth="1" opacity="0.45" />
        <line x1="2.2" y1="-66" x2="2.2" y2="62" stroke="var(--color-ink-border)" strokeWidth="1" opacity="0.45" />
        <polygon
          points="-6.5,62 6.5,62 0,94"
          fill="var(--note-cream)"
          stroke="var(--color-ink-border)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon points="-2.3,82 2.3,82 0,94" fill="var(--color-ink-border)" />
      </g>

      {/* ─── Cute Angled Yellow Highlighter Pen Tucked Beside the Lower Spine ─── */}
      <g transform="translate(308 338) rotate(-13)">
        <g className="bfn-hero-pen-float">
          <rect x="-84" y="-4" width="24" height="10" rx="3" fill="var(--note-yellow)" opacity="0.55" />
          <path
            d="M -60 -3 L -45 -7 L -35 -9 L 58 -9 Q 66 -9 66 2 Q 66 14 58 14 L -35 14 L -45 12 L -60 9 Z"
            fill="var(--color-ink-shadow)"
          />
          <polygon
            points="-63,-4 -49,-8 -49,8 -63,6"
            fill="var(--note-yellow)"
            stroke="var(--color-ink-border)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polygon
            points="-49,-9 -35,-11 -35,11 -49,9"
            fill="var(--color-surface)"
            stroke="var(--color-ink-border)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x="-35"
            y="-11"
            width="76"
            height="22"
            rx="3"
            fill="var(--note-yellow)"
            stroke="var(--color-ink-border)"
            strokeWidth="2.1"
          />
          <text
            x="3"
            y="4"
            textAnchor="middle"
            fill="var(--color-ink-on-sticker)"
            fontFamily="var(--font-mono)"
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            HI-LITE
          </text>
          <path
            d="M 41 -11 L 56 -11 Q 63 -11 63 0 Q 63 11 56 11 L 41 11 Z"
            fill="var(--color-surface-sunk)"
            stroke="var(--color-ink-border)"
            strokeWidth="2.1"
          />
          <line
            x1="46"
            y1="-6"
            x2="58"
            y2="-6"
            stroke="var(--color-ink-border)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
