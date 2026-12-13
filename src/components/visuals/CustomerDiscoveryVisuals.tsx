import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { Citation } from '../../types/course';
import { playPageFlip } from '../../utils/soundEngine';
import { CitationList } from '../CitationList';

type ToneKey = 'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'p6' | 'p7';

interface DiagramNode {
  id: string;
  title: string;
  detail: string;
  metric: string;
  tone: ToneKey;
  citations: Citation[];
}

function toneVars(tone: ToneKey) {
  return {
    main: `var(--${tone}-main)`,
    ink: `var(--${tone}-ink)`,
    tint: `var(--${tone}-tint)`,
    border: `var(--${tone}-border)`,
  };
}

function DiagramFigure({
  label,
  caption,
  selectedNode,
  controls,
  children,
}: {
  label: string;
  hint?: string;
  caption: string;
  selectedNode: DiagramNode;
  controls?: ReactNode;
  children: ReactNode;
}) {
  const t = toneVars(selectedNode.tone);
  const inspectorStyle = {
    '--inspector-tint': t.tint,
    '--inspector-border': t.border,
    '--inspector-ink': t.ink,
  } as CSSProperties;

  return (
    <figure className="inline-visual-figure">
      <div className="inline-visual-bar">
        <span className="inline-visual-label">{label}</span>
      </div>

      {controls && <div className="visual-controls-bar">{controls}</div>}

      <div className="visual-stage">{children}</div>

      <div className="visual-inspector" style={inspectorStyle} aria-live="polite">
        <div className="visual-inspector-head">
          <span className="visual-inspector-title">{selectedNode.title}</span>
        </div>
        <p className="visual-inspector-body">{selectedNode.detail}</p>
        <CitationList citations={selectedNode.citations} />
      </div>

      <figcaption className="visual-caption">{caption}</figcaption>
    </figure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.1-A: Five-Layer PMF Pyramid & Problem vs. Solution Space
   ═══════════════════════════════════════════════════════════════ */

interface PyramidLayer extends DiagramNode {
  shortName: string;
  space: 'solution' | 'problem';
  y: number;
  width: number;
}

const PMF_LAYERS: PyramidLayer[] = [
  {
    id: 'ux',
    shortName: '5. User Experience (UX)',
    space: 'solution',
    y: 22,
    width: 230,
    title: 'Layer 5 · UX Design (Solution Space · How)',
    metric: 'Solution Space',
    tone: 'p2',
    detail:
      'What the customer actually touches and sees, including interaction design, visual clarity, and copy. Even brilliant User Experience (UX) polish (like a sleek 3D plugin) cannot rescue a product targeting a need nobody pays to solve.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1–2, pp. 4–21' }],
  },
  {
    id: 'features',
    shortName: '4. Feature Set',
    space: 'solution',
    y: 74,
    width: 300,
    title: 'Layer 4 · Feature Set (Solution Space · How)',
    metric: 'Solution Space',
    tone: 'p2',
    detail:
      'The concrete functionality built to deliver benefits (like the Fisher Space Pen or a mobile 3D scanner). Teams that jump straight here engage in Inside-Out development, risking costly Lean rework.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 2, pp. 13–17' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
    ],
  },
  {
    id: 'value-prop',
    shortName: '3. Value Proposition',
    space: 'problem',
    y: 160,
    width: 370,
    title: 'Layer 3 · Value Proposition (Problem Space · Strategic Core)',
    metric: 'Problem/Solution Seam',
    tone: 'p4',
    detail:
      'The exact subset of underserved benefits you promise to deliver demonstrably better than alternatives, including non-software incumbents like pen and paper (Scott Cook’s TurboTax lesson).',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1–2, pp. 6–21' }],
  },
  {
    id: 'needs',
    shortName: '2. Underserved Customer Needs',
    space: 'problem',
    y: 212,
    width: 440,
    title: 'Layer 2 · Underserved Needs (Market Foundation)',
    metric: 'Market Layer',
    tone: 'p4',
    detail:
      'Pain points and desired outcomes poorly served today. In Mkrtchyan’s UC Berkeley lab case, small and mid-sized businesses did not lack a 3D display widget; their real underserved need was creating 3D assets without expensive studios.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 5–7' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 4–5' },
    ],
  },
  {
    id: 'target',
    shortName: '1. Target Customer',
    space: 'problem',
    y: 264,
    width: 510,
    title: 'Layer 1 · Target Customer (Pyramid Base)',
    metric: 'Start Bottom-Up',
    tone: 'p1',
    detail:
      'Every upper layer inherits its validity from who you choose to serve. Quicken entered 47th in personal finance yet won #1 by deeply grounding its checkbook metaphor in everyday home-finance users.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 1, pp. 4–8' }],
  },
];

export function PmfPyramidSpaceVisual() {
  const [selectedId, setSelectedId] = useState<string>('value-prop');
  const [flowMode, setFlowMode] = useState<'outside-in' | 'inside-out'>('outside-in');
  const selected = PMF_LAYERS.find((l) => l.id === selectedId) ?? PMF_LAYERS[2];

  return (
    <DiagramFigure
      label="Figure 2.1 · Product-Market Fit Pyramid & Space Split"
      hint="Click any layer or toggle flow direction"
      caption="Dan Olsen’s 5-layer Product-Market Fit Pyramid places the Problem/Solution boundary directly between Value Proposition (Layer 3) and Feature Set (Layer 4)."
      selectedNode={selected}
      controls={
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={flowMode === 'outside-in' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setFlowMode('outside-in');
            }}
          >
            Outside-In Flow
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={flowMode === 'inside-out' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setFlowMode('inside-out');
            }}
          >
            Inside-Out Trap
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 820 344"
        role="img"
        aria-label="Five-layer Product-Market Fit Pyramid separating Solution Space top two layers from Problem Space bottom three layers"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Left-Side Space Brackets */}
        <rect
          x="16"
          y="20"
          width="112"
          height="104"
          rx="8"
          fill="var(--slab-sky-bg)"
          stroke="var(--slab-sky-bar)"
          strokeWidth="1.8"
        />
        <text x="72" y="61" textAnchor="middle" fill="var(--p2-ink)" fontFamily="var(--font-display)" fontSize="15">
          SOLUTION
        </text>
        <text x="72" y="81" textAnchor="middle" fill="var(--p2-ink)" fontFamily="var(--font-display)" fontSize="15">
          SPACE
        </text>
        <text x="72" y="102" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10.5">
          (“THE HOW”)
        </text>

        <rect
          x="16"
          y="158"
          width="112"
          height="154"
          rx="8"
          fill="var(--slab-gold-bg)"
          stroke="var(--slab-gold-bar)"
          strokeWidth="1.8"
        />
        <text x="72" y="224" textAnchor="middle" fill="var(--color-warn-ink)" fontFamily="var(--font-display)" fontSize="15">
          PROBLEM
        </text>
        <text x="72" y="244" textAnchor="middle" fill="var(--color-warn-ink)" fontFamily="var(--font-display)" fontSize="15">
          SPACE
        </text>
        <text x="72" y="264" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10.5">
          (“THE WHAT”)
        </text>

        {/* Dashed PMF Seam Line + Centered Seam Pill (100% clear of left bracket, layers, and flow arrow) */}
        <line
          x1="154"
          y1="139"
          x2="714"
          y2="139"
          stroke="var(--color-error)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <rect x="339" y="127" width="190" height="24" rx="12" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.5" />
        <text x="434" y="143" textAnchor="middle" fill="#181d18" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          PROBLEM / SOLUTION SEAM
        </text>

        {/* Five Clickable Pyramid Tiers (Centered at x=434: Layer 1 spans 179..689, 51px clear of Problem Space box) */}
        {PMF_LAYERS.map((layer) => {
          const isSelected = layer.id === selectedId;
          const x = 434 - layer.width / 2;
          const fill = isSelected
            ? 'var(--note-yellow)'
            : layer.space === 'solution'
              ? 'var(--slab-sky-bg)'
              : 'var(--slab-gold-bg)';
          const textColor = isSelected ? '#181d18' : 'var(--color-ink)';

          return (
            <g
              key={layer.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(layer.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(layer.id);
                }
              }}
            >
              <rect
                x={x}
                y={layer.y}
                width={layer.width}
                height="44"
                rx="8"
                fill={fill}
                stroke="var(--color-ink-border)"
                strokeWidth={isSelected ? '2.5' : '1.8'}
              />
              <text
                x="434"
                y={layer.y + 27}
                textAnchor="middle"
                fill={textColor}
                fontFamily="var(--font-display)"
                fontSize="16"
              >
                {layer.shortName}
              </text>
            </g>
          );
        })}

        {/* Flow Arrow Indicator on Right (Clear of Layer 1 right edge x=688) */}
        {flowMode === 'outside-in' ? (
          <g>
            <line x1="764" y1="296" x2="764" y2="44" stroke="var(--color-success)" strokeWidth="3.2" strokeLinecap="round" />
            <polyline points="756,54 764,40 772,54" fill="none" stroke="var(--color-success)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="764" y="324" textAnchor="middle" fill="var(--color-success-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              OUTSIDE-IN
            </text>
          </g>
        ) : (
          <g>
            <line x1="764" y1="44" x2="764" y2="296" stroke="var(--color-error)" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="5 4" />
            <polyline points="756,286 764,300 772,286" fill="none" stroke="var(--color-error)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="764" y="324" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              REWORK RISK
            </text>
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.1-B: Customer Development Loop & 5-Level Earlyvangelist Scale
   ═══════════════════════════════════════════════════════════════ */

interface PainRung extends DiagramNode {
  level: number;
  stateLabel: string;
  quote: string;
  buildNow: boolean;
}

const EARLYVANGELIST_RUNGS: PainRung[] = [
  {
    id: 'lvl-1',
    level: 1,
    stateLabel: 'Latent Need',
    quote: '“What problem?”',
    buildNow: false,
    title: 'Level 1 · Has a Problem (Latent Need)',
    metric: 'Skip Early Feedback',
    tone: 'p3',
    detail:
      'Prospect does not yet recognize the pain. Steve Blank warns Level 1 prospects will NOT buy in Years 1–2, and their polite guesses mislead early discovery.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 34' }],
  },
  {
    id: 'lvl-2',
    level: 2,
    stateLabel: 'Active Need',
    quote: '“I hand out water cups.”',
    buildNow: false,
    title: 'Level 2 · Aware of Problem (Active Need)',
    metric: 'Defer to Mainstream',
    tone: 'p3',
    detail:
      'Knows the pain exists (like the bank president handing water to long Friday lines), yet tolerates it cheaply rather than buying an early startup release.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 34' }],
  },
  {
    id: 'lvl-3',
    level: 3,
    stateLabel: 'Visualized Solution',
    quote: '“We lose $500K/yr.”',
    buildNow: false,
    title: 'Level 3 · Actively Searching (Visualized Solution)',
    metric: 'Watchlist Only',
    tone: 'p4',
    detail:
      'Quantifies the pain and pictures what a fix should look like on a timetable, yet has not built an internal workaround or committed budget.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 34–35' }],
  },
  {
    id: 'lvl-4',
    level: 4,
    stateLabel: 'Hacked Workaround',
    quote: '“We hacked a script!”',
    buildNow: true,
    title: 'Level 4 · Cobbled Together a Homegrown Workaround',
    metric: 'EARLYVANGELIST TARGET',
    tone: 'p1',
    detail:
      'Pain is so acute that internal staff duct-taped spreadsheets, macros, or brittle piece-part scripts themselves. Finding a cobbled workaround is the strongest signal of urgent pain.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 35, 46–47' }],
  },
  {
    id: 'lvl-5',
    level: 5,
    stateLabel: 'Vision + Budget',
    quote: '“Budget ready now.”',
    buildNow: true,
    title: 'Level 5 · Committed or Acquirable Budget',
    metric: 'ANCHOR DESIGN PARTNER',
    tone: 'p1',
    detail:
      'Combines Level 4 urgency with immediate buying power. Will pay for Blank’s Minimum Feature Set (the smallest painful core) and champion your product internally.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 35, 46–50' }],
  },
];

