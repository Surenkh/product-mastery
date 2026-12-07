import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { Citation } from '../../types/course';
import { playPageFlip } from '../../utils/soundEngine';
import { CitationList } from '../CitationList';

type ToneKey = 'p1' | 'p2' | 'p3' | 'p4' | 'p5' | 'p6' | 'p7';

interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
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
  hint,
  caption,
  selectedNode,
  children,
}: {
  label: string;
  hint: string;
  caption: string;
  selectedNode: DiagramNode;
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
        <span className="lab-hint">{hint}</span>
      </div>

      <div className="visual-stage">{children}</div>

      <div className="visual-inspector" style={inspectorStyle} aria-live="polite">
        <div className="visual-inspector-head">
          <span className="visual-inspector-title">{selectedNode.title}</span>
          <span className="visual-inspector-metric">{selectedNode.metric}</span>
        </div>
        <p className="visual-inspector-body">{selectedNode.detail}</p>
        <CitationList citations={selectedNode.citations} />
      </div>

      <figcaption className="visual-caption">{caption}</figcaption>
    </figure>
  );
}

/* ─── Visual 1 (Chapter 1): 1911–2001 Historical Evolution Timeline ─── */

const TIMELINE_NODES: DiagramNode[] = [
  {
    id: 't-1911',
    label: '1911',
    sublabel: 'Taylorism',
    title: '1911 · Frederick Taylor — Scientific Management',
    detail:
      'Moved ALL planning out of the shop floor into a management planning room issuing daily written task cards specifying what, how, and exact time allowed. Built for deterministic physical work, it seeded the "thinkers vs. doers" split that breaks in uncertain software.',
    metric: 'Planner ≠ Executor',
    tone: 'p4',
    citations: [
      { bookId: 'scientific-management', bookShortTitle: 'Scientific Management', location: 'Ch. 2, pp. 19–32' },
    ],
  },
  {
    id: 't-1931',
    label: '1931',
    sublabel: 'P&G McElroy',
    title: '1931 · Neil McElroy’s "Brand Man" Memo (Procter & Gamble)',
    detail:
      'Invented single-owner product accountability: study unit shipments, personally visit weak territories (dealers and consumers) to diagnose sore spots, run packaging experiments, and coordinate field execution.',
    metric: 'Dedicated product owner',
    tone: 'p7',
    citations: [
      { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 5–6' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 44–47' },
    ],
  },
  {
    id: 't-1940',
    label: '1940s–50s',
    sublabel: 'HP & Toyota',
    title: '1940s HP Way & 1950s Toyota Production System',
    detail:
      'Bill Hewlett & Dave Packard (advised by McElroy) made customer value central and split autonomous divisions once groups grew past 500 people. Toyota’s Taiichi Ohno & Eiji Toyoda pioneered Kaizen (PDCA), Genchi Genbutsu ("go and see"), and Kanban pull control.',
    metric: 'Go & see + pull flow',
    tone: 'p6',
    citations: [
      { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 6–8' },
    ],
  },
  {
    id: 't-1970',
    label: '1970–88',
    sublabel: 'Waterfall / Spiral',
    title: '1970 Waterfall (Royce) & 1986–88 Spiral Model (Boehm)',
    detail:
      'Early software copied linear factory phases—even though Winston Royce warned pure sequential Waterfall "is risky and invites failure." Barry Boehm’s Spiral Model introduced early iterative Risk Analysis and prototyping before coding.',
    metric: 'Risk analysis upfront',
    tone: 'p3',
    citations: [
      { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 3–11' },
    ],
  },
  {
    id: 't-1983',
    label: '1980s–90s',
    sublabel: 'Intuit & MSFT',
    title: '1980s Intuit "Follow Me Home" & 1990s Microsoft Program Mgmt',
    detail:
      'Former P&G Brand Man Scott Cook brought customer observation to Quicken (watching buyers install software at home). Microsoft created Program Managers on Excel for Mac specifically to advocate for user scenarios alongside engineers.',
    metric: 'Tech product splits from marketing',
    tone: 'p5',
    citations: [
      { bookId: 'history-of-pm', bookShortTitle: 'History of PM', location: 'pp. 9–11' },
    ],
  },
  {
    id: 't-2001',
    label: '2001–Now',
    sublabel: 'Dual-Track',
    title: '2001 Agile Manifesto → Modern Empowered Dual-Track Teams',
    detail:
      'Seventeen leaders at Snowbird answered the 1990s application delivery lag with Agile’s four values. Top tech firms went further: pairing Agile Delivery with Continuous Discovery prototypes so durable missionary teams eliminate all 4 risks upfront.',
    metric: 'Continuous Discovery & Delivery',
    tone: 'p2',
    citations: [
      { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'pp. 11–17' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7–9, pp. 43–60' },
    ],
  },
];

export function EvolutionTimelineVisual() {
  const [selectedId, setSelectedId] = useState<string>('t-1931');
  const selectedNode = TIMELINE_NODES.find((n) => n.id === selectedId) ?? TIMELINE_NODES[0];

  function selectEra(id: string) {
    playPageFlip();
    setSelectedId(id);
  }

  return (
    <DiagramFigure
      label="Interactive Timeline · 1911–Present"
      hint="Click any era to explore how product ownership evolved"
      caption="Figure 1.1 — Product management grew out of firsthand customer ownership (P&G, HP, Toyota, Intuit), not factory planning rooms."
      selectedNode={selectedNode}
    >
      <svg
        viewBox="0 0 760 218"
        role="img"
        aria-label="Color-coded historical progression from 1911 Taylor Scientific Management through 1931 P&G Brand Men, 1940s HP and Toyota, 1970s Waterfall and Spiral, 1980s Intuit and Microsoft, to modern Dual-Track Empowered Teams."
        style={{ width: '100%', minWidth: 520, height: 'auto', display: 'block' }}
      >
        <title>Evolution of Product Operating Models (1911–Present)</title>
        <line x1="48" y1="62" x2="712" y2="62" stroke="var(--color-ink-border)" strokeWidth="2.5" strokeDasharray="5 4" />

        {TIMELINE_NODES.map((node, i) => {
          const cx = 68 + i * 124;
          const isSel = selectedId === node.id;
          const t = toneVars(node.tone);
          return (
            <g
              key={node.id}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${node.label} ${node.sublabel}`}
              style={{ cursor: 'pointer' }}
              onClick={() => selectEra(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectEra(node.id);
                }
              }}
            >
              <circle
                cx={cx}
                cy="62"
                r={isSel ? '12.5' : '9'}
                fill={isSel ? t.main : 'var(--color-surface)'}
                stroke="var(--color-ink-border)"
                strokeWidth="2.4"
              />
              <text
                x={cx}
                y="32"
                textAnchor="middle"
                fill={t.ink}
                fontSize="13.5"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <rect
                x={cx - 58}
                y="92"
                width="116"
                height="72"
                rx="9"
                fill={isSel ? t.main : t.tint}
                stroke={isSel ? 'var(--color-ink-border)' : t.main}
                strokeWidth={isSel ? '2.4' : '1.8'}
              />
              <text
                x={cx}
                y="123"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : t.ink}
                fontSize="13"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.sublabel}
              </text>
              <text
                x={cx}
                y="146"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : 'var(--color-ink-secondary)'}
                opacity={isSel ? '0.94' : '1'}
                fontSize="11.2"
                fontFamily="var(--font-sans)"
              >
                {i === 0
                  ? 'Planner ≠ Doer'
                  : i === 1
                    ? 'Brand owner'
                    : i === 2
                      ? 'Go & see'
                      : i === 3
                        ? 'Risk spiral'
                        : i === 4
                          ? 'Tech Product'
                          : 'Outcomes'}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ─── Visual 2 (Chapter 2): Feature Factory Cascade (Inspired Fig. 6.1) ─── */

const FACTORY_NODES: DiagramNode[] = [
  {
    id: 'f-ideas',
    label: '01 Ideas',
    sublabel: 'Stakeholders',
    title: 'Root Cause #1: Top-Down Stakeholder & Sales Specials',
    detail:
      'Feature requests pour in from executives and one-off sales deals. Teams become "mercenaries" executing orders rather than "missionaries" solving real customer pain.',
    metric: '63/84 firms "serve the business"',
    tone: 'p7',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 37–38' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 6–7, 36' },
    ],
  },
  {
    id: 'f-biz',
    label: '02 Biz Case',
    sublabel: 'Unknowable ROI',
    title: 'Root Cause #2: Upfront Business-Case Theater',
    detail:
      'Leadership demands projected revenue and build cost before any solution exists. Both numbers are unknowable at ideation—many shipped features generate literally $0.',
    metric: 'Two unknowable inputs',
    tone: 'p7',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 38' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 31–32' },
    ],
  },
  {
    id: 'f-roadmap',
    label: '03 Roadmap',
    sublabel: 'Fixed output',
    title: 'Root Cause #3: Output Roadmaps Ignore Two Inconvenient Truths',
    detail:
      'Prioritized feature lists with fixed dates pretend every idea will work on v1. In reality, ≥50% (often 75%) of ideas fail and winners require multiple iterations for "time to money."',
    metric: '50%–80% ideas fail to deliver',
    tone: 'p4',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 38–39' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4–5, 8' },
    ],
  },
  {
    id: 'f-reqs',
    label: '04 Reqs & UX',
    sublabel: 'Siloed handoff',
    title: 'Root Causes #4 & #5: Backlog-Clerk Product Role & Late Design',
    detail:
      'The Product Owner transcribes Jira stories from executive decisions. Siloed UX designers receive locked requirements and can only paint visual polish ("lipstick on the pig") over flawed workflows.',
    metric: '52/84 conflate role with Project Mgmt',
    tone: 'p4',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 39–40' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 4–5, 36' },
    ],
  },
  {
    id: 'f-build',
    label: '05 Build',
    sublabel: 'Delivery Agile',
    title: 'Root Causes #6 & #7: 50%-Value Engineering & 20%-Value Agile',
    detail:
      'Engineers finally see the spec and execute 2-week sprints. Because upstream discovery was Waterfall, the org captures at most ~20% of Agile’s potential and wastes half of engineering’s creative capacity.',
    metric: '~20% of Agile value captured',
    tone: 'p3',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 40' },
      { bookId: 'empower-c', bookShortTitle: 'Empower Part C', location: 'p. 15' },
    ],
  },
  {
    id: 'f-deploy',
    label: '06 Deploy',
    sublabel: 'First user test!',
    title: 'Root Causes #8, #9 & #10: Late Validation, Orphaned Projects & Opportunity Cost',
    detail:
      'Real customers touch the product only AFTER months of coding and QA. Value and usability failures emerge at maximum sunk cost—and the team disbands to the next roadmap item, burning permanent opportunity cost.',
    metric: 'Peak risk at maximum sunk cost',
    tone: 'p3',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, pp. 40–41' },
      { bookId: 'empower-a', bookShortTitle: 'Empower Part A', location: 'pp. 5, 8' },
    ],
  },
];

export function FeatureFactoryVisual() {
  const [selectedId, setSelectedId] = useState<string>('f-deploy');
  const selectedNode = FACTORY_NODES.find((n) => n.id === selectedId) ?? FACTORY_NODES[0];

  function selectStage(id: string) {
    playPageFlip();
    setSelectedId(id);
  }

  return (
    <DiagramFigure
      label="Interactive Cascade · Inspired Fig. 6.1"
      hint="Click any stage to inspect Cagan’s 10 root causes"
      caption="Figure 1.2 — In a Feature Factory, risk compounds across six sequential stages until customers finally see the software at maximum sunk cost."
      selectedNode={selectedNode}
    >
      <svg
        viewBox="0 0 760 232"
        role="img"
        aria-label="Color-coded Waterfall Feature Factory pipeline from Ideas through Business Case, Roadmap, Requirements and Design, Agile Build, to late Customer Validation at Deploy."
        style={{ width: '100%', minWidth: 520, height: 'auto', display: 'block' }}
      >
        <title>Feature Factory Cascade (Inspired Fig. 6.1)</title>
        <defs>
          <marker id="factory-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--color-ink-border)" />
          </marker>
        </defs>

        <text x="16" y="28" fill="var(--p7-ink)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          UPFRONT ASSUMPTIONS
        </text>
        <text x="272" y="28" fill="var(--p4-ink)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          LOCKED COMMITMENTS
        </text>
        <text x="528" y="28" fill="var(--p3-ink)" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)">
          MAXIMUM SUNK COST
        </text>

        {FACTORY_NODES.map((node, i) => {
          const x = 14 + i * 124;
          const isSel = selectedId === node.id;
          const t = toneVars(node.tone);
          return (
            <g key={node.id}>
              {i < FACTORY_NODES.length - 1 && (
                <line
                  x1={x + 110}
                  y1="86"
                  x2={x + 122}
                  y2="86"
                  stroke="var(--color-ink-border)"
                  strokeWidth="2"
                  markerEnd="url(#factory-arrow)"
                />
              )}
              <g
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label}`}
                style={{ cursor: 'pointer' }}
                onClick={() => selectStage(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectStage(node.id);
                  }
                }}
              >
                <rect
                  x={x}
                  y="44"
                  width="110"
                  height="84"
                  rx="9"
                  fill={isSel ? t.main : t.tint}
                  stroke={isSel ? 'var(--color-ink-border)' : t.main}
                  strokeWidth={isSel ? '2.4' : '1.8'}
                />
                <text
                  x={x + 55}
                  y="79"
                  textAnchor="middle"
                  fill={isSel ? 'var(--pillar-btn-text)' : t.ink}
                  fontSize="13.5"
                  fontWeight="400"
                  fontFamily="var(--font-display)"
                >
                  {node.label}
                </text>
                <text
                  x={x + 55}
                  y="102"
                  textAnchor="middle"
                  fill={isSel ? 'var(--pillar-btn-text)' : 'var(--color-ink-secondary)'}
                  opacity={isSel ? '0.94' : '1'}
                  fontSize="11.2"
                  fontFamily="var(--font-sans)"
                >
                  {node.sublabel}
                </text>
              </g>
            </g>
          );
        })}

        <path
          d="M 69 136 L 69 180 L 688 180 L 688 138"
          fill="none"
          stroke="var(--p3-main)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <rect
          x="86"
          y="164"
          width="588"
          height="32"
          rx="16"
          fill="var(--note-blush)"
          stroke="var(--color-ink-border)"
          strokeWidth="1.8"
        />
        <text
          x="380"
          y="185"
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize="13"
          fontWeight="400"
          fontFamily="var(--font-display)"
        >
          Customer validation happens ONLY at Stage 06 — after 100% of time &amp; money is spent
        </text>
      </svg>
    </DiagramFigure>
  );
}

/* ─── Visual 3 (Chapter 3): Empowered Dual-Track Discovery & Delivery ─── */

const EMPOWERED_NODES: DiagramNode[] = [
  {
    id: 'obj',
    label: 'Objectives',
    sublabel: 'Assigned problem',
    title: 'Assigned Problem & Desired Outcome',
    detail:
      'Leadership assigns a concrete business or customer problem and strategic context—never a mandated feature list. The durable product team chooses the best solution and owns the result.',
    metric: 'Outcomes over output',
    tone: 'p1',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 7, p. 44; Ch. 9, pp. 54, 59' },
    ],
  },
  {
    id: 'disc-val',
    label: 'Value + Viability',
    sublabel: 'Product · Demand & constraints',
    title: 'Continuous Discovery: Value & Business Viability Risks',
    detail:
      'The Product Manager leads rapid demand and value prototypes with real customers while verifying Business Viability constraints across Sales, Marketing, Finance, Legal, and Security BEFORE engineering writes production code.',
    metric: '10–20 prototype tests / week',
    tone: 'p1',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, pp. 47–48' },
    ],
  },
  {
    id: 'disc-ux',
    label: 'Usability Risk',
    sublabel: 'Designer · User prototypes',
    title: 'Continuous Discovery: Usability Risk (Side-by-Side)',
    detail:
      'The Product Designer collaborates daily from Day 1—never handed finished specs late. Interactive user prototypes expose workflow friction in hours instead of months.',
    metric: '10x cheaper than production rework',
    tone: 'p3',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 40; Ch. 8, p. 47' },
    ],
  },
  {
    id: 'disc-eng',
    label: 'Feasibility Risk',
    sublabel: 'Tech Lead · Spikes & tech',
    title: 'Continuous Discovery: Feasibility & Engineering Innovation',
    detail:
      'Engineers participate daily in discovery via quick feasibility spikes and architecture exploration. Cagan stresses engineers are usually the single greatest source of product innovation—excluding them wastes ~50% of their value.',
    metric: '100% engineering creative value',
    tone: 'p5',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 40; Ch. 8, pp. 46–47' },
    ],
  },
  {
    id: 'delivery',
    label: 'Delivery',
    sublabel: 'Validated backlog',
    title: 'Validated Backlog → Production Delivery Track',
    detail:
      'Once prototypes prove Value, Usability, Feasibility, and Viability, the validated backlog enters Delivery. Engineers build scalable, reliable, fault-tolerant, secure software that customers can depend on and Sales can sell.',
    metric: 'Production-grade software',
    tone: 'p6',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 8, p. 48' },
    ],
  },
  {
    id: 'outcome',
    label: 'Outcome',
    sublabel: 'Business result',
    title: 'Post-Launch Iteration Until the Problem Is Solved',
    detail:
      'Because even winning ideas take multiple iterations to generate real business value ("time to money"), the durable team is NOT off the hook at launch. They measure adoption and keep iterating until the objective is achieved.',
    metric: 'Durable post-launch ownership',
    tone: 'p2',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 6, p. 39; Ch. 9, pp. 58–59' },
    ],
  },
];

