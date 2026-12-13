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
  caption,
  selectedNode,
  children,
}: {
  label: string;
  hint?: string;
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
      </div>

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

/* ─── Visual 1 (Chapter 1): Premature Roadmap Trap vs. High-Integrity Commitment ─── */

const COMMITMENT_NODES: DiagramNode[] = [
  {
    id: 'bad-lock',
    label: '1. Lock Date Early',
    sublabel: '0% validated idea',
    title: 'Premature Commitment · Locking Dates Before Discovery',
    detail:
      'Conventional roadmaps lock features and delivery dates before anyone knows whether customers want the idea or how hard it is to build. Regardless of disclaimers, everyone across the company treats every roadmap row as a binding promise.',
    metric: '≥50% fail in market',
    tone: 'p3',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 22, pp. 111–113' },
    ],
  },
  {
    id: 'bad-ship',
    label: '2. Build & Ship',
    sublabel: 'Output = "Done"',
    title: 'Output Delivery · Shipping Even When Value Is Missing',
    detail:
      'Weak teams plod through the promised feature list for months. When the launch fails to move business metrics, they blame the requesting stakeholder and schedule a redesign onto the next quarterly roadmap.',
    metric: 'Output ≠ outcome',
    tone: 'p4',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 22, p. 112' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 9' },
    ],
  },
  {
    id: 'good-obj',
    label: '1. Outcome Goal',
    sublabel: '50% starting conf.',
    title: 'Step 1 · Assign Business Objective & Starting Confidence',
    detail:
      'Leadership assigns a prioritized business problem (e.g., cut onboarding from 30 days to <3 hours) instead of a feature list. Mkrtchyan sets initial confidence at 50% (challenging yet realistic) using Outcome = Objective + Measure + Deadline.',
    metric: '50% start · ≤3 goals',
    tone: 'p1',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 116–117' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 9–12' },
    ],
  },
  {
    id: 'good-disc',
    label: '2. Rapid Discovery',
    sublabel: '4 risks · >80% conf.',
    title: 'Step 2 · Validate the 4 Risks Before Promising a Date',
    detail:
      'Ask stakeholders for a short window in discovery to test value, usability, feasibility, and viability with prototypes. Shift confidence by ±5% or ±10% on major learnings: cancel below 30%, and advance to delivery once confidence exceeds 80%.',
    metric: '<30% stop · >80% go',
    tone: 'p5',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 119–120' },
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 10–11' },
    ],
  },
  {
    id: 'good-hic',
    label: '3. High-Integrity Date',
    sublabel: 'Binary commitment',
    title: 'Step 3 · High-Integrity Commitment (With Delivery Manager)',
    detail:
      'Only after discovery validates the solution, and a Delivery Manager checks team capacity and cross-team dependencies, does the team commit to a hard launch date. Minimize these commitments, and treat them as binary promises.',
    metric: 'Rare & dependable',
    tone: 'p6',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 23, pp. 118–120; Ch. 28, p. 140' },
    ],
  },
  {
    id: 'good-dos',
    label: '4. Verify DoS',
    sublabel: 'Outcome achieved',
    title: 'Step 4 · Measure Definition of Success (DoS) Post-Release',
    detail:
      'Shipping code satisfies Definition of Done, not Definition of Success (DoS). After release, measure whether the outcome moved (e.g., conversion lift). If not, report honestly what was learned and iterate toward the result.',
    metric: 'DoS > DoD',
    tone: 'p2',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 11' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 60, pp. 293–294' },
    ],
  },
];