export function CustomerDevEarlyvangelistVisual() {
  const [selectedId, setSelectedId] = useState<string>('lvl-4');
  const [filterMode, setFilterMode] = useState<'earlyvangelists' | 'polite-trap'>('earlyvangelists');
  const selected = EARLYVANGELIST_RUNGS.find((r) => r.id === selectedId) ?? EARLYVANGELIST_RUNGS[3];

  return (
    <DiagramFigure
      label="Figure 2.3 · Blank’s 5-Level Earlyvangelist Pain Scale & Minimum Feature Gate"
      hint="Toggle prospect filter or click pain rungs 1–5"
      caption="Filter out polite Level 1–2 feedback and build your Minimum Feature Set strictly for Level 4–5 Earlyvangelists who already hacked workarounds and hold budget."
      selectedNode={selected}
      controls={
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={filterMode === 'earlyvangelists' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setFilterMode('earlyvangelists');
              setSelectedId('lvl-4');
            }}
          >
            Target Level 4–5 (Earlyvangelists)
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={filterMode === 'polite-trap' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setFilterMode('polite-trap');
              setSelectedId('lvl-2');
            }}
          >
            Build for Level 1–2 (Polite Feedback Trap)
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 286"
        role="img"
        aria-label="Steve Blank's five-level Earlyvangelist pain staircase from Latent Need to Committed Budget with a discovery qualification banner"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Top Qualification Banner */}
        <rect
          x="22"
          y="14"
          width="716"
          height="66"
          rx="10"
          fill={filterMode === 'earlyvangelists' ? 'var(--slab-lime-bg)' : 'var(--slab-blush-bg)'}
          stroke={filterMode === 'earlyvangelists' ? 'var(--color-success)' : 'var(--color-error)'}
          strokeWidth="1.8"
        />
        <text
          x="40"
          y="37"
          fill={filterMode === 'earlyvangelists' ? 'var(--color-success-ink)' : 'var(--color-error-ink)'}
          fontFamily="var(--font-mono)"
          fontSize="10"
          fontWeight="700"
        >
          {filterMode === 'earlyvangelists'
            ? 'DISCOVERY QUALIFICATION · SELL MINIMUM FEATURE SET TO LEVELS 4 & 5'
            : 'FALSE-POSITIVE TRAP · LISTENING TO LEVELS 1 & 2 BLOATS YOUR ROADMAP'}
        </text>
        <text x="40" y="61" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="700">
          {filterMode === 'earlyvangelists'
            ? 'Earlyvangelists buy incomplete v1 products if they fix an urgent broken workflow today.'
            : 'Unurgent prospects give polite compliments, request custom features, and stall for 18+ months.'}
        </text>

        <text x="24" y="106" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
          BLANK’S 5-LEVEL EARLYVANGELIST PAIN SCALE (FOUR STEPS CH. 3, PP. 34–35)
        </text>

        {/* Bottom 5-Rung Pain Staircase */}
        {EARLYVANGELIST_RUNGS.map((rung, idx) => {
          const isSelected = rung.id === selectedId;
          const x = 22 + idx * 144;
          const boxH = 82 + idx * 14;
          const y = 266 - boxH;
          const fill = isSelected
            ? 'var(--note-yellow)'
            : rung.buildNow
              ? 'var(--slab-lime-bg)'
              : 'var(--color-surface)';
          const textInk = isSelected ? '#181d18' : 'var(--color-ink)';

          return (
            <g
              key={rung.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(rung.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(rung.id);
                }
              }}
            >
              <rect
                x={x}
                y={y}
                width="134"
                height={boxH}
                rx="8"
                fill={fill}
                stroke={rung.buildNow ? 'var(--color-success)' : 'var(--color-ink-border)'}
                strokeWidth={isSelected ? '2.5' : '1.8'}
              />
              <text x={x + 67} y={y + 22} textAnchor="middle" fill={textInk} fontFamily="var(--font-display)" fontSize="15">
                Level {rung.level}
              </text>
              <text x={x + 67} y={y + 40} textAnchor="middle" fill={isSelected ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                {rung.buildNow ? 'EARLYVANGELIST' : rung.stateLabel.toUpperCase()}
              </text>
              <text x={x + 67} y={y + 62} textAnchor="middle" fill={textInk} fontFamily="var(--font-sans)" fontSize="11" fontWeight="700">
                {rung.quote}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.2-A: Maslow Partial-Satisfaction & Olsen Web User Needs
   ═══════════════════════════════════════════════════════════════ */

interface HierarchyInspectNode extends DiagramNode {
  pct: number;
  label: string;
}

const MASLOW_NODES: HierarchyInspectNode[] = [
  {
    id: 'm-self',
    label: 'Self-Actualization',
    pct: 10,
    title: 'Maslow · Self-Actualization (~10% Illustrative)',
    metric: '10% Illustrative',
    tone: 'p7',
    detail:
      '“What a man can be, he must be.” Emerges gradually rather than waiting for 100% completion of lower tiers. Creative tools and mastery apps tap this alongside Esteem.',
    citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II–III, pp. 382, 388–389' }],
  },
  {
    id: 'm-esteem',
    label: 'Esteem (Mastery & Status)',
    pct: 40,
    title: 'Maslow · Esteem Needs (~40% Illustrative)',
    metric: 'Internal + External',
    tone: 'p4',
    detail:
      'Maslow splits Esteem into two distinct sub-needs: (1) internal mastery, competence, and independence, plus (2) external reputation and recognition. Always probe both in Benefit Ladders.',
    citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 381–382' }],
  },
  {
    id: 'm-love',
    label: 'Love & Belonging',
    pct: 50,
    title: 'Maslow · Love & Belonging (~50% Illustrative)',
    metric: 'Multi-Motivated',
    tone: 'p2',
    detail:
      'Involves both giving and receiving affection and group place. Almost every consumer action is multi-motivated, such as a family vehicle serving Safety, Belonging, and Esteem together.',
    citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II–III, pp. 380–381, 390' }],
  },
  {
    id: 'm-safety',
    label: 'Safety & Predictability',
    pct: 70,
    title: 'Maslow · Safety & Fairness Preconditions (~70% Illustrative)',
    metric: 'Prepotent Guardrail',
    tone: 'p1',
    detail:
      'Humans crave an orderly, predictable, fair world. Broken privacy promises, surprise billing, or ledger sync bugs violate Safety and Maslow’s Preconditions (fairness and honesty), overriding shiny badges above.',
    citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 376–384' }],
  },
  {
    id: 'm-phys',
    label: 'Physiological Homeostasis',
    pct: 85,
    title: 'Maslow · Physiological (~85% Illustrative · Gratified Stops Motivating)',
    metric: '85% Illustrative',
    tone: 'p1',
    detail:
      '“A want that is satisfied is no longer a want.” Only unsatisfied needs actively organize behavior; normal adults stay partially satisfied across all five levels simultaneously.',
    citations: [{ bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II–III, pp. 375, 388–393' }],
  },
];

const WEB_NODES: DiagramNode[] = [
  {
    id: 'w-ux',
    title: 'Web Tier 5 · UX Design (Top of Pyramid)',
    metric: 'Depends on Tiers 1–4',
    tone: 'p2',
    detail:
      'Visual polish and delight only elevate products whose lower reliability tiers hold firm.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
  },
  {
    id: 'w-feat',
    title: 'Web Tier 4 · Feature Set',
    metric: 'Can Overload Lower Tiers',
    tone: 'p4',
    detail:
      'Shipping a viral feature often overloads servers or adds crashes, forcing teams to dip back down to Tiers 1–3.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
  },
  {
    id: 'w-qual',
    title: 'Web Tier 3 · Quality (Works Bug-Free)',
    metric: 'Dip Down When Broken',
    tone: 'p3',
    detail:
      'If users hit 4.8% crash rates or broken ledger syncs, stop adding features and restore Quality first.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
  },
  {
    id: 'w-perf',
    title: 'Web Tier 2 · Performance (Response Time)',
    metric: 'Friendster Failure Mode',
    tone: 'p3',
    detail:
      'Slow 6-second page loads killed Friendster’s early momentum even though users loved its social features.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
  },
  {
    id: 'w-avail',
    title: 'Web Tier 1 · Availability (Uptime Foundation)',
    metric: 'Foundational Base',
    tone: 'p1',
    detail:
      'If the product is down (502 errors), zero upper layers matter. Always defend Tier 1 before chasing Tier 5.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 44–45' }],
  },
];

export function MaslowWebHierarchyVisual() {
  const [selectedId, setSelectedId] = useState<string>('m-safety');
  const [viralSpike, setViralSpike] = useState<boolean>(false);

  const allNodes: DiagramNode[] = [...MASLOW_NODES, ...WEB_NODES];
  const selected = allNodes.find((n) => n.id === selectedId) ?? MASLOW_NODES[3];

  const webLabels = [
    { id: 'w-ux', name: '5. UX Design', w: 132 },
    { id: 'w-feat', name: '4. Feature Set', w: 172 },
    { id: 'w-qual', name: '3. Quality', w: 212 },
    { id: 'w-perf', name: '2. Performance', w: 252 },
    { id: 'w-avail', name: '1. Availability', w: 292 },
  ];

  return (
    <DiagramFigure
      label="Figure 2.5 · Maslow’s Partial Satisfaction vs. Olsen’s Web User Needs"
      hint="Click any bar or web tier; toggle Viral Spike"
      caption="Maslow’s real 1943 paper illustrates partial simultaneous satisfaction (using his explicitly “arbitrary figures”: 85%/70%/50%/40%/10%), while Olsen’s Web Pyramid forces teams to dip down whenever uptime, speed, or quality breaks."
      selectedNode={selected}
      controls={
        <button
          type="button"
          className="arena-filter-pill"
          data-active={viralSpike ? 'true' : undefined}
          onClick={() => {
            playPageFlip();
            setViralSpike((v) => !v);
            if (!viralSpike) setSelectedId('w-perf');
          }}
        >
          {viralSpike ? 'Viral Spike Active: DIP DOWN TO TIERS 1–2!' : 'Simulate Viral Spike (Friendster Effect)'}
        </button>
      }
    >
      <svg
        viewBox="0 0 760 296"
        role="img"
        aria-label="Split comparison of Maslow partial satisfaction profile on the left and Olsen five-tier Web User Needs pyramid on the right"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Left Title */}
        <text x="20" y="24" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="16">
          Maslow (1943): Partial Satisfaction
        </text>
        <text x="20" y="42" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
          GRATIFIED NEEDS STOP MOTIVATING · NOT 100% GATES
        </text>

        {MASLOW_NODES.map((node, idx) => {
          const y = 58 + idx * 45;
          const isSelected = node.id === selectedId;
          const barW = Math.round((node.pct / 100) * 280);
          return (
            <g
              key={node.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(node.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(node.id);
                }
              }}
            >
              <rect
                x="20"
                y={y}
                width="334"
                height="36"
                rx="7"
                fill={isSelected ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth={isSelected ? '2.4' : '1.5'}
              />
              <rect
                x="22"
                y={y + 2}
                width={barW}
                height="32"
                rx="5"
                fill={isSelected ? 'rgba(24,29,24,0.12)' : 'var(--slab-sky-bg)'}
              />
              <text x="32" y={y + 22} fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12" fontWeight="800">
                {node.label}
              </text>
              <text x="344" y={y + 22} textAnchor="end" fill={isSelected ? '#181d18' : 'var(--p2-ink)'} fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="700">
                {node.pct}%
              </text>
            </g>
          );
        })}

        {/* Vertical Divider */}
        <line x1="382" y1="16" x2="382" y2="282" stroke="var(--color-divider)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Right Title */}
        <text x="572" y="24" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="16">
          Olsen: Web User Needs Pyramid
        </text>
        <text x="572" y="42" textAnchor="middle" fill={viralSpike ? 'var(--color-error-ink)' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          {viralSpike ? '502 OUTAGES & 6s LAG · DIP DOWN NOW!' : 'LOWER TIERS MUST HOLD FIRST'}
        </text>

        {webLabels.map((tier, idx) => {
          const y = 58 + idx * 45;
          const x = 572 - tier.w / 2;
          const isSelected = tier.id === selectedId;
          const isAlert = viralSpike && (tier.id === 'w-avail' || tier.id === 'w-perf');
          const fill = isSelected
            ? 'var(--note-yellow)'
            : isAlert
              ? 'var(--slab-blush-bg)'
              : 'var(--slab-lime-bg)';

          return (
            <g
              key={tier.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(tier.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(tier.id);
                }
              }}
            >
              <rect
                x={x}
                y={y}
                width={tier.w}
                height="36"
                rx="7"
                fill={fill}
                stroke={isAlert ? 'var(--color-error)' : 'var(--color-ink-border)'}
                strokeWidth={isSelected || isAlert ? '2.4' : '1.6'}
              />
              <text
                x="572"
                y={y + 23}
                textAnchor="middle"
                fill={isSelected ? '#181d18' : isAlert ? 'var(--color-error-ink)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="14.5"
              >
                {tier.name}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.2-B: Blank's Four Market Types Workbench
   ═══════════════════════════════════════════════════════════════ */

interface MarketTypeCard extends DiagramNode {
  shortName: string;
  shareRule: string;
  runway: string;
  diagram: string;
  bookCase: string;
}

const MARKET_TYPES: MarketTypeCard[] = [
  {
    id: 'existing',
    shortName: 'Existing Market',
    shareRule: 'Leader ≤30% share',
    runway: '12–18 mos',
    diagram: '2-Axis Competitive Diagram',
    bookCase: 'Handspring (1999)',
    title: 'Existing Market · Faster & Better Features Head-to-Head',
    metric: '12–18 Mo Cash Path',
    tone: 'p1',
    detail:
      'Known buyers and clear basis of competition. Handspring entered the PDA category Palm had already educated and hit $170M in Year 1 by competing directly on speed and expandability.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 23–24; Ch. 3, p. 57' }],
  },
  {
    id: 'low-cost',
    shortName: 'Low-Cost Resegment',
    shareRule: 'Overserved low end',
    runway: 'Mid-horizon',
    diagram: 'Competitive + Market Map',
    bookCase: 'Low-End Disruptor',
    title: 'Resegmenting (Low-Cost) · “Good Enough” at Dramatically Lower Cost',
    metric: 'Mid-Range Horizon',
    tone: 'p2',
    detail:
      'Targets buyers overpaying for bloated incumbent features. Incumbents frequently flee up-market rather than defending thin low-end margins.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 24–25; Ch. 3, pp. 55–57' }],
  },
  {
    id: 'niche',
    shortName: 'Niche Resegment',
    shareRule: 'Monopolist >80%',
    runway: 'Mid-horizon',
    diagram: 'Competitive + Market Map',
    bookCase: 'In-N-Out Burger',
    title: 'Resegmenting (Niche) · Radical Focus on One Underserved Core',
    metric: 'Required if Rival >80%',
    tone: 'p4',
    detail:
      'Mandatory when a monopolist owns >80% share. Like In-N-Out focusing on 3 fresh burgers against McDonald’s 55-item menu, expect fierce incumbent defense because you target their profitable core.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, p. 25; Ch. 3, p. 57' }],
  },
  {
    id: 'new',
    shortName: 'New Market',
    shareRule: 'Zero direct rivals',
    runway: '5+ years',
    diagram: 'Market Map + Category Label',
    bookCase: 'Palm (1996)',
    title: 'New Market · Educating Non-Consumers Into a Brand-New Category',
    metric: '5+ Yr Patient Capital',
    tone: 'p7',
    detail:
      'Zero direct competitors also means zero existing buyers. Feature-comparison charts are like dividing by zero; draw a Market Map showing adjacent worlds you pull from and budget 5+ years for adoption.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, p. 12; Ch. 2, pp. 23–26; Ch. 3, pp. 56–57' }],
  },
];

export function BlankMarketTypeVisual() {
  const [selectedId, setSelectedId] = useState<string>('niche');
  const selected = MARKET_TYPES.find((m) => m.id === selectedId) ?? MARKET_TYPES[2];

  return (
    <DiagramFigure
      label="Figure 2.6 · Steve Blank’s Four Market Types Workbench"
      hint="Click any Market Type to inspect positioning & runway"
      caption="“Market Type changes everything” (Four Steps, Ch. 2, p. 24): incumbent share dictates whether you fight on features, resegment, or educate a New Market."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 232"
        role="img"
        aria-label="Four clickable Market Type cards comparing share thresholds, cash horizon, positioning artifact, and canonical book cases"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {MARKET_TYPES.map((card, idx) => {
          const isSelected = card.id === selectedId;
          const x = 18 + idx * 184;
          return (
            <g
              key={card.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(card.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(card.id);
                }
              }}
            >
              <rect
                x={x}
                y="16"
                width="172"
                height="198"
                rx="10"
                fill={isSelected ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth={isSelected ? '2.6' : '1.8'}
              />
              <text x={x + 86} y="44" textAnchor="middle" fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-display)" fontSize="16">
                {card.shortName}
              </text>
              <rect
                x={x + 14}
                y="56"
                width="144"
                height="24"
                rx="12"
                fill={isSelected ? '#ffffff' : 'var(--color-surface-sunk)'}
                stroke="var(--color-border-quiet)"
              />
              <text x={x + 86} y="72" textAnchor="middle" fill="#181d18" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
                {card.shareRule}
              </text>

              <text x={x + 16} y="106" fill={isSelected ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                RUNWAY:
              </text>
              <text x={x + 16} y="122" fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12" fontWeight="800">
                {card.runway}
              </text>

              <text x={x + 16} y="146" fill={isSelected ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                ARTIFACT:
              </text>
              <text x={x + 16} y="162" fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="11.2" fontWeight="700">
                {card.diagram}
              </text>

              <text x={x + 16} y="198" fill={isSelected ? '#181d18' : 'var(--p2-ink)'} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
                Case: {card.bookCase}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.3-A: Importance vs. Satisfaction Quadrant & Opportunity Math
   ═══════════════════════════════════════════════════════════════ */

interface OppPoint extends DiagramNode {
  shortName: string;
  imp: number; // 0..1
  sat: number; // 0..1
}

const OPP_POINTS: OppPoint[] = [
  {
    id: 'uber-taxi',
    shortName: 'Uber vs. Taxis',
    imp: 0.9,
    sat: 0.28,
    title: 'Upper-Left High-Opportunity Zone · Uber Attacking Taxi Pain (90% Imp, 28% Sat)',
    metric: 'Opp = 0.65 · Ulwick 15.2',
    tone: 'p1',
    detail:
      'High importance paired with dismal incumbent satisfaction creates massive rectangle headroom right of the point: I × (1 − S) = 0.90 × 0.72 = 0.65.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 48–50, 60–61' }],
  },
  {
    id: 'feature-x',
    shortName: 'Feature X (Winner)',
    imp: 0.82,
    sat: 0.55,
    title: 'Olsen’s 13-Feature Survey Winner · Feature X (82% Imp, 55% Sat)',
    metric: 'Opp = 0.37 · Beats 41% Trap',
    tone: 'p1',
    detail:
      'In Olsen’s live 13-feature survey, Feature X (82% Imp, 55% Sat → 0.37 Opp) beat the lowest-satisfaction feature (53% Imp, 41% Sat → 0.31 Opp) because Importance scales the ceiling.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–55, 61–62' }],
  },
  {
    id: 'low-trap',
    shortName: 'Lowest-Sat Trap',
    imp: 0.53,
    sat: 0.41,
    title: 'Low-Importance Trap · 41% Satisfaction (53% Imp, 41% Sat)',
    metric: 'Opp = 0.31 · Lower Priority',
    tone: 'p4',
    detail:
      'Sorting a backlog strictly by “angriest satisfaction bar” misallocates engineering. Multiplying by Importance shows smaller total value headroom than Feature X.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 54–55, 61–62' }],
  },
  {
    id: 'already-won',
    shortName: 'Mature Leader',
    imp: 0.96,
    sat: 0.92,
    title: 'Upper-Right Mature Zone · Already Served (96% Imp, 92% Sat)',
    metric: 'Opp = 0.08 · Do Not Over-Invest',
    tone: 'p2',
    detail:
      'Essential need already served at 92% satisfaction (like Excel or standard flight search). Hold parity unless a 10× disruptive innovation resets the entire satisfaction scale.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 49–54' }],
  },
];

export function ImportanceSatisfactionVisual() {
  const [selectedId, setSelectedId] = useState<string>('uber-taxi');
  const [disrupted, setDisrupted] = useState<boolean>(false);

  const rawSelected = OPP_POINTS.find((p) => p.id === selectedId) ?? OPP_POINTS[0];
  const effectiveSat = disrupted ? Math.max(0.12, +(rawSelected.sat * 0.55).toFixed(2)) : rawSelected.sat;
  const oppScore = +(rawSelected.imp * (1 - effectiveSat)).toFixed(2);
  const valDelivered = +(rawSelected.imp * effectiveSat).toFixed(2);
  const ulwick = +(rawSelected.imp * 10 + Math.max(rawSelected.imp * 10 - effectiveSat * 10, 0)).toFixed(1);

  const selectedNode: DiagramNode = {
    ...rawSelected,
    metric: `Delivered ${valDelivered} · Opp ${oppScore} · JTBD ${ulwick}`,
  };

  // Plot frame: x in [92, 680] (width 588), y in [28, 260] (height 232)
  // Reserve 34px at top and 24px at bottom so plotted labels never touch quadrant banner text
  const plotX = 92;
  const plotY = 28;
  const plotW = 588;
  const plotH = 232;
  const topLabelBand = 34;
  const bottomLabelBand = 24;
  const innerPlotH = plotH - topLabelBand - bottomLabelBand;

  const px = plotX + effectiveSat * plotW;
  const py = plotY + topLabelBand + (1 - rawSelected.imp) * innerPlotH;

  return (
    <DiagramFigure
      label="Figure 2.7 · Importance vs. Satisfaction & Visual Area Opportunity Math"
      hint="Click any plotted need or simulate 10× disruption"
      caption="Olsen’s area model maps Value Delivered = I × S (left rectangle) and Opportunity Headroom = I × (1 − S) (right green rectangle). Disruptive innovation shoves old leaders leftward."
      selectedNode={selectedNode}
      controls={
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={!disrupted ? 'true' : undefined}
            onClick={() => {
              if (disrupted) {
                playPageFlip();
                setDisrupted(false);
              }
            }}
          >
            Current Market
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={disrupted ? 'true' : undefined}
            onClick={() => {
              if (!disrupted) {
                playPageFlip();
                setDisrupted(true);
              }
            }}
          >
            10× Disruption
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 310"
        role="img"
        aria-label="Interactive Importance versus Satisfaction two-by-two scatter plot showing Value Delivered and Opportunity Headroom rectangles"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Quadrant Backgrounds */}
        <rect x={plotX} y={plotY} width={plotW / 2} height={plotH / 2} fill="var(--slab-lime-bg)" />
        <rect x={plotX + plotW / 2} y={plotY} width={plotW / 2} height={plotH / 2} fill="var(--slab-sky-bg)" />
        <rect x={plotX} y={plotY + plotH / 2} width={plotW} height={plotH / 2} fill="var(--color-surface-sunk)" />

        {/* Selected Value Delivered (Left) & Opportunity Headroom (Right) Area Rectangles */}
        <rect
          x={plotX}
          y={py}
          width={Math.max(0, px - plotX)}
          height={Math.max(0, plotY + plotH - py)}
          fill="var(--p2-main)"
          fillOpacity="0.16"
          stroke="var(--p2-main)"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <rect
          x={px}
          y={py}
          width={Math.max(0, plotX + plotW - px)}
          height={Math.max(0, plotY + plotH - py)}
          fill="var(--color-success)"
          fillOpacity="0.22"
          stroke="var(--color-success)"
          strokeWidth="2"
        />

        {/* Quadrant Dividers & Border */}
        <line x1={plotX + plotW / 2} y1={plotY} x2={plotX + plotW / 2} y2={plotY + plotH} stroke="var(--color-border-card)" strokeDasharray="5 4" />
        <line x1={plotX} y1={plotY + plotH / 2} x2={plotX + plotW} y2={plotY + plotH / 2} stroke="var(--color-border-card)" strokeDasharray="5 4" />
        <rect x={plotX} y={plotY} width={plotW} height={plotH} fill="none" stroke="var(--color-ink-border)" strokeWidth="2" />

        {/* Quadrant Labels */}
        <text x={plotX + 12} y={plotY + 20} fill="var(--color-success-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
          UPPER-LEFT: HIGH-OPPORTUNITY ZONE
        </text>
        <text x={plotX + plotW - 12} y={plotY + 20} textAnchor="end" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
          UPPER-RIGHT: COMPETITIVE / SERVED
        </text>
        <text x={plotX + plotW / 2} y={plotY + plotH - 12} textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          LOW IMPORTANCE ZONE · NOT WORTH CHASING
        </text>

        {/* Axis Titles */}
        <text x="386" y="294" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15">
          Satisfaction with Current Alternatives (Solution Space) →
        </text>
        <text
          x="26"
          y="144"
          textAnchor="middle"
          fill="var(--color-ink)"
          fontFamily="var(--font-display)"
          fontSize="15"
          transform="rotate(-90 26 144)"
        >
          Importance (Problem Space) →
        </text>

        {/* Plotted Clickable Points */}
        {OPP_POINTS.map((pt) => {
          const isSelected = pt.id === selectedId;
          const ptSat = disrupted ? Math.max(0.12, pt.sat * 0.55) : pt.sat;
          const cx = plotX + ptSat * plotW;
          const cy = plotY + topLabelBand + (1 - pt.imp) * innerPlotH;

          // Position each label cleanly above or below its dot so dashed/green grid lines never cross text
          let labelX = cx;
          let labelY = cy + 23;
          let labelAnchor: 'start' | 'middle' | 'end' = 'middle';

          if (pt.id === 'uber-taxi') {
            labelY = cy - 15;
            labelAnchor = 'middle';
          } else if (pt.id === 'feature-x') {
            labelY = cy + 23;
            labelX = disrupted ? cx : cx + 10;
            labelAnchor = disrupted ? 'middle' : 'start';
          } else if (pt.id === 'low-trap') {
            labelY = cy + 24;
            labelAnchor = 'middle';
          } else if (pt.id === 'already-won') {
            labelY = cy + 23;
            labelX = disrupted ? cx + 12 : cx + 6;
            labelAnchor = disrupted ? 'start' : 'end';
          }

          return (
            <g
              key={pt.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(pt.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(pt.id);
                }
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={isSelected ? 11 : 8}
                fill={isSelected ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth="2.4"
              />
              <text
                x={labelX}
                y={labelY}
                textAnchor={labelAnchor}
                fill="var(--color-ink)"
                stroke="var(--color-surface)"
                strokeWidth="4.5"
                strokeLinejoin="round"
                style={{ paintOrder: 'stroke' }}
                fontFamily="var(--font-sans)"
                fontSize="12"
                fontWeight="800"
              >
                {pt.shortName}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.3-B: Kano Shift Simulator & Olsen Value Proposition Matrix
   ═══════════════════════════════════════════════════════════════ */

const KANO_NODES: Record<string, DiagramNode> = {
  delighter: {
    id: 'delighter',
    title: 'Kano Delighters · Unexpected Wow (Shifts Downward Over Time)',
    metric: 'Yesterday’s Magic → Tomorrow’s Table Stakes',
    tone: 'p1',
    detail:
      'Absence causes zero dissatisfaction because users do not expect them; presence creates nonlinear delight (1980s cup holders, 1990s in-car GPS, Google Instant). Over time, competition pulls Delighters down into Performance and Must-Have.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 64–66' }],
  },
  performance: {
    id: 'performance',
    title: 'Kano Performance Benefits · “More Is Better” Linear Battleground',
    metric: 'Pick 1–2 To Win Best-in-Class',
    tone: 'p2',
    detail:
      'Linear satisfaction gain as performance improves (fuel economy in miles per gallon, search relevance, checkout speed). Cuil failed because losing on core Performance (relevance and latency) made its novelty irrelevant.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4–5, pp. 64, 71–74' }],
  },
  musthave: {
    id: 'musthave',
    title: 'Kano Must-Haves · Required Table Stakes',
    metric: 'Never Trade Away for Delighters',
    tone: 'p3',
    detail:
      'Meeting them yields neutral acceptance, while missing them kills adoption immediately (like car seat belts or B2B expense PDF receipts). Cover Must-Haves reliably without over-investing.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 4, pp. 63–65' }],
  },
  vpMust: {
    id: 'vpMust',
    title: 'Value Prop Matrix · Must-Haves Row (Match Table Stakes)',
    metric: 'Check Every Required Box',
    tone: 'p3',
    detail:
      'List every baseline requirement buyers expect from any real contender. Never claim “v2” on a Must-Have while trying to distract buyers with flashy Delighters.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 68–70' }],
  },
  vpPerf: {
    id: 'vpPerf',
    title: 'Value Prop Matrix · Performance Rows (Say No To Win 1–2)',
    metric: 'Strategy Means Saying No',
    tone: 'p2',
    detail:
      'Name real incumbents and score each row honestly (Low, Medium, High). Pick 1–2 core Performance rows to dominate best-in-class instead of claiming “High” on every row.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 68–74' }],
  },
  vpFuture: {
    id: 'vpFuture',
    title: 'Value Prop Matrix · “In 1 Year” Future Column (Flip Video Lesson)',
    metric: 'Skate Where Puck Will Be',
    tone: 'p4',
    detail:
      'Add an “In 1 Year” column including converging categories (like smartphones adding native HD video against Cisco’s $590M Flip Video Camera) so today’s Delighter commoditization never blindsides you.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 5, pp. 75–76' }],
  },
};