export function DualTrackVisual() {
  const [selectedId, setSelectedId] = useState<string>('disc-val');
  const selectedNode = EMPOWERED_NODES.find((n) => n.id === selectedId) ?? EMPOWERED_NODES[0];

  function selectTrack(id: string) {
    playPageFlip();
    setSelectedId(id);
  }

  return (
    <DiagramFigure
      label="Interactive Architecture · Dual-Track Model"
      hint="Click any role or stage to inspect risk ownership"
      caption="Figure 1.3 — Empowered teams tackle Value, Usability, Feasibility, and Business Viability risks in Continuous Discovery before investing in production Delivery."
      selectedNode={selectedNode}
    >
      <svg
        viewBox="0 0 760 294"
        role="img"
        aria-label="Color-coded diagram of Empowered Dual-Track Product Teams: Objectives feed Continuous Discovery across Value, Usability, Feasibility, and Viability risks, outputting a validated backlog to Continuous Delivery and post-launch Outcome iteration."
        style={{ width: '100%', minWidth: 520, height: 'auto', display: 'block' }}
      >
        <title>Empowered Dual-Track Continuous Discovery and Delivery</title>
        <defs>
          <marker id="arrow-indigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--p1-main)" />
          </marker>
          <marker id="arrow-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--p6-main)" />
          </marker>
          <marker id="arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--p2-main)" />
          </marker>
        </defs>

        <rect
          x="152"
          y="14"
          width="302"
          height="222"
          rx="12"
          fill="var(--color-surface)"
          stroke="var(--color-ink-border)"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <rect
          x="166"
          y="24"
          width="274"
          height="24"
          rx="12"
          fill="var(--note-yellow)"
          stroke="var(--color-ink-border)"
          strokeWidth="1.6"
        />
        <text
          x="303"
          y="39.5"
          textAnchor="middle"
          fill="var(--color-ink-on-sticker)"
          fontSize="8.8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          CONTINUOUS DISCOVERY · 10–20 TESTS/WK
        </text>

        <line x1="126" y1="128" x2="148" y2="128" stroke="var(--p1-main)" strokeWidth="2.2" markerEnd="url(#arrow-indigo)" />
        <line x1="454" y1="128" x2="480" y2="128" stroke="var(--p6-main)" strokeWidth="2.2" markerEnd="url(#arrow-teal)" />
        <line x1="602" y1="128" x2="624" y2="128" stroke="var(--p2-main)" strokeWidth="2.2" markerEnd="url(#arrow-emerald)" />

        <path
          d="M 689 166 L 689 258 L 303 258 L 303 240"
          fill="none"
          stroke="var(--p2-main)"
          strokeWidth="2.2"
          strokeDasharray="5 4"
          markerEnd="url(#arrow-emerald)"
        />
        <rect x="358" y="246" width="286" height="24" rx="12" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <text
          x="501"
          y="262"
          textAnchor="middle"
          fill="var(--color-ink-on-sticker)"
          fontSize="12"
          fontWeight="400"
          fontFamily="var(--font-display)"
        >
          Iterate post-launch until outcome is met
        </text>

        {/* Objectives */}
        {(() => {
          const isSel = selectedId === 'obj';
          return (
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Objectives node"
              style={{ cursor: 'pointer' }}
              onClick={() => selectTrack('obj')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectTrack('obj');
                }
              }}
            >
              <rect
                x="10"
                y="90"
                width="116"
                height="76"
                rx="10"
                fill={isSel ? 'var(--p1-main)' : 'var(--p1-tint)'}
                stroke={isSel ? 'var(--color-ink-border)' : 'var(--p1-main)'}
                strokeWidth={isSel ? '2.5' : '1.8'}
              />
              <text
                x="68"
                y="123"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : 'var(--p1-ink)'}
                fontSize="15"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                Objectives
              </text>
              <text
                x="68"
                y="143"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : 'var(--p1-ink)'}
                opacity={isSel ? '0.94' : '0.88'}
                fontSize="11.2"
                fontFamily="var(--font-sans)"
              >
                Assigned problem
              </text>
            </g>
          );
        })()}

        {/* 3 Color-Coded Risk Tracks */}
        {[
          { id: 'disc-val', y: 58, title: 'Value + Business Viability', sub: 'Product · Demand & constraints', tone: 'p1' as ToneKey, tag: 'PROD' },
          { id: 'disc-ux', y: 114, title: 'Usability Risk', sub: 'Designer · Rapid user prototypes', tone: 'p3' as ToneKey, tag: 'UX' },
          { id: 'disc-eng', y: 170, title: 'Feasibility Risk', sub: 'Tech Lead · Spikes & innovation', tone: 'p5' as ToneKey, tag: 'ENG' },
        ].map((item) => {
          const isSel = selectedId === item.id;
          const t = toneVars(item.tone);
          return (
            <g
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${item.title}`}
              style={{ cursor: 'pointer' }}
              onClick={() => selectTrack(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectTrack(item.id);
                }
              }}
            >
              <rect
                x="166"
                y={item.y}
                width="274"
                height="48"
                rx="9"
                fill={t.tint}
                stroke={isSel ? 'var(--color-ink-border)' : t.border}
                strokeWidth={isSel ? '2.4' : '1.6'}
              />
              <rect x="176" y={item.y + 13} width="42" height="22" rx="5" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x="197"
                y={item.y + 27.5}
                textAnchor="middle"
                fill="var(--pillar-btn-text)"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                {item.tag}
              </text>
              <text
                x="228"
                y={item.y + 21}
                fill={t.ink}
                fontSize="14"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {item.title}
              </text>
              <text
                x="228"
                y={item.y + 38}
                fill="var(--color-ink-secondary)"
                fontSize="11.5"
                fontFamily="var(--font-sans)"
              >
                {item.sub}
              </text>
            </g>
          );
        })}

        {/* Delivery */}
        {(() => {
          const isSel = selectedId === 'delivery';
          return (
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Delivery Track node"
              style={{ cursor: 'pointer' }}
              onClick={() => selectTrack('delivery')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectTrack('delivery');
                }
              }}
            >
              <rect
                x="484"
                y="90"
                width="118"
                height="76"
                rx="10"
                fill={isSel ? 'var(--p6-main)' : 'var(--p6-tint)'}
                stroke={isSel ? 'var(--color-ink-border)' : 'var(--p6-main)'}
                strokeWidth={isSel ? '2.5' : '1.8'}
              />
              <text
                x="543"
                y="123"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : 'var(--p6-ink)'}
                fontSize="15"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                Delivery
              </text>
              <text
                x="543"
                y="143"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : 'var(--p6-ink)'}
                opacity={isSel ? '0.94' : '0.88'}
                fontSize="11.2"
                fontFamily="var(--font-sans)"
              >
                Validated backlog
              </text>
            </g>
          );
        })()}

        {/* Outcome */}
        {(() => {
          const isSel = selectedId === 'outcome';
          return (
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Business Outcome node"
              style={{ cursor: 'pointer' }}
              onClick={() => selectTrack('outcome')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  selectTrack('outcome');
                }
              }}
            >
              <rect
                x="628"
                y="90"
                width="122"
                height="76"
                rx="10"
                fill={isSel ? 'var(--p2-main)' : 'var(--p2-tint)'}
                stroke={isSel ? 'var(--color-ink-border)' : 'var(--p2-main)'}
                strokeWidth={isSel ? '2.5' : '1.8'}
              />
              <text
                x="689"
                y="123"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : 'var(--p2-ink)'}
                fontSize="15"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                Outcome
              </text>
              <text
                x="689"
                y="143"
                textAnchor="middle"
                fill={isSel ? 'var(--pillar-btn-text)' : 'var(--p2-ink)'}
                opacity={isSel ? '0.94' : '0.88'}
                fontSize="11.2"
                fontFamily="var(--font-sans)"
              >
                Business result
              </text>
            </g>
          );
        })()}
      </svg>
    </DiagramFigure>
  );
}