export function CommitmentTimingVisual() {
  const [selectedId, setSelectedId] = useState<string>('good-hic');
  const selected = COMMITMENT_NODES.find((n) => n.id === selectedId) ?? COMMITMENT_NODES[0];

  const badNodes = COMMITMENT_NODES.slice(0, 2);
  const goodNodes = COMMITMENT_NODES.slice(2);

  return (
    <DiagramFigure
      label="Interactive diagram · Commitment Timing"
      hint="Click any stage to compare"
      caption="Figure 1.7 · Why conventional roadmaps fail: commitments are made before discovery instead of after validating the four product risks."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 278"
        className="svg-diagram"
        role="img"
        aria-label="Comparison between Premature Roadmap Commitments on top and High-Integrity Commitments after Discovery on bottom"
      >
        {/* Top Track: Broken Premature Roadmap */}
        <rect
          x="16"
          y="14"
          width="728"
          height="104"
          rx="15"
          fill="var(--p3-tint-soft)"
          stroke="var(--p3-border)"
          strokeWidth="1.2"
        />
        <text
          x="34"
          y="36"
          fill="var(--p3-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          PREMATURE ROADMAP · DATE LOCKED BEFORE LEARNING
        </text>

        <line x1="258" y1="77" x2="292" y2="77" stroke="var(--p3-border)" strokeWidth="2" />
        <polygon points="291,73 299,77 291,81" fill="var(--p3-main)" />

        <line x1="528" y1="77" x2="554" y2="77" stroke="var(--p3-border)" strokeWidth="2" />
        <polygon points="553,73 561,77 553,81" fill="var(--p3-main)" />

        {badNodes.map((node, i) => {
          const x = 34 + i * 270;
          const active = selectedId === node.id;
          const t = toneVars(node.tone);
          return (
            <g
              key={node.id}
              className="svg-node"
              tabIndex={0}
              role="button"
              aria-pressed={active}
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
                x={x}
                y="49"
                width="224"
                height="56"
                rx="9"
                fill="var(--color-surface)"
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.7}
              />
              <circle cx={x + 20} cy="77" r="5.5" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x={x + 36}
                y="73"
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="14.5"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <text
                x={x + 36}
                y="92"
                fill="var(--color-ink-muted)"
                fontSize="11.5"
                fontWeight="400"
                fontFamily="var(--font-sans)"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}

        {/* Terminal badge on bad track */}
        <rect
          x="566"
          y="53"
          width="160"
          height="48"
          rx="9"
          fill="var(--note-blush)"
          stroke="var(--color-ink-border)"
          strokeWidth="1.6"
        />
        <text
          x="646"
          y="74"
          textAnchor="middle"
          fill="var(--color-ink)"
          fontSize="13.5"
          fontWeight="400"
          fontFamily="var(--font-display)"
        >
          Missed Outcome
        </text>
        <text
          x="646"
          y="92"
          textAnchor="middle"
          fill="var(--color-ink-secondary)"
          fontSize="11.2"
          fontWeight="400"
          fontFamily="var(--font-sans)"
        >
          Blame &amp; rework cycle
        </text>

        {/* Bottom Track: High-Integrity Commitment */}
        <rect
          x="16"
          y="136"
          width="728"
          height="128"
          rx="14"
          fill="var(--p1-tint-soft)"
          stroke="var(--p1-border)"
          strokeWidth="1.6"
        />
        <text
          x="34"
          y="160"
          fill="var(--p1-ink)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          HIGH-INTEGRITY COMMITMENT · DISCOVERY BEFORE DATE
        </text>

        {goodNodes.map((node, i) => {
          const x = 34 + i * 176;
          const active = selectedId === node.id;
          const t = toneVars(node.tone);
          return (
            <g key={node.id}>
              {i < goodNodes.length - 1 && (
                <>
                  <line
                    x1={x + 162}
                    y1="210"
                    x2={x + 172}
                    y2="210"
                    stroke="var(--color-ink-border)"
                    strokeWidth="1.8"
                  />
                  <polygon
                    points={`${x + 170},206 ${x + 177},210 ${x + 170},214`}
                    fill="var(--p1-main)"
                  />
                </>
              )}
              <g
                className="svg-node"
                tabIndex={0}
                role="button"
                aria-pressed={active}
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
                  x={x}
                  y="176"
                  width="162"
                  height="68"
                  rx="9"
                  fill="var(--color-surface)"
                  stroke={active ? 'var(--color-ink-border)' : t.border}
                  strokeWidth={active ? 2.4 : 1.7}
                />
                <circle cx={x + 16} cy="202" r="5" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
                <text
                  x={x + 28}
                  y="206"
                  fill={active ? t.ink : 'var(--color-ink)'}
                  fontSize="13.5"
                  fontWeight="400"
                  fontFamily="var(--font-display)"
                >
                  {node.label}
                </text>
                <text
                  x={x + 16}
                  y="229"
                  fill="var(--color-ink-muted)"
                  fontSize="11.2"
                  fontWeight="400"
                  fontFamily="var(--font-sans)"
                >
                  {node.sublabel}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ─── Visual 2 (Chapter 2): The Strategic Context Stack ─── */

const CONTEXT_LAYERS: DiagramNode[] = [
  {
    id: 'vision',
    label: 'Product Vision',
    sublabel: '2–5 yrs (5–10 hardware) · Persuasive storyboard / visiontype',
    title: 'Layer 1 · Product Vision (Inspires Direction · Leadership)',
    detail:
      'Describes the future you want to create 2–5 years out (5–10 years for hardware). Unlike a broad mission statement, vision shows how you plan to get there via storyboards, narratives, or visiontypes. One shared vision aligns all teams; stay stubborn on vision, flexible on details.',
    metric: 'Inspires missionaries',
    tone: 'p5',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24–25, pp. 123–131' },
    ],
  },
  {
    id: 'strategy',
    label: 'Product Strategy',
    sublabel: 'Focused sequence of Product/Market Fits · Prioritized by TAM, GTM & TTM',
    title: 'Layer 2 · Product Strategy (Focused Path · Management)',
    detail:
      'Trying to please everybody at once pleases nobody. Sequence one target market, vertical, persona, or region at a time, prioritizing with Total Addressable Market (TAM), Go-to-Market (GTM) channels, and Time to Market (TTM). Obsess over customers, never competitor panic.',
    metric: '1 target market at a time',
    tone: 'p1',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 24, pp. 124–127; Ch. 26, pp. 133–134' },
    ],
  },
  {
    id: 'principles',
    label: 'Product Principles',
    sublabel: 'Standing trade-off rules across the entire product line (e.g., eBay Buyers > Sellers)',
    title: 'Layer 3 · Product Principles (Nature of the Product)',
    detail:
      'Principles are standing beliefs rather than single-release features, capturing what your teams value most when trade-offs collide. At eBay, prioritizing buyers whenever buyer and seller needs conflicted resolved hundreds of marketplace debates fast.',
    metric: 'Resolves trade-offs',
    tone: 'p6',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 27, pp. 135–136' },
    ],
  },
  {
    id: 'okrs',
    label: 'Team Objectives (OKRs)',
    sublabel: 'Quarterly measurable business results assigned to cross-functional product teams',
    title: 'Layer 4 · Team Objectives & Key Results (Quarterly Execution)',
    detail:
      'Translates vision and strategy into concrete, measurable quarterly problems for each empowered product team. Leadership sets company objectives; product teams negotiate measurable key results and discover the winning solutions.',
    metric: 'Quarterly outcomes',
    tone: 'p2',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28–29, pp. 139–145' },
    ],
  },
];

export function StrategicContextStackVisual() {
  const [selectedId, setSelectedId] = useState<string>('strategy');
  const selected = CONTEXT_LAYERS.find((n) => n.id === selectedId) ?? CONTEXT_LAYERS[0];

  return (
    <DiagramFigure
      label="Interactive diagram · Strategic Context Stack"
      hint="Click any layer to inspect"
      caption="Figure 1.8 · How Vision, Strategy, Principles, and Team OKRs cascade from multi-year inspiration down to quarterly decisions."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 286"
        className="svg-diagram"
        role="img"
        aria-label="Four-tier cascade diagram showing Product Vision, Product Strategy, Product Principles, and Team Objectives"
      >
        {/* Left vertical cascade guide */}
        <line
          x1="54"
          y1="44"
          x2="54"
          y2="246"
          stroke="var(--color-border-strong)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {CONTEXT_LAYERS.map((layer, idx) => {
          const y = 18 + idx * 66;
          const active = selectedId === layer.id;
          const t = toneVars(layer.tone);
          const horizons = ['2–5 YRS', 'SEQUENCE', 'ALWAYS', 'QUARTERLY'];

          return (
            <g
              key={layer.id}
              className="svg-node"
              tabIndex={0}
              role="button"
              aria-pressed={active}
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
              {/* Cascade step node */}
              <circle
                cx="54"
                cy={y + 28}
                r="14"
                fill={active ? t.main : t.tint}
                stroke="var(--color-ink-border)"
                strokeWidth="2"
              />
              <text
                x="54"
                y={y + 32}
                textAnchor="middle"
                fill={active ? 'var(--pillar-btn-text)' : t.ink}
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                {idx + 1}
              </text>

              {/* Layer bar */}
              <rect
                x="84"
                y={y}
                width="656"
                height="56"
                rx="10"
                fill={active ? t.tint : 'var(--color-surface)'}
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.7}
              />

              <text
                x="104"
                y={y + 24}
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="15.5"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {layer.label}
              </text>
              <text
                x="104"
                y={y + 44}
                fill="var(--color-ink-secondary)"
                fontSize="12"
                fontWeight="400"
                fontFamily="var(--font-sans)"
              >
                {layer.sublabel}
              </text>

              {/* Horizon badge on right */}
              <rect
                x="636"
                y={y + 16}
                width="88"
                height="24"
                rx="12"
                fill={active ? t.main : 'var(--color-surface-sunk)'}
                stroke="var(--color-ink-border)"
                strokeWidth="1.2"
              />
              <text
                x="680"
                y={y + 31.5}
                textAnchor="middle"
                fill={active ? 'var(--pillar-btn-text)' : t.ink}
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                {horizons[idx]}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}

/* ─── Visual 3 (Chapter 3): 4 Outcome Types & Monday Commitments Board ─── */

const OKR_BOARD_NODES: DiagramNode[] = [
  {
    id: 'out-growth',
    label: 'Growth',
    sublabel: 'Acquisition & demand',
    title: 'Outcome Type 1 · Growth-Oriented Outcomes',
    detail:
      'Critical for early-stage products proving real market demand: recruiting customer discovery participants, early subscribers, user-to-paid conversions, enterprise plan upgrades, or monthly acquisition rate lifts.',
    metric: 'Proves demand',
    tone: 'p1',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 15–16' },
    ],
  },
  {
    id: 'out-engage',
    label: 'Engagement',
    sublabel: 'Activity · Conversion · Retention',
    title: 'Outcome Type 2 · Engagement-Oriented Outcomes',
    detail:
      'Split into three groups: Activity (core actions, sessions/user, scroll depth, loyal rate), Conversion (visitor-to-user, demo creation, user-to-buyer), and Retention (retention rate, visit frequency, recency, repeat purchase rate).',
    metric: '3 sub-families',
    tone: 'p2',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 16–17' },
    ],
  },
  {
    id: 'out-ops',
    label: 'Operational',
    sublabel: 'Revenue & Boolean gates',
    title: 'Outcome Type 3 · Operational & Boolean Outcomes',
    detail:
      'Drives financial health and efficiency (Monthly Recurring Revenue, referral sales, Customer Acquisition Cost, Customer Lifetime Value, gross margin, revenue churn, Days Sales Outstanding, and onboarding time) plus binary Boolean gates such as passing regional licensing, security certification, or payment integrations.',
    metric: 'Scaled or binary',
    tone: 'p4',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 17–19' },
    ],
  },
  {
    id: 'out-tech',
    label: 'Technology',
    sublabel: 'Speed, uptime & scale',
    title: 'Outcome Type 4 · Technology-Oriented Outcomes',
    detail:
      'System performance directly shapes UX (a 10-second page load drives users away). Covers load time, platform uptime, transactions per second (TPS), data processing latency, and real-time updates.',
    metric: 'UX & reliability',
    tone: 'p7',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'p. 19' },
    ],
  },
  {
    id: 'mon-p1',
    label: 'Weekly Priorities',
    sublabel: 'Max 3 P1 items + P2/P3',
    title: 'Monday Quadrant 1 · Priorities of the Week',
    detail:
      'Teams align around the whiteboard on exact weekly focus ranked P1, P2, and P3, strictly capping P1 at a maximum of three top priorities so urgent noise cannot derail discovery.',
    metric: 'Cap at 3 P1s',
    tone: 'p5',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 25–26' },
    ],
  },
  {
    id: 'mon-conf',
    label: 'OKR Confidence',
    sublabel: '5/10 start · 0.7 sweet spot',
    title: 'Monday Quadrant 2 · Weekly OKR Confidence Score',
    detail:
      'Each Key Result tracks live confidence (starting at 5/10). On Google’s 0–1.0 scale, 0.7 (70%) is the healthy sweet spot; hitting 1.0 every quarter signals sandbagging. Binary High-Integrity Commitments are flagged separately.',
    metric: '0.7 target · ≠ 1.0',
    tone: 'p1',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 23–26' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 28, p. 140' },
    ],
  },
  {
    id: 'mon-4wk',
    label: '4-Week Plan',
    sublabel: 'Upcoming milestones',
    title: 'Monday Quadrant 3 · Rolling 4-Week Horizon',
    detail:
      'Looks four weeks ahead so designers, engineers, security, and legal prepare upcoming dependencies (such as licensing checks, security penetration tests, and customer discovery sessions) before blockers stall a sprint.',
    metric: 'Proactive lookahead',
    tone: 'p6',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 25–26' },
    ],
  },
  {
    id: 'mon-health',
    label: 'Health Metrics',
    sublabel: 'R / Y / G guardrails',
    title: 'Monday Quadrant 4 · Team & System Health Metrics',
    detail:
      'Guardrails the team refuses to sacrifice while chasing targets (such as Team Mood, Customer Satisfaction, and Code Health), scored Red (danger), Yellow (concern), or Green (healthy) every Monday.',
    metric: 'Protect what matters',
    tone: 'p3',
    citations: [
      { bookId: 'empower-e', bookShortTitle: 'Empower Part E', location: 'pp. 25–26' },
    ],
  },
];