export function KanoFramingVisual() {
  const [selectedId, setSelectedId] = useState<string>('delighter');
  const [fastForward, setFastForward] = useState<boolean>(false);
  const selected = KANO_NODES[selectedId] ?? KANO_NODES.delighter;

  return (
    <DiagramFigure
      label="Figure 2.8 · Kano Downward Shift & Olsen’s Value Proposition Matrix"
      hint="Click any curve or matrix block; toggle +5 Years Shift"
      caption="Satisfy Must-Haves first, choose 1–2 Performance rows to dominate, and forecast “In 1 Year” as competitors copy yesterday’s Delighters into table stakes."
      selectedNode={selected}
      controls={
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={!fastForward ? 'true' : undefined}
            onClick={() => {
              if (fastForward) {
                playPageFlip();
                setFastForward(false);
              }
            }}
          >
            Today
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={fastForward ? 'true' : undefined}
            onClick={() => {
              if (!fastForward) {
                playPageFlip();
                setFastForward(true);
              }
            }}
          >
            +5 Years Shift
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 282"
        role="img"
        aria-label="Kano curves on the left showing Delighters, Performance, and Must-Haves shifting downward over time, paired with Olsen's Value Proposition Matrix strategy blocks on the right"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Left: Kano Coordinate Axes */}
        <line x1="48" y1="142" x2="414" y2="142" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <line x1="230" y1="24" x2="230" y2="254" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <text x="230" y="18" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          HIGH SATISFACTION ↑
        </text>
        <text x="410" y="135" textAnchor="end" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          NEED FULLY MET →
        </text>

        {/* Delighter Curve */}
        <g
          className="diagram-node"
          tabIndex={0}
          role="button"
          onClick={() => {
            playPageFlip();
            setSelectedId('delighter');
          }}
        >
          <path
            d="M 64 136 Q 248 134, 392 38"
            fill="none"
            stroke={selectedId === 'delighter' ? 'var(--color-ink-border)' : 'var(--color-success)'}
            strokeWidth={selectedId === 'delighter' ? '4.5' : '3'}
            strokeLinecap="round"
          />
          <text x="318" y="48" fill="var(--color-success-ink)" fontFamily="var(--font-display)" fontSize="14">
            Delighters
          </text>
        </g>

        {/* Performance Line */}
        <g
          className="diagram-node"
          tabIndex={0}
          role="button"
          onClick={() => {
            playPageFlip();
            setSelectedId('performance');
          }}
        >
          <line
            x1="70"
            y1="234"
            x2="390"
            y2="58"
            stroke={selectedId === 'performance' ? 'var(--color-ink-border)' : 'var(--p2-main)'}
            strokeWidth={selectedId === 'performance' ? '4.5' : '3'}
            strokeLinecap="round"
          />
          <text x="394" y="88" textAnchor="end" fill="var(--p2-ink)" fontFamily="var(--font-display)" fontSize="14">
            Performance
          </text>
        </g>

        {/* Must-Have Curve */}
        <g
          className="diagram-node"
          tabIndex={0}
          role="button"
          onClick={() => {
            playPageFlip();
            setSelectedId('musthave');
          }}
        >
          <path
            d="M 76 246 Q 190 156, 392 152"
            fill="none"
            stroke={selectedId === 'musthave' ? 'var(--color-ink-border)' : 'var(--color-error)'}
            strokeWidth={selectedId === 'musthave' ? '4.5' : '3'}
            strokeLinecap="round"
          />
          <text x="394" y="172" textAnchor="end" fill="var(--color-error-ink)" fontFamily="var(--font-display)" fontSize="14">
            Must-Haves
          </text>
        </g>

        {/* Animated Kano Shift Chip */}
        <rect
          x="104"
          y={fastForward ? 182 : 66}
          width="118"
          height="26"
          rx="13"
          fill="var(--note-yellow)"
          stroke="var(--color-ink-border)"
          strokeWidth="1.8"
          style={{ transition: 'y 280ms ease' }}
        />
        <text
          x="163"
          y={fastForward ? 199 : 83}
          textAnchor="middle"
          fill="#181d18"
          fontFamily="var(--font-mono)"
          fontSize="9.5"
          fontWeight="700"
        >
          {fastForward ? 'GPS = MUST-HAVE' : 'GPS = DELIGHTER'}
        </text>

        {/* Divider */}
        <line x1="436" y1="18" x2="436" y2="262" stroke="var(--color-divider)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Right: Olsen Value Proposition Matrix */}
        <text x="598" y="28" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="16">
          Olsen Value Proposition Matrix
        </text>
        {[
          {
            id: 'vpMust',
            y: 46,
            title: '1. Must-Haves · Match Table Stakes',
            sub: fastForward ? 'Now includes yesterday’s Delighters' : 'Cover every baseline requirement',
          },
          {
            id: 'vpPerf',
            y: 120,
            title: '2. Performance · Win 1–2 Rows',
            sub: 'Beat named rivals · Say no to the rest',
          },
          {
            id: 'vpFuture',
            y: 194,
            title: '3. Delighters + “In 1 Year” Column',
            sub: fastForward ? 'Watch converging threats (Flip Video!)' : 'Forecast where the puck will move',
          },
        ].map((item) => {
          const isSelected = selectedId === item.id;
          return (
            <g
              key={item.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(item.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(item.id);
                }
              }}
            >
              <rect
                x="454"
                y={item.y}
                width="288"
                height="62"
                rx="9"
                fill={isSelected ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke={item.id === 'vpFuture' && fastForward ? 'var(--color-error)' : 'var(--color-ink-border)'}
                strokeWidth={isSelected ? '2.5' : '1.8'}
              />
              <text x="468" y={item.y + 26} fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-display)" fontSize="14.5">
                {item.title}
              </text>
              <text x="468" y={item.y + 46} fill={isSelected ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
                {item.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.4-A: 60-Minute Discovery Interview Anatomy & Flub Fixer
   ═══════════════════════════════════════════════════════════════ */

interface FlubCard extends DiagramNode {
  shortFlub: string;
  phase: string;
}

const MODERATOR_FLUBS: FlubCard[] = [
  {
    id: 'flub-1',
    shortFlub: '“Isn’t this intuitive?”',
    phase: '0–15m Warm-Up',
    title: 'Flub 1 · Leading Question → Ask “What are your impressions?”',
    metric: 'Avoid Confirmation Bias',
    tone: 'p3',
    detail:
      'Leading phrasing pressures polite participants to agree. Stay strictly neutral and open-ended: “Walk me through what you see on this screen.”',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 157–158' }],
  },
  {
    id: 'flub-2',
    shortFlub: 'Breaking 3s Silence',
    phase: '15–55m Probe',
    title: 'Flub 2 · Suggesting Answers in Silence → Hold Quiet Space',
    metric: 'Silence Is a Tool',
    tone: 'p4',
    detail:
      'Asking “How would you sort this? By date?” contaminates the response. Ask the open question and stop talking while they think.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 158–159' }],
  },
  {
    id: 'flub-3',
    shortFlub: 'Rescuing a Confused User',
    phase: '15–55m Test',
    title: 'Flub 3 · Pointing to Buttons → Use the Moderator’s Judo Move',
    metric: 'Answer Q With Q',
    tone: 'p2',
    detail:
      'When asked “Should I click here?”, never rescue them. Deflect gently: “What would you expect to happen if you clicked there? Do what you’d do alone at home.”',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 158–160' }],
  },
  {
    id: 'flub-4',
    shortFlub: 'Pitching Mid-Call',
    phase: '15–55m Problem',
    title: 'Flub 4 · Convincing the Customer → Let Them Convince You',
    metric: '80% Listening Rule',
    tone: 'p3',
    detail:
      'Steve Blank warns: “Do not, I repeat, do not try to convince customers they have the problem.” Ask their #1 pain and magic-wand wish instead.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 61–62' }],
  },
  {
    id: 'flub-5',
    shortFlub: 'Asking Raw Revenue',
    phase: '5–12m Stats',
    title: 'Flub 5 · Awkward Exact Metrics → Offer Bracketed Ranges',
    metric: 'Mkrtchyan B2B Script',
    tone: 'p1',
    detail:
      'Prospects clam up when asked exact monthly spend. Offering brackets (<$10K / <$50K / <$100K / $250K+) unlocks candid sizing plus monthly workaround hours.',
    citations: [{ bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 32–39' }],
  },
  {
    id: 'flub-6',
    shortFlub: 'Trusting “Great Job!”',
    phase: '55–60m Wrap',
    title: 'Flub 6 · Polite Praise → Verify With Honest Wrap-Up Opt-Ins',
    metric: 'Commitment Proof',
    tone: 'p1',
    detail:
      'Add “Notify me at launch” and “Join future research” checkboxes on the receipt form (or Blank’s free-rollout → $1M anchor in B2B). If they praised you yet leave both blank, it was polite noise.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 160–161' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 69' },
    ],
  },
];

export function DiscoveryInterviewAnatomyVisual() {
  const [selectedId, setSelectedId] = useState<string>('flub-3');
  const selected = MODERATOR_FLUBS.find((f) => f.id === selectedId) ?? MODERATOR_FLUBS[2];

  return (
    <DiagramFigure
      label="Figure 2.11 · 60-Minute Discovery Interview Anatomy & Flub Fixer"
      hint="Click any Moderator Flub card to inspect the book fix"
      caption="Structure 1-on-1 trio sessions across Warm-Up (0–15m), Live Problem/Prototype Probe (15–55m), and Honest Wrap-Up (55–60m) while enforcing strict non-leading discipline."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 264"
        role="img"
        aria-label="Sixty-minute customer interview timeline paired with six clickable moderator flub cards"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Top 60-Minute Timeline Bar */}
        <rect x="20" y="18" width="180" height="46" rx="8" fill="var(--slab-gold-bg)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <text x="110" y="38" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          0–15 min · Warm-Up
        </text>
        <text x="110" y="54" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          BRACKETS &amp; CONTEXT
        </text>

        <rect x="208" y="18" width="380" height="46" rx="8" fill="var(--slab-sky-bg)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <text x="398" y="38" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          15–55 min · Workflow, Workarounds &amp; Think-Aloud
        </text>
        <text x="398" y="54" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          ZERO PITCHING · SILENCE · JUDO DEFLECTION · MAX 3 IN ROOM
        </text>

        <rect x="596" y="18" width="144" height="46" rx="8" fill="var(--slab-lime-bg)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <text x="668" y="38" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          55–60 min · Wrap
        </text>
        <text x="668" y="54" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          HONEST OPT-INS
        </text>

        <text x="20" y="88" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
          FIX THE MODERATOR FLUB (CLICK ANY CARD TO REVEAL THE UNBIASED REWRITE)
        </text>

        {/* 2×3 Grid of Clickable Flub Cards */}
        {MODERATOR_FLUBS.map((flub, idx) => {
          const col = idx % 3;
          const row = Math.floor(idx / 3);
          const x = 20 + col * 244;
          const y = 100 + row * 78;
          const isSelected = flub.id === selectedId;
          return (
            <g
              key={flub.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(flub.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(flub.id);
                }
              }}
            >
              <rect
                x={x}
                y={y}
                width="232"
                height="66"
                rx="8"
                fill={isSelected ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth={isSelected ? '2.5' : '1.7'}
              />
              <text x={x + 14} y={y + 22} fill={isSelected ? '#181d18' : 'var(--color-error-ink)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                FLUB #{idx + 1} · {flub.phase}
              </text>
              <text x={x + 14} y={y + 46} fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-display)" fontSize="15.5">
                {flub.shortFlub}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.4-B: Hard Evidence Ladder & Blank Two-Hand Verification
   ═══════════════════════════════════════════════════════════════ */

const EVIDENCE_TIERS: Array<DiagramNode & { rank: string; label: string }> = [
  {
    id: 'ev-5',
    rank: 'TIER 5 (GOLD)',
    label: '6 Paid Production Reference Customers',
    title: 'Strongest Proof · 6 Paid Reference Customers in 1 Target Market',
    metric: 'B2B PMF Unlocked',
    tone: 'p1',
    detail:
      'Cagan’s gold standard: real customers running ONE general product in production, paying real money, and voluntarily advocating publicly before scaling sales.',
    citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–204' }],
  },
  {
    id: 'ev-4',
    rank: 'TIER 4',
    label: 'Blank’s Two-Hand 3-for-3 Match',
    title: 'Exit Gate · Left Hand Top 3 Pains = Right Hand Top 3 Capabilities',
    metric: 'Exit Discovery Gate',
    tone: 'p2',
    detail:
      'Before moving from Discovery to Validation, top verified pains must match top planned product capabilities hand-for-hand. Cut unmatched pet features.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 71–75' }],
  },
  {
    id: 'ev-3',
    rank: 'TIER 3',
    label: 'Cobbled Workarounds & Misbehavior',
    title: 'Behavioral Signal · Level 4 Workarounds & Customer Misbehavior',
    metric: 'Unprompted Demand',
    tone: 'p4',
    detail:
      'Customers hacking spreadsheets or bending your text fields (like eBay’s “Everything Else” used-car boom) reveal urgent unmet demand without leading questions.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 43, pp. 217–219' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 35' },
    ],
  },
  {
    id: 'ev-2',
    rank: 'TIER 2',
    label: 'Honest Wrap-Up Opt-In & Pricing Anchor',
    title: 'Commitment Filter · Launch Opt-Ins & E.piphany Pricing Check',
    metric: 'Filters Polite Bias',
    tone: 'p4',
    detail:
      'Checks whether participants put real skin in the game (launch notifications, warm referrals, or naming a real budget ceiling) beyond friendly compliments.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 160–161' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 69' },
    ],
  },
  {
    id: 'ev-1',
    rank: 'TIER 1 (WEAK)',
    label: 'Polite Verbal Praise (“Cool Idea!”)',
    title: 'Weakest Signal · Compliments & Unpaid Beta Promises',
    metric: 'High False-Positive Risk',
    tone: 'p3',
    detail:
      'Never ship production code on “Sure, sounds helpful!” or “Put me on the free beta list.” Polite praise masks zero switching urgency.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, p. 160' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 31–34' },
    ],
  },
];

export function EvidenceReferenceLadderVisual() {
  const [selectedId, setSelectedId] = useState<string>('ev-5');
  const [twoHandAligned, setTwoHandAligned] = useState<boolean>(true);
  const selected = EVIDENCE_TIERS.find((e) => e.id === selectedId) ?? EVIDENCE_TIERS[0];

  return (
    <DiagramFigure
      label="Figure 2.12 · Hard Evidence Ladder & Blank’s Two-Hand Exit Gate"
      hint="Click any evidence rung or test the Two-Hand Gate"
      caption="Climb from polite verbal compliments to behavioral workarounds, Two-Hand verification, and six paid Reference Customers before turning on the sales machine."
      selectedNode={selected}
      controls={
        <button
          type="button"
          className="arena-filter-pill"
          data-active={!twoHandAligned ? 'true' : undefined}
          onClick={() => {
            playPageFlip();
            setTwoHandAligned((a) => !a);
            setSelectedId('ev-4');
          }}
        >
          {twoHandAligned ? 'Simulate Failed Two-Hand Match (Pet Features)' : 'Restore 3-for-3 Two-Hand Alignment ✓'}
        </button>
      }
    >
      <svg
        viewBox="0 0 760 284"
        role="img"
        aria-label="Five-tier Hard Evidence Ladder on the left paired with Steve Blank's Left-Hand versus Right-Hand Discovery Verification Gate on the right"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Left: 5-Rung Evidence Ladder */}
        <text x="20" y="22" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15.5">
          Hard Evidence Ladder (Top = Strongest)
        </text>
        {EVIDENCE_TIERS.map((tier, idx) => {
          const y = 36 + idx * 47;
          const isSelected = tier.id === selectedId;
          const fill = isSelected
            ? 'var(--note-yellow)'
            : idx === 0
              ? 'var(--slab-lime-bg)'
              : idx === 4
                ? 'var(--slab-blush-bg)'
                : 'var(--color-surface)';

          return (
            <g
              key={tier.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(tier.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(tier.id);
                }
              }}
            >
              <rect
                x="20"
                y={y}
                width="352"
                height="39"
                rx="8"
                fill={fill}
                stroke="var(--color-ink-border)"
                strokeWidth={isSelected ? '2.4' : '1.6'}
              />
              <text x="32" y={y + 16} fill={isSelected ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
                {tier.rank}
              </text>
              <text x="32" y={y + 32} fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12" fontWeight="800">
                {tier.label}
              </text>
            </g>
          );
        })}

        {/* Divider */}
        <line x1="392" y1="16" x2="392" y2="270" stroke="var(--color-divider)" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Right: Blank Two-Hand Verification Gate */}
        <text x="576" y="22" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15.5">
          Blank’s Two-Hand Exit Test
        </text>

        {/* Left Hand Card */}
        <rect x="410" y="38" width="156" height="170" rx="9" fill="var(--slab-gold-bg)" stroke="var(--color-ink-border)" strokeWidth="1.8" />
        <text x="488" y="60" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          LEFT HAND
        </text>
        <text x="488" y="76" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          TOP 3 PAINS
        </text>
        <text x="422" y="106" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          1. Slow Approvals
        </text>
        <text x="422" y="140" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          2. Missing Audits
        </text>
        <text x="422" y="174" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          3. Manual Billing
        </text>

        {/* Right Hand Card */}
        <rect
          x="584"
          y="38"
          width="156"
          height="170"
          rx="9"
          fill={twoHandAligned ? 'var(--slab-lime-bg)' : 'var(--slab-blush-bg)'}
          stroke={twoHandAligned ? 'var(--color-success)' : 'var(--color-error)'}
          strokeWidth="2"
        />
        <text x="662" y="60" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          RIGHT HAND
        </text>
        <text x="662" y="76" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          TOP 3 FEATURES
        </text>
        <text x="596" y="106" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          1. Approval Tracker ✓
        </text>
        <text x="596" y="140" fill={twoHandAligned ? 'var(--color-ink)' : 'var(--color-error-ink)'} fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          {twoHandAligned ? '2. Auto Audit Log ✓' : '2. AI Slack Bot ✗'}
        </text>
        <text x="596" y="174" fill={twoHandAligned ? 'var(--color-ink)' : 'var(--color-error-ink)'} fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          {twoHandAligned ? '3. Billing Sync ✓' : '3. 3D Avatars ✗'}
        </text>

        {/* Verdict Banner */}
        <rect
          x="410"
          y="222"
          width="330"
          height="42"
          rx="8"
          fill={twoHandAligned ? 'var(--slab-lime-bg)' : 'var(--slab-blush-bg)'}
          stroke={twoHandAligned ? 'var(--color-success)' : 'var(--color-error)'}
          strokeWidth="1.8"
        />
        <text
          x="575"
          y="247"
          textAnchor="middle"
          fill={twoHandAligned ? 'var(--color-success-ink)' : 'var(--color-error-ink)'}
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="700"
        >
          {twoHandAligned ? '3/3 MATCH · EXIT DISCOVERY TO VALIDATION ✓' : '1/3 MISMATCH · LOOP BACK TO DISCOVERY!'}
        </text>
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.1-B: Product Development Death Spiral vs. Customer Dev
   ═══════════════════════════════════════════════════════════════ */

const DEATH_SPIRAL_NODES: Record<string, DiagramNode> = {
  linear: {
    id: 'linear',
    title: 'Linear Product Development (Concept → First Customer Ship)',
    metric: 'Assumes Known Market',
    tone: 'p3',
    detail:
      'Works when launching a follow-on release into a proven market. Under startup uncertainty, using engineering dates to pace sales hiring and launch PR triggers Premature Scaling before anyone proves buyers will pay.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 5–11' }],
  },
  spiral: {
    id: 'spiral',
    title: 'The Startup Death Spiral (Webvan $800M Lesson)',
    metric: 'Avg VP Sales Tenure ~9 Mo',
    tone: 'p3',
    detail:
      'Staffing a full sales team and PR agency for First Customer Ship burns cash on unproven assumptions. Missed quotas trigger firing the VP of Sales, then VP of Marketing, then the CEO or collapse.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 1, pp. 9–13' }],
  },
  discovery: {
    id: 'discovery',
    title: 'Step 1 · Customer Discovery (Search Outside the Building)',
    metric: 'No Facts Inside Building',
    tone: 'p2',
    detail:
      'Turn founder beliefs into testable problem and customer hypotheses outside the building. Keep headcount small enough to fit in a phone booth while checking whether real pain exists.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 19–21; Ch. 3, pp. 33–40' }],
  },
  validation: {
    id: 'validation',
    title: 'Step 2 · Customer Validation & Recursive Backward Loop',
    metric: 'Repeatable Paid Orders Gate',
    tone: 'p4',
    detail:
      'Prove a repeatable sales playbook with paying Earlyvangelists. If orders do not repeat, loop straight back to Customer Discovery before scaling burn, saving runway for 2 to 3 planned pivots.',
    citations: [
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 19–22' },
      { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 33–37' },
    ],
  },
  scale: {
    id: 'scale',
    title: 'Steps 3 & 4 · Customer Creation & Company Building',
    metric: 'Scale Only After Proof',
    tone: 'p1',
    detail:
      'Ramp marketing demand and formal execution departments only after Customer Validation delivers repeatable paying customers and a verified financial model.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 2, pp. 21–28' }],
  },
};