export function OkrCadenceBoardVisual() {
  const [selectedId, setSelectedId] = useState<string>('mon-conf');
  const selected = OKR_BOARD_NODES.find((n) => n.id === selectedId) ?? OKR_BOARD_NODES[0];

  const outcomeTypes = OKR_BOARD_NODES.slice(0, 4);
  const mondayQuads = OKR_BOARD_NODES.slice(4);

  return (
    <DiagramFigure
      label="Interactive diagram · Outcomes & Monday Commitments"
      hint="Click any outcome type or weekly quadrant"
      caption="Figure 1.9 · Mkrtchyan’s 4 Outcome Types paired with the 4-quadrant Monday Commitments weekly tracking rhythm."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 274"
        className="svg-diagram"
        role="img"
        aria-label="Two-row diagram pairing the four Desired Outcome types above the four Monday Commitments weekly tracking quadrants"
      >
        <text
          x="22"
          y="24"
          fill="var(--color-ink-muted)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          FOUR TYPES OF DESIRED OUTCOMES (MAX 3 PER SPRINT)
        </text>

        {outcomeTypes.map((node, i) => {
          const x = 22 + i * 182;
          const active = selectedId === node.id;
          const t = toneVars(node.tone);
          return (
            <g
              key={node.id}
              className="svg-node"
              tabIndex={0}
              role="button"
              aria-pressed={active}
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
                x={x}
                y="38"
                width="170"
                height="68"
                rx="10"
                fill={active ? t.tint : 'var(--color-surface)'}
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.7}
              />
              <circle cx={x + 18} cy="64" r="5.5" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x={x + 32}
                y="69"
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="15"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <text
                x={x + 18}
                y="93"
                fill="var(--color-ink-muted)"
                fontSize="11.5"
                fontWeight="400"
                fontFamily="var(--font-sans)"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}

        {/* Connecting cadence bridge */}
        <line
          x1="22"
          y1="130"
          x2="738"
          y2="130"
          stroke="var(--color-ink-border)"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />

        <text
          x="22"
          y="156"
          fill="var(--color-ink-muted)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          WEEKLY EXECUTION · MONDAY COMMITMENTS WHITEBOARD
        </text>

        {mondayQuads.map((node, i) => {
          const x = 22 + i * 182;
          const active = selectedId === node.id;
          const t = toneVars(node.tone);
          return (
            <g
              key={node.id}
              className="svg-node"
              tabIndex={0}
              role="button"
              aria-pressed={active}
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
                x={x}
                y="170"
                width="170"
                height="82"
                rx="10"
                fill={active ? t.tint : 'var(--color-surface)'}
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.7}
              />
              <rect x={x + 14} y="184" width="22" height="22" rx="5" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x={x + 25}
                y="199"
                textAnchor="middle"
                fill="var(--pillar-btn-text)"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                {i + 1}
              </text>
              <text
                x={x + 44}
                y="200"
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="14"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <text
                x={x + 14}
                y="235"
                fill="var(--color-ink-muted)"
                fontSize="11.5"
                fontWeight="400"
                fontFamily="var(--font-sans)"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}