export function ProductDeathSpiralVsCustDevVisual() {
  const [mode, setMode] = useState<'custdev' | 'spiral'>('custdev');
  const [selectedId, setSelectedId] = useState<string>('validation');
  const selected = DEATH_SPIRAL_NODES[selectedId] ?? DEATH_SPIRAL_NODES.validation;

  return (
    <DiagramFigure
      label="Figure 2.2 · Product Development Death Spiral vs. Recursive Customer Development"
      hint="Toggle operating modes and click any stage"
      caption="Linear engineering schedules punish backward pivots and trigger premature scaling; recursive Customer Development gates sales spend behind repeatable paid orders."
      selectedNode={selected}
      controls={
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'custdev' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setMode('custdev');
              setSelectedId('validation');
            }}
          >
            Recursive Customer Dev (Safe)
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'spiral' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setMode('spiral');
              setSelectedId('spiral');
            }}
          >
            Linear Launch (Death Spiral)
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 250"
        role="img"
        aria-label="Comparison between the linear Product Development Death Spiral and Steve Blank's recursive four-step Customer Development model with its backward pivot loop"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {mode === 'custdev' ? (
          <>
            <text x="24" y="24" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15.5">
              Steve Blank’s Four Steps: Search First, Scale Only After Validation
            </text>

            {/* Search Zone dashed enclosure */}
            <rect
              x="20"
              y="38"
              width="374"
              height="188"
              rx="12"
              fill="var(--slab-gold-bg)"
              fillOpacity="0.45"
              stroke="var(--p4-border)"
              strokeWidth="1.6"
              strokeDasharray="6 4"
            />
            <text x="36" y="58" fill="var(--p4-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              SEARCH PHASE · TINY BURN (“PHONE-BOOTH TEAM”)
            </text>

            {/* Step 1: Discovery */}
            <g
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={selectedId === 'discovery'}
              onClick={() => {
                playPageFlip();
                setSelectedId('discovery');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId('discovery');
                }
              }}
            >
              <rect
                x="36"
                y="74"
                width="154"
                height="84"
                rx="10"
                fill={selectedId === 'discovery' ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth={selectedId === 'discovery' ? '2.4' : '1.8'}
              />
              <text x="113" y="98" textAnchor="middle" fill={selectedId === 'discovery' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                STEP 1
              </text>
              <text x="113" y="120" textAnchor="middle" fill={selectedId === 'discovery' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="13" fontWeight="800">
                Customer
              </text>
              <text x="113" y="138" textAnchor="middle" fill={selectedId === 'discovery' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="13" fontWeight="800">
                Discovery
              </text>
            </g>

            {/* Arrow 1 -> 2 */}
            <line x1="190" y1="116" x2="222" y2="116" stroke="var(--color-ink-border)" strokeWidth="2" />
            <polygon points="222,111 230,116 222,121" fill="var(--color-ink-border)" />

            {/* Step 2: Validation */}
            <g
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={selectedId === 'validation'}
              onClick={() => {
                playPageFlip();
                setSelectedId('validation');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId('validation');
                }
              }}
            >
              <rect
                x="230"
                y="74"
                width="150"
                height="84"
                rx="10"
                fill={selectedId === 'validation' ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth={selectedId === 'validation' ? '2.4' : '1.8'}
              />
              <text x="305" y="98" textAnchor="middle" fill={selectedId === 'validation' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                STEP 2
              </text>
              <text x="305" y="120" textAnchor="middle" fill={selectedId === 'validation' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="13" fontWeight="800">
                Customer
              </text>
              <text x="305" y="138" textAnchor="middle" fill={selectedId === 'validation' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="13" fontWeight="800">
                Validation
              </text>
            </g>

            {/* Backward Recursive Pivot Loop */}
            <path
              d="M 305 158 C 305 204, 113 204, 113 164"
              fill="none"
              stroke="var(--p4-main)"
              strokeWidth="2.4"
              strokeDasharray="6 3"
            />
            <polygon points="108,167 113,158 118,167" fill="var(--p4-main)" />
            <rect x="132" y="182" width="154" height="22" rx="6" fill="var(--color-surface)" stroke="var(--p4-border)" strokeWidth="1.2" />
            <text x="209" y="197" textAnchor="middle" fill="var(--p4-ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              PIVOT LOOP IF NO REPEAT SALES
            </text>

            {/* Gate Arrow 2 -> 3 */}
            <line x1="380" y1="116" x2="434" y2="116" stroke="var(--color-success)" strokeWidth="2.4" />
            <polygon points="434,111 442,116 434,121" fill="var(--color-success)" />
            <text x="411" y="102" textAnchor="middle" fill="var(--color-success-ink)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
              PAID
            </text>
            <text x="411" y="132" textAnchor="middle" fill="var(--color-success-ink)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
              GATE
            </text>

            {/* Execute Zone */}
            <rect
              x="442"
              y="38"
              width="298"
              height="188"
              rx="12"
              fill="var(--slab-lime-bg)"
              fillOpacity="0.45"
              stroke="var(--p2-border)"
              strokeWidth="1.6"
            />
            <text x="458" y="58" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              EXECUTE PHASE · SCALE AFTER PROOF
            </text>

            {/* Step 3 & 4 */}
            <g
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={selectedId === 'scale'}
              onClick={() => {
                playPageFlip();
                setSelectedId('scale');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId('scale');
                }
              }}
            >
              <rect
                x="458"
                y="74"
                width="124"
                height="84"
                rx="10"
                fill={selectedId === 'scale' ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth={selectedId === 'scale' ? '2.4' : '1.8'}
              />
              <text x="520" y="98" textAnchor="middle" fill={selectedId === 'scale' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                STEP 3
              </text>
              <text x="520" y="120" textAnchor="middle" fill={selectedId === 'scale' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
                Customer
              </text>
              <text x="520" y="138" textAnchor="middle" fill={selectedId === 'scale' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
                Creation
              </text>

              <line x1="582" y1="116" x2="600" y2="116" stroke="var(--color-ink-border)" strokeWidth="2" />
              <polygon points="600,111 607,116 600,121" fill="var(--color-ink-border)" />

              <rect
                x="607"
                y="74"
                width="118"
                height="84"
                rx="10"
                fill={selectedId === 'scale' ? 'var(--note-yellow)' : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth={selectedId === 'scale' ? '2.4' : '1.8'}
              />
              <text x="666" y="98" textAnchor="middle" fill={selectedId === 'scale' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                STEP 4
              </text>
              <text x="666" y="120" textAnchor="middle" fill={selectedId === 'scale' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
                Company
              </text>
              <text x="666" y="138" textAnchor="middle" fill={selectedId === 'scale' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
                Building
              </text>
            </g>
            <text x="591" y="198" textAnchor="middle" fill="var(--p2-ink)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700">
              Hire reps &amp; launch PR only once buying repeats ✓
            </text>
          </>
        ) : (
          <>
            <text x="24" y="24" fill="var(--color-error-ink)" fontFamily="var(--font-display)" fontSize="15.5">
              Linear Product Development Trap: Premature Scaling → Death Spiral
            </text>

            {/* Top Linear Engineering Bar */}
            <g
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={selectedId === 'linear'}
              onClick={() => {
                playPageFlip();
                setSelectedId('linear');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId('linear');
                }
              }}
            >
              {['1. Concept', '2. Build Spec', '3. Alpha / Beta', '4. First Customer Ship'].map((lbl, idx) => {
                const x = 24 + idx * 182;
                return (
                  <g key={lbl}>
                    <rect
                      x={x}
                      y="44"
                      width="162"
                      height="52"
                      rx="9"
                      fill={selectedId === 'linear' ? 'var(--note-yellow)' : 'var(--color-surface)'}
                      stroke="var(--color-ink-border)"
                      strokeWidth={selectedId === 'linear' ? '2.4' : '1.6'}
                    />
                    <text x={x + 81} y="74" textAnchor="middle" fill={selectedId === 'linear' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
                      {lbl}
                    </text>
                    {idx < 3 && (
                      <>
                        <line x1={x + 162} y1="70" x2={x + 176} y2="70" stroke="var(--color-ink-border)" strokeWidth="2" />
                        <polygon points={`${x + 176},65 ${x + 182},70 ${x + 176},75`} fill="var(--color-ink-border)" />
                      </>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Downward drop into Death Spiral */}
            <line x1="651" y1="96" x2="651" y2="128" stroke="var(--color-error)" strokeWidth="2.4" />
            <polygon points="646,126 651,134 656,126" fill="var(--color-error)" />

            <g
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={selectedId === 'spiral'}
              onClick={() => {
                playPageFlip();
                setSelectedId('spiral');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId('spiral');
                }
              }}
            >
              <rect
                x="24"
                y="134"
                width="712"
                height="96"
                rx="12"
                fill={selectedId === 'spiral' ? 'var(--note-yellow)' : 'var(--slab-blush-bg)'}
                stroke="var(--color-error)"
                strokeWidth={selectedId === 'spiral' ? '2.4' : '1.8'}
              />
              <text x="44" y="160" fill={selectedId === 'spiral' ? '#181d18' : 'var(--color-error-ink)'} fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
                THE DEATH SPIRAL (FLAWS 5–8 · NO CUSTOMER VALIDATION GATE)
              </text>
              <text x="44" y="186" fill={selectedId === 'spiral' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
                Hire Sales &amp; PR for Ship Date → Miss Quota → Fire VP Sales (~9 mo) → Fire VP Marketing → Cash Collapse
              </text>
              <text x="44" y="210" fill={selectedId === 'spiral' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-sans)" fontSize="11.5">
                Example: Webvan spent $40M on warehouses and signed $1B Bechtel deal before proving repeatable order density.
              </text>
            </g>
          </>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.2-A: Blank's Six-Role B2B Buying Committee Map
   ═══════════════════════════════════════════════════════════════ */

interface BuyingRoleNode extends DiagramNode {
  shortRole: string;
  actor: string;
  x: number;
  y: number;
  riskTag: string;
}

const SIX_ROLES: BuyingRoleNode[] = [
  {
    id: 'end-user',
    shortRole: '1. End User',
    actor: 'Branch Teller',
    x: 24,
    y: 44,
    riskTag: 'Adopts or abandons',
    title: 'End User (Branch Teller) · Daily Friction',
    metric: 'Non-Use Veto',
    tone: 'p2',
    detail:
      'Faces impatient payday lines every Friday. Often holds the least budget power in enterprise sales, yet will sink any rollout that adds clicks or fails under pressure.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44, 46' }],
  },
  {
    id: 'influencer',
    shortRole: '2. Influencer',
    actor: 'Retail Ops Analyst',
    x: 24,
    y: 122,
    riskTag: 'Shapes vendor specs',
    title: 'Influencer (Retail Ops Analyst) · Technical Criteria',
    metric: 'Shortlist Voice',
    tone: 'p1',
    detail:
      'Holds a clear stake in staffing overtime and branch throughput. Influences the shortlist requirements before the Economic Buyer ever sees your final proposal.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 44' }],
  },
  {
    id: 'recommender',
    shortRole: '3. Recommender',
    actor: 'Branch Manager',
    x: 24,
    y: 200,
    riskTag: 'Champions pilot',
    title: 'Recommender (Branch Manager) · Queue Speed',
    metric: 'Internal Champion',
    tone: 'p4',
    detail:
      'Feels lobby crowding firsthand and recommends which vendor runs a branch pilot. Wants faster check processing without disruptive multi-week teller retraining.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44–46' }],
  },
  {
    id: 'economic-buyer',
    shortRole: '4. Economic Buyer',
    actor: 'Regional SVP / CFO',
    x: 546,
    y: 44,
    riskTag: 'Controls budget',
    title: 'Economic Buyer · Blank’s Figure 3.4 Payback Math',
    metric: '<6 Mo Payback',
    tone: 'p2',
    detail:
      'Controls funds and demands concrete ROI: $500K lost revenue per branch at 4% gross margin equals $20K per branch, or $2M/year saved across 100 branches versus $900K Year-1 total cost.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 44, 49' }],
  },
  {
    id: 'decision-maker',
    shortRole: '5. Decision Maker',
    actor: 'Bank President',
    x: 546,
    y: 122,
    riskTag: 'Signs final deal',
    title: 'Decision Maker (Bank President) · Final Approval',
    metric: 'Ultimate Sign-Off',
    tone: 'p1',
    detail:
      'Holds ultimate authority to approve or cancel the purchase regardless of lower-level opinions. Cares about enterprise-wide deposit attrition and executive payback certainty.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 45–46' }],
  },
  {
    id: 'saboteur',
    shortRole: '6. Saboteur',
    actor: 'Legacy IT Lead',
    x: 546,
    y: 200,
    riskTag: 'Silent deal killer',
    title: 'Saboteur (Legacy IT Lead) · Status-Quo Veto',
    metric: 'High Veto Risk',
    tone: 'p3',
    detail:
      'Feels threatened by fragile core-database integrations or lost headcount control. You will not look for Saboteurs, Blank warns, yet they see you coming; neutralize their risk in Week 1.',
    citations: [{ bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, p. 45' }],
  },
];

export function EnterpriseSixRoleMapVisual() {
  const [selectedId, setSelectedId] = useState<string>('saboteur');
  const [coverageMode, setCoverageMode] = useState<'all-six' | 'user-only'>('all-six');
  const selected = SIX_ROLES.find((r) => r.id === selectedId) ?? SIX_ROLES[5];

  return (
    <DiagramFigure
      label="Figure 2.4 · Blank’s Six-Role B2B Buying Web (100-Branch Retail Bank)"
      hint="Click any role or toggle User-Only vs. Full 6-Role Coverage"
      caption="One operational problem creates six distinct buying motives. Winning End Users alone stalls deals whenever the Economic Buyer’s ROI or a Saboteur’s veto goes unaddressed."
      selectedNode={selected}
      controls={
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={coverageMode === 'all-six' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setCoverageMode('all-six');
            }}
          >
            Full 6-Role Coverage (Closes)
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={coverageMode === 'user-only' ? 'true' : undefined}
            onClick={() => {
              playPageFlip();
              setCoverageMode('user-only');
              setSelectedId('saboteur');
            }}
          >
            End-User-Only Pitch (Blocked)
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 282"
        role="img"
        aria-label="Six-role enterprise buying committee web showing End User, Influencer, Recommender, Economic Buyer, Decision Maker, and Saboteur around a central enterprise deal"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <text x="380" y="22" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15">
          Every Role Feels a Different Pain From the Exact Same Problem
        </text>

        {/* Spokes from each role to center */}
        {SIX_ROLES.map((r) => {
          const isLeft = r.x < 300;
          const x1 = isLeft ? r.x + 190 : r.x;
          const y1 = r.y + 30;
          const x2 = isLeft ? 286 : 474;
          const y2 = 152;
          const isBlocked = coverageMode === 'user-only' && (r.id === 'saboteur' || r.id === 'economic-buyer' || r.id === 'decision-maker');
          return (
            <line
              key={`spoke-${r.id}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isBlocked ? 'var(--color-error)' : 'var(--color-ink-border)'}
              strokeWidth={isBlocked ? '2.2' : '1.6'}
              strokeDasharray={isBlocked ? '5 4' : undefined}
            />
          );
        })}

        {/* Center Deal Hub */}
        <rect
          x="286"
          y="96"
          width="188"
          height="112"
          rx="14"
          fill={coverageMode === 'all-six' ? 'var(--slab-lime-bg)' : 'var(--slab-blush-bg)'}
          stroke={coverageMode === 'all-six' ? 'var(--color-success)' : 'var(--color-error)'}
          strokeWidth="2.2"
        />
        <text x="380" y="122" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          100-BRANCH BANK DEAL
        </text>
        <text x="380" y="146" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          {coverageMode === 'all-six' ? 'DEAL APPROVED ✓' : 'STALLED IN IT / CFO'}
        </text>
        <text x="380" y="170" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          $2.0M/yr Saved vs. $900K Yr 1
        </text>
        <text x="380" y="190" textAnchor="middle" fill={coverageMode === 'all-six' ? 'var(--color-success-ink)' : 'var(--color-error-ink)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          {coverageMode === 'all-six' ? '<6 MONTH PAYBACK' : 'VETOED BY SABOTEUR'}
        </text>

        {/* Six Role Cards */}
        {SIX_ROLES.map((role) => {
          const isSelected = role.id === selectedId;
          const isDanger = role.id === 'saboteur';
          const fill = isSelected
            ? 'var(--note-yellow)'
            : isDanger
              ? 'var(--slab-blush-bg)'
              : 'var(--color-surface)';

          return (
            <g
              key={role.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => {
                playPageFlip();
                setSelectedId(role.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(role.id);
                }
              }}
            >
              <rect
                x={role.x}
                y={role.y}
                width="190"
                height="60"
                rx="9"
                fill={fill}
                stroke={isDanger && !isSelected ? 'var(--color-error)' : 'var(--color-ink-border)'}
                strokeWidth={isSelected ? '2.4' : '1.6'}
              />
              <text x={role.x + 12} y={role.y + 19} fill={isSelected ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                {role.shortRole.toUpperCase()}
              </text>
              <text x={role.x + 12} y={role.y + 37} fill={isSelected ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
                {role.actor}
              </text>
              <text x={role.x + 12} y={role.y + 52} fill={isSelected ? '#181d18' : isDanger ? 'var(--color-error-ink)' : 'var(--color-ink-muted)'} fontFamily="var(--font-sans)" fontSize="10.5">
                {role.riskTag}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.3-C: Cagan Right-Sized Bet Framing & Value-Risk Gate
   ═══════════════════════════════════════════════════════════════ */

const FRAMING_NODES: Record<string, DiagramNode> = {
  assessment: {
    id: 'assessment',
    title: 'Opportunity Assessment (Standard Features · A Few Minutes)',
    metric: '4 Focused Questions',
    tone: 'p2',
    detail:
      'Covers the vast majority of product work. Answers just four questions before discovery begins: Business Objective, Key Results, Customer Problem, and Target Market.',
    citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 35, pp. 179–181' }],
  },
  letter: {
    id: 'letter',
    title: 'Customer Letter + CEO Reply (Major Redesigns)',
    metric: 'Multi-Objective Alignment',
    tone: 'p1',
    detail:
      'Adapted by Walker Lockhart at Nordstrom from Amazon’s Working Backward press release. Builds vivid persona empathy across multiple goals without locking premature UI widgets.',
    citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 36, pp. 183–185' }],
  },
  canvas: {
    id: 'canvas',
    title: 'Startup Canvas (Brand-New Product or Venture Only)',
    metric: '9-Box Business Map',
    tone: 'p4',
    detail:
      'Useful when launching a brand-new business where channels, pricing, and costs are unknown. Mostly redundant inside an existing company, and never a substitute for clearing Value Risk.',
    citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 187–188' }],
  },
  valueGate: {
    id: 'valueGate',
    title: 'Cagan’s #1 Rule: Clear Value Risk Before Secondary Canvas Math',
    metric: 'Substantially Better > Parity',
    tone: 'p3',
    detail:
      'Pricing tiers, partner margins, and cost spreadsheets remain academic until prototypes prove customers will actually switch from their current habit for a substantially better solution.',
    citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 37, pp. 188–190' }],
  },
};

export function OpportunityFramingCanvasVisual() {
  const [betSize, setBetSize] = useState<'standard' | 'redesign' | 'venture'>('standard');
  const [selectedId, setSelectedId] = useState<string>('assessment');
  const selected = FRAMING_NODES[selectedId] ?? FRAMING_NODES.assessment;

  const activeTool = betSize === 'standard' ? 'assessment' : betSize === 'redesign' ? 'letter' : 'canvas';

  return (
    <DiagramFigure
      label="Figure 2.9 · Right-Sized Bet Framing & Cagan’s Value-Risk Gate"
      hint="Choose a bet size or click any card to inspect"
      caption="Size your framing artifact to the initiative, remember alignment is not demand proof, and test Value Risk before optimizing pricing or channel spreadsheets."
      selectedNode={selected}
      controls={
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {(
            [
              ['standard', 'Standard Feature', 'assessment'],
              ['redesign', 'Major Redesign', 'letter'],
              ['venture', 'Brand-New Venture', 'canvas'],
            ] as const
          ).map(([key, text, nodeKey]) => (
            <button
              key={key}
              type="button"
              className="arena-filter-pill"
              data-active={betSize === key ? 'true' : undefined}
              onClick={() => {
                playPageFlip();
                setBetSize(key);
                setSelectedId(nodeKey);
              }}
            >
              {text}
            </button>
          ))}
        </div>
      }
    >
      <svg
        viewBox="0 0 760 256"
        role="img"
        aria-label="Cagan's three right-sized discovery framing artifacts on the left feeding into the mandatory Value Risk prototype gate before secondary pricing and channel optimization"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <text x="24" y="22" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15">
          1. Match Framing Weight to Bet Size
        </text>
        <text x="416" y="22" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15">
          2. Attack Risks in Right Order
        </text>

        {(
          [
            { id: 'assessment', y: 40, tag: 'TYPICAL WORK · A FEW MIN', name: 'Opportunity Assessment', sub: '4 Questions: Objective, KRs, Problem, Target' },
            { id: 'letter', y: 112, tag: 'LARGE REDESIGN · MULTI-GOAL', name: 'Customer Letter + CEO Reply', sub: 'Imagined persona outcome (Nordstrom / Amazon)' },
            { id: 'canvas', y: 184, tag: 'NEW BUSINESS · FULL MODEL', name: '1-Page Startup Canvas', sub: 'Value, channels, pricing & cost hypotheses' },
          ] as const
        ).map((item) => {
          const isMatch = activeTool === item.id;
          const isSel = selectedId === item.id;
          return (
            <g
              key={item.id}
              className="diagram-node"
              tabIndex={0}
              role="button"
              aria-pressed={isSel}
              onClick={() => {
                playPageFlip();
                setSelectedId(item.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(item.id);
                }
              }}
            >
              <rect
                x="24"
                y={item.y}
                width="326"
                height="58"
                rx="9"
                fill={isSel ? 'var(--note-yellow)' : isMatch ? 'var(--slab-lime-bg)' : 'var(--color-surface)'}
                stroke={isMatch ? 'var(--color-success)' : 'var(--color-ink-border)'}
                strokeWidth={isSel || isMatch ? '2.2' : '1.4'}
              />
              <text x="38" y={item.y + 18} fill={isSel ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
                {item.tag} {isMatch ? '· RECOMMENDED' : ''}
              </text>
              <text x="38" y={item.y + 36} fill={isSel ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="13" fontWeight="800">
                {item.name}
              </text>
              <text x="38" y={item.y + 51} fill={isSel ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-sans)" fontSize="10.5">
                {item.sub}
              </text>
            </g>
          );
        })}

        {/* Arrow from active framing tool into Value Risk Gate */}
        <line x1="350" y1="141" x2="404" y2="141" stroke="var(--color-ink-border)" strokeWidth="2.2" />
        <polygon points="404,136 412,141 404,146" fill="var(--color-ink-border)" />

        {/* Right Panel: Value Risk Gate FIRST */}
        <g
          className="diagram-node"
          tabIndex={0}
          role="button"
          aria-pressed={selectedId === 'valueGate'}
          onClick={() => {
            playPageFlip();
            setSelectedId('valueGate');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              playPageFlip();
              setSelectedId('valueGate');
            }
          }}
        >
          <rect
            x="414"
            y="40"
            width="322"
            height="112"
            rx="11"
            fill={selectedId === 'valueGate' ? 'var(--note-yellow)' : 'var(--slab-blush-bg)'}
            stroke="var(--color-error)"
            strokeWidth={selectedId === 'valueGate' ? '2.4' : '2'}
          />
          <text x="430" y="64" fill={selectedId === 'valueGate' ? '#181d18' : 'var(--color-error-ink)'} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
            FIRST GATE · CONQUER VALUE RISK
          </text>
          <text x="430" y="88" fill={selectedId === 'valueGate' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="13.5" fontWeight="800">
            Prove Switch-Worthy Customer Value
          </text>
          <text x="430" y="110" fill={selectedId === 'valueGate' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="11.5">
            • Framing aligns teammates; it never proves demand.
          </text>
          <text x="430" y="130" fill={selectedId === 'valueGate' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="11.5">
            • Must beat current habit substantially, not parity.
          </text>
        </g>

        {/* Down arrow to Secondary Business Boxes */}
        <line x1="575" y1="152" x2="575" y2="178" stroke="var(--color-ink-border)" strokeWidth="2" />
        <polygon points="570,176 575,184 580,176" fill="var(--color-ink-border)" />

        <rect x="414" y="184" width="322" height="58" rx="9" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="1.6" strokeDasharray="5 3" />
        <text x="430" y="206" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          THEN OPTIMIZE SECONDARY BOXES
        </text>
        <text x="430" y="226" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
          Pricing Tiers · Partner Channels · Unit Cost Models
        </text>
      </svg>
    </DiagramFigure>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VISUAL 2.4-A: Weekly Recruiting Pipeline & 6-Reference Cohort
   ═══════════════════════════════════════════════════════════════ */

const RECRUITING_NODES: Record<string, DiagramNode> = {
  screener: {
    id: 'screener',
    title: 'Behavioral Screener (Filter Out Wrong Users Upfront)',
    metric: 'Action Over Demographics',
    tone: 'p2',
    detail:
      'Screen candidates on verified past behavior (such as placing two self-directed trades in the last 60 days) rather than age or title alone, and keep every session strictly 1-on-1.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 144, 148–150' }],
  },
  blind: {
    id: 'blind',
    title: 'Blind Weekly Scheduling & Pattern Saturation',
    metric: '7–10 B2B · 40–50 B2C',
    tone: 'p1',
    detail:
      'Auto-book 2 to 3 slots every week before mockups exist (plus a 10% no-show buffer) so the Scheduling Trap never stalls discovery. For B2B outreach, 50 warm calls (10/day) yield 5 to 10 visits.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 150–151' },
      { bookId: 'four-steps', bookShortTitle: 'Four Steps', location: 'Ch. 3, pp. 59–60' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 29–31' },
    ],
  },
  refs: {
    id: 'refs',
    title: 'Cagan’s Customer Discovery Program (6 Paid Reference Customers)',
    metric: '1 Target Vertical · 1 Product',
    tone: 'p4',
    detail:
      'Recruit 6 to 8 desperate prospects inside one Single Target Market with zero custom-dev contracts. Six real buyers running live in production, paying money, and praising publicly proves B2B fit.',
    citations: [{ bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 39, pp. 196–204' }],
  },
};

export function DiscoveryRecruitingCohortsVisual() {
  const [selectedId, setSelectedId] = useState<string>('refs');
  const [viewTrap, setViewTrap] = useState<boolean>(false);
  const selected = RECRUITING_NODES[selectedId] ?? RECRUITING_NODES.refs;

  return (
    <DiagramFigure
      label="Figure 2.10 · Continuous Weekly Recruiting vs. B2B Reference Cohort"
      hint="Click any stage or inspect common recruiting traps"
      caption="Run Blind Weekly 1-on-1 recruiting for ongoing discovery, and pair major B2B bets with 6 paid production Reference Customers in one target vertical."
      selectedNode={selected}
      controls={
        <button
          type="button"
          className="arena-filter-pill"
          data-active={viewTrap ? 'true' : undefined}
          onClick={() => {
            playPageFlip();
            setViewTrap((v) => !v);
          }}
        >
          {viewTrap ? 'Show Healthy Recruiting System ✓' : 'Show Common Recruiting Traps'}
        </button>
      }
    >
      <svg
        viewBox="0 0 760 250"
        role="img"
        aria-label="Two-track discovery recruiting architecture showing continuous weekly Blind Scheduling on top and Cagan's six-reference-customer B2B program on the bottom"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Track 1: Weekly Cadence */}
        <text x="24" y="24" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          Track A · Ongoing Weekly Cadence (Olsen, Blank &amp; Mkrtchyan)
        </text>

        <g
          className="diagram-node"
          tabIndex={0}
          role="button"
          aria-pressed={selectedId === 'screener'}
          onClick={() => {
            playPageFlip();
            setSelectedId('screener');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              playPageFlip();
              setSelectedId('screener');
            }
          }}
        >
          <rect
            x="24"
            y="36"
            width="224"
            height="72"
            rx="9"
            fill={selectedId === 'screener' ? 'var(--note-yellow)' : viewTrap ? 'var(--slab-blush-bg)' : 'var(--color-surface)'}
            stroke={viewTrap ? 'var(--color-error)' : 'var(--color-ink-border)'}
            strokeWidth={selectedId === 'screener' ? '2.4' : '1.6'}
          />
          <text x="38" y="56" fill={selectedId === 'screener' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            {viewTrap ? 'TRAP · GROUPTHINK' : '1. BEHAVIORAL SCREENER'}
          </text>
          <text x="38" y="76" fill={selectedId === 'screener' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
            {viewTrap ? '8–10 Person Focus Group' : 'Strict 1-on-1 Target Filter'}
          </text>
          <text x="38" y="95" fill={selectedId === 'screener' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-sans)" fontSize="10.5">
            {viewTrap ? 'Loud voices warp honesty' : 'Verified recent actions, not age'}
          </text>
        </g>

        <line x1="248" y1="72" x2="278" y2="72" stroke="var(--color-ink-border)" strokeWidth="2" />
        <polygon points="278,67 286,72 278,77" fill="var(--color-ink-border)" />

        <g
          className="diagram-node"
          tabIndex={0}
          role="button"
          aria-pressed={selectedId === 'blind'}
          onClick={() => {
            playPageFlip();
            setSelectedId('blind');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              playPageFlip();
              setSelectedId('blind');
            }
          }}
        >
          <rect
            x="286"
            y="36"
            width="450"
            height="72"
            rx="9"
            fill={selectedId === 'blind' ? 'var(--note-yellow)' : viewTrap ? 'var(--slab-blush-bg)' : 'var(--slab-sky-bg)'}
            stroke={viewTrap ? 'var(--color-error)' : 'var(--color-ink-border)'}
            strokeWidth={selectedId === 'blind' ? '2.4' : '1.6'}
          />
          <text x="302" y="56" fill={selectedId === 'blind' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            {viewTrap ? 'TRAP · SCHEDULING DELAY' : '2. BLIND WEEKLY CADENCE & WARM OUTREACH'}
          </text>
          <text x="302" y="76" fill={selectedId === 'blind' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="800">
            {viewTrap ? 'Scramble After Mockups → Skip Testing' : '2–3 Auto-Booked Slots/Wk (+10% Cushion) · 50 Calls → 5–10 Visits'}
          </text>
          <text x="302" y="95" fill={selectedId === 'blind' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-sans)" fontSize="10.5">
            {viewTrap ? 'Teams ship unvalidated screens to meet sprint dates' : 'Saturation: ~7–10 B2B calls or ~40–50 consumer calls'}
          </text>
        </g>

        {/* Track 2: B2B Customer Discovery Program */}
        <text x="24" y="140" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
          Track B · Major B2B Launch Proof (Cagan’s Customer Discovery Program)
        </text>

        <g
          className="diagram-node"
          tabIndex={0}
          role="button"
          aria-pressed={selectedId === 'refs'}
          onClick={() => {
            playPageFlip();
            setSelectedId('refs');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              playPageFlip();
              setSelectedId('refs');
            }
          }}
        >
          <rect
            x="24"
            y="152"
            width="712"
            height="80"
            rx="10"
            fill={selectedId === 'refs' ? 'var(--note-yellow)' : viewTrap ? 'var(--slab-blush-bg)' : 'var(--slab-lime-bg)'}
            stroke={viewTrap ? 'var(--color-error)' : 'var(--color-success)'}
            strokeWidth={selectedId === 'refs' ? '2.4' : '1.8'}
          />
          <text x="40" y="174" fill={selectedId === 'refs' ? '#181d18' : viewTrap ? 'var(--color-error-ink)' : 'var(--color-success-ink)'} fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
            {viewTrap ? 'TRAP · MIXED VERTICALS + CUSTOM-DEV CASH' : 'SINGLE TARGET MARKET · 6–8 DESPERATE PROSPECTS → 6 PAID REFERENCES'}
          </text>
          <text x="40" y="198" fill={selectedId === 'refs' ? '#181d18' : 'var(--color-ink)'} fontFamily="var(--font-sans)" fontSize="13" fontWeight="800">
            {viewTrap
              ? '2 Banks + 2 Hospitals + 2 Retailers + $75K One-Off Custom Contract = Fragmented Agency Work'
              : 'Real Buyer ✓  ·  Running Live in Production ✓  ·  Paid Standard Price ✓  ·  Willing Public Reference ✓'}
          </text>
          <text x="40" y="219" fill={selectedId === 'refs' ? '#181d18' : 'var(--color-ink-muted)'} fontFamily="var(--font-sans)" fontSize="11">
            {viewTrap
              ? 'References fail to persuade peers in one vertical, and custom contracts hijack the roadmap.'
              : 'Build ONE general product across all 6 accounts. Struggling to recruit 5–6 partners is instant demand proof.'}
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}
