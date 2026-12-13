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

/* ─── Visual 1 (Chapter 1): The 4+1 Non-Delegable Deep Competencies ─── */

const COMPETENCY_NODES: DiagramNode[] = [
  {
    id: 'core',
    label: 'Product Manager',
    sublabel: 'Leads without authority',
    title: 'Core Accountability · Value & Business Viability',
    detail:
      'Unlike a CEO, the Product Manager is not anyone’s boss. You earn influence with designers, engineers, and executives by becoming the team’s undisputed expert across these domains, ramping up in 2–3 months and sharing learnings openly.',
    metric: '2–3 mo ramp-up',
    tone: 'p1',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 43–49' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 1–4, 20' },
    ],
  },
  {
    id: 'customer',
    label: '1. Customer',
    sublabel: 'Pain, desires & buying',
    title: 'Deep Knowledge of the Customer (Qualitative + Product)',
    detail:
      'Become the company’s go-to expert on actual users and customers: their pains, desires, mental models, and (for B2B) how they work and decide to buy. Combines qualitative interviews ("why") with undisputed expertise in your own product.',
    metric: 'Why users behave',
    tone: 'p2',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 43–44' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 12–13' },
    ],
  },
  {
    id: 'data',
    label: '2. Data',
    sublabel: '30 min/day in analytics',
    title: 'Deep Knowledge of the Data (Non-Delegable)',
    detail:
      'Start each day with ~30 minutes in usage analytics, sales dashboards, and A/B test results. Analysts can help collect and model data, but understanding what customers are doing cannot be delegated. Focus on actionable metrics, never vanity metrics.',
    metric: 'Actionable ≠ vanity',
    tone: 'p5',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 44; Ch. 14, pp. 68–69' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 18–20' },
    ],
  },
  {
    id: 'business',
    label: '3. Business',
    sublabel: 'Stakeholders & legal',
    title: 'Deep Knowledge of the Business & Stakeholder Constraints',
    detail:
      'Often the hardest domain: understand finance (LTV, CAC, ARPU, margins), sales, marketing, legal, and operations. Convince key stakeholders you know their constraints and will only bring solutions that work within them, avoiding failures like YouTube’s $170M COPPA fine.',
    metric: 'Works for business',
    tone: 'p3',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 44–45, 51–52' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 15–16' },
    ],
  },
  {
    id: 'market',
    label: '4a. Market',
    sublabel: 'Demand side & sizing',
    title: 'Market Knowledge (Demand Side · Mkrtchyan Split)',
    detail:
      'Cagan groups Market & Industry together; Mkrtchyan splits them so teams do not confuse demand with supply. Market represents the demand side: customer segments, market size, willingness to pay, and macro behavioral shifts.',
    metric: 'Demand side',
    tone: 'p6',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 13–14, 17' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 45–46' },
    ],
  },
  {
    id: 'industry',
    label: '4b. Industry',
    sublabel: 'Supply, rivals & tech',
    title: 'Industry Knowledge (Supply Side, Ecosystems & Tech Trends)',
    detail:
      'Industry represents the supply side: competitors in crowded Red Oceans vs. untouched Blue Oceans, ecosystem compatibility, and enabling tech shifts (like AI/ML). Because sticky products resist switching, feature parity is never enough; build for tomorrow’s market.',
    metric: 'Supply & tech shifts',
    tone: 'p7',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 45–46' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 17–18' },
    ],
  },
];

export function FourDeepCompetenciesVisual() {
  const [selectedId, setSelectedId] = useState<string>('customer');
  const selected = COMPETENCY_NODES.find((n) => n.id === selectedId) ?? COMPETENCY_NODES[0];

  const spokes: {
    id: string;
    x: number;
    y: number;
    w: number;
    h: number;
    cx: number;
    cy: number;
    lineX: number;
    lineY: number;
  }[] = [
    { id: 'customer', x: 24, y: 24, w: 204, h: 66, cx: 126, cy: 57, lineX: 228, lineY: 64 },
    { id: 'data', x: 532, y: 24, w: 204, h: 66, cx: 634, cy: 57, lineX: 532, lineY: 64 },
    { id: 'business', x: 24, y: 186, w: 204, h: 66, cx: 126, cy: 219, lineX: 228, lineY: 210 },
    { id: 'market', x: 532, y: 122, w: 204, h: 62, cx: 634, cy: 153, lineX: 532, lineY: 153 },
    { id: 'industry', x: 532, y: 202, w: 204, h: 62, cx: 634, cy: 233, lineX: 532, lineY: 226 },
  ];

  const coreNode = COMPETENCY_NODES[0];
  const coreActive = selectedId === 'core';
  const coreTone = toneVars('p1');

  return (
    <DiagramFigure
      label="Interactive diagram · 4+1 Deep Competencies"
      hint="Click any domain to inspect"
      caption="Figure 1.4 · Cagan’s 4 non-delegable knowledges (with Mkrtchyan’s Market vs. Industry demand/supply split)."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 286"
        className="svg-diagram"
        role="img"
        aria-label="Interactive hub showing the Product Manager connected to Customer, Data, Business, Market, and Industry knowledge domains"
      >
        {/* Subtle bracket grouping Market + Industry as Cagan's 4th domain */}
        <rect
          x="520"
          y="104"
          width="228"
          height="172"
          rx="14"
          fill="var(--color-surface-sunk)"
          stroke="var(--color-border-strong)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <text
          x="634"
          y="117"
          textAnchor="middle"
          fill="var(--color-ink-muted)"
          fontSize="8.8"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          CAGAN #4 · SPLIT BY MKRTCHYAN
        </text>

        {/* Connector lines from center hub to spokes */}
        {spokes.map((s) => {
          const node = COMPETENCY_NODES.find((n) => n.id === s.id)!;
          const active = selectedId === s.id || coreActive;
          const t = toneVars(node.tone);
          return (
            <line
              key={`line-${s.id}`}
              x1="380"
              y1="143"
              x2={s.lineX}
              y2={s.lineY}
              stroke={active ? t.main : 'var(--color-border-strong)'}
              strokeWidth={active ? 2.4 : 1.5}
              strokeDasharray={active ? undefined : '4 4'}
            />
          );
        })}

        {/* Spoke cards */}
        {spokes.map((s) => {
          const node = COMPETENCY_NODES.find((n) => n.id === s.id)!;
          const active = selectedId === s.id;
          const t = toneVars(node.tone);
          return (
            <g
              key={s.id}
              className="svg-node"
              tabIndex={0}
              role="button"
              aria-pressed={active}
              onClick={() => {
                playPageFlip();
                setSelectedId(s.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  playPageFlip();
                  setSelectedId(s.id);
                }
              }}
            >
              <rect
                x={s.x}
                y={s.y}
                width={s.w}
                height={s.h}
                rx="10"
                fill={active ? t.tint : 'var(--color-surface)'}
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.7}
              />
              <circle cx={s.x + 20} cy={s.y + s.h / 2} r="6" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x={s.x + 36}
                y={s.y + s.h / 2 - 4}
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="14.5"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <text
                x={s.x + 36}
                y={s.y + s.h / 2 + 15}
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

        {/* Center Hub: Product Manager */}
        <g
          className="svg-node"
          tabIndex={0}
          role="button"
          aria-pressed={coreActive}
          onClick={() => {
            playPageFlip();
            setSelectedId('core');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              playPageFlip();
              setSelectedId('core');
            }
          }}
        >
          <rect
            x="284"
            y="95"
            width="192"
            height="96"
            rx="12"
            fill={coreActive ? coreTone.main : coreTone.tint}
            stroke={coreActive ? 'var(--color-ink-border)' : coreTone.main}
            strokeWidth={coreActive ? 2.6 : 2}
          />
          <text
            x="380"
            y="134"
            textAnchor="middle"
            fill={coreActive ? 'var(--pillar-btn-text)' : coreTone.ink}
            fontSize="16.5"
            fontWeight="400"
            fontFamily="var(--font-display)"
          >
            {coreNode.label}
          </text>
          <text
            x="380"
            y="156"
            textAnchor="middle"
            fill={coreActive ? 'var(--pillar-btn-text)' : 'var(--color-ink-secondary)'}
            opacity={coreActive ? '0.92' : '1'}
            fontSize="12"
            fontWeight="400"
            fontFamily="var(--font-sans)"
          >
            {coreNode.sublabel}
          </text>
          <text
            x="380"
            y="175"
            textAnchor="middle"
            fill={coreActive ? 'var(--pillar-btn-text)' : coreTone.ink}
            opacity={coreActive ? '0.88' : '1'}
            fontSize="9"
            fontWeight="700"
            fontFamily="var(--font-mono)"
          >
            TRUST THROUGH EXPERTISE
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}

/* ─── Visual 2 (Chapter 2): Cross-Functional Partners vs. Anti-Role Traps ─── */

const BOUNDARY_NODES: DiagramNode[] = [
  {
    id: 'designer',
    label: 'Product Designer',
    sublabel: 'Holistic UX & prototypes',
    title: 'Partner · Product Designer (Sit Side-by-Side, Never Agency)',
    detail:
      'A full discovery partner measured on product success rather than design output. Owns holistic User Experience (UX) across end-to-end touchpoints, prototyping, weekly user testing, and interaction + visual design. Never draw high-fidelity wireframes yourself or treat design as an internal service studio.',
    metric: 'Co-owns Discovery',
    tone: 'p5',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 11, pp. 53–58' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 30–31' },
    ],
  },
  {
    id: 'engineer',
    label: 'Tech Lead & Engineers',
    sublabel: 'Feasibility & architecture',
    title: 'Partner · Engineers & Tech Lead (Missionaries, Not Mercenaries)',
    detail:
      'Your most important daily relationship. Share customer pain and business constraints openly; solicit their ideas in discovery every day; never bluff and never dictate how to build. The Tech Lead has an explicit responsibility to co-discover strong solutions.',
    metric: 'Owns how & feasibility',
    tone: 'p2',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 12, pp. 59–62' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'p. 29' },
    ],
  },
  {
    id: 'pmm',
    label: 'Product Marketing',
    sublabel: 'Positioning & Go-to-Market',
    title: 'Partner · Product Marketing Manager (Market → Team)',
    detail:
      'Usually shared across multiple teams. Represents the market to the team by owning positioning, messaging, sales enablement, and the Go-to-Market (GTM) plan. In modern companies, Product Marketing partners in discovery and launch rather than handing specs to Product.',
    metric: 'Positioning & sales',
    tone: 'p6',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 13, pp. 63–65' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 29–30' },
    ],
  },
  {
    id: 'delivery',
    label: 'Delivery Manager',
    sublabel: 'Removes impediments',
    title: 'Partner · Delivery Manager (Essential at 5–10+ Teams)',
    detail:
      'A specialized project/program manager (often Scrum Master) whose mission is removing cross-team and organizational obstacles so teams ship faster. Without one in larger orgs (5–10+ teams), Product Managers drown in coordination and neglect discovery.',
    metric: 'Clears roadblocks',
    tone: 'p7',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 19, pp. 91–92' },
    ],
  },
  {
    id: 'trap-po',
    label: 'Split Product Owner',
    sublabel: 'Backlog clerk (≤10%)',
    title: 'Anti-Role Trap · Backlog Manager / Split Product Owner',
    detail:
      'Splitting "Discovery Product Manager" from "Delivery Product Owner" creates bureaucracy and kills innovation. Backlog administration is at most 10% of the job; in real product companies, the Product Manager must also be the Product Owner.',
    metric: 'Never split role',
    tone: 'p4',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, pp. 41, 50' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 26–27' },
    ],
  },
  {
    id: 'trap-idea',
    label: 'Idea Generator',
    sublabel: 'Mini Steve Jobs myth',
    title: 'Anti-Role Trap · Solo Idea Generator ("Mini Steve Jobs")',
    detail:
      'Great Product Managers do not invent every idea in isolation. Some of the strongest product breakthroughs come from engineers, designers, or customer-facing teammates; your job is to evaluate opportunities with evidence, not hoard credit for ideas.',
    metric: 'Curate, don’t solo',
    tone: 'p4',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 25–26' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 49' },
    ],
  },
  {
    id: 'trap-proj',
    label: 'Project / QA Clerk',
    sublabel: 'Dates & manual testing',
    title: 'Anti-Role Trap · Project Manager or Manual QA Tester',
    detail:
      'Projects have fixed start/end dates and ship outputs; products are continuous journeys toward business outcomes. Likewise, doing light acceptance checks is fine, but acting as the team’s QA tester signals missing test automation.',
    metric: 'Outcomes ≠ schedules',
    tone: 'p4',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 27–28' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 10, p. 49; Ch. 14, p. 69' },
    ],
  },
];

export function RoleBoundaryMapVisual() {
  const [selectedId, setSelectedId] = useState<string>('designer');
  const selected = BOUNDARY_NODES.find((n) => n.id === selectedId) ?? BOUNDARY_NODES[0];

  const partners = BOUNDARY_NODES.slice(0, 4);
  const traps = BOUNDARY_NODES.slice(4);

  return (
    <DiagramFigure
      label="Interactive diagram · Role Boundaries & Anti-Roles"
      hint="Click any partner or trap"
      caption="Figure 1.5 · Strong Product Managers partner deeply with adjacent specialists while refusing to collapse into backlog, project, or solo-idea traps."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 326"
        className="svg-diagram"
        role="img"
        aria-label="Two-column map contrasting True Cross-Functional Partners on the left against Anti-Role Traps on the right"
      >
        {/* Left Zone: True Partners */}
        <rect
          x="16"
          y="14"
          width="350"
          height="298"
          rx="16"
          fill="var(--p2-tint)"
          stroke="var(--p2-border)"
          strokeWidth="1.5"
        />
        <text
          x="36"
          y="40"
          fill="var(--p2-ink)"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          TRUE PARTNERS · COLLABORATE, DON’T ABSORB
        </text>

        {partners.map((node, i) => {
          const y = 54 + i * 62;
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
                x="32"
                y={y}
                width="318"
                height="52"
                rx="9"
                fill="var(--color-surface)"
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.6}
              />
              <rect x="44" y={y + 13} width="26" height="26" rx="6" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x="57"
                y={y + 30}
                textAnchor="middle"
                fill="var(--pillar-btn-text)"
                fontSize="11"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                {i + 1}
              </text>
              <text
                x="82"
                y={y + 23}
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="14.5"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <text
                x="82"
                y={y + 41}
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

        {/* Right Zone: Anti-Role Traps */}
        <rect
          x="394"
          y="14"
          width="350"
          height="298"
          rx="14"
          fill="var(--p4-tint)"
          stroke="var(--p4-border)"
          strokeWidth="1.8"
        />
        <text
          x="414"
          y="40"
          fill="var(--p4-ink)"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          ANTI-ROLE TRAPS · WHAT THE ROLE IS NOT
        </text>

        {traps.map((node, i) => {
          const y = 66 + i * 78;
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
                x="410"
                y={y}
                width="318"
                height="62"
                rx="9"
                fill="var(--color-surface)"
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.6}
              />
              <rect x="422" y={y + 18} width="26" height="26" rx="6" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x="435"
                y={y + 35}
                textAnchor="middle"
                fill="var(--pillar-btn-text)"
                fontSize="12"
                fontWeight="700"
                fontFamily="var(--font-mono)"
              >
                ✕
              </text>
              <text
                x="460"
                y={y + 27}
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="14.5"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <text
                x="460"
                y={y + 46}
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

/* ─── Visual 3 (Chapter 3): Company Stages & Career Decision Ladder ─── */

const STAGE_LADDER_NODES: DiagramNode[] = [
  {
    id: 'stage-startup',
    label: 'Startup',
    sublabel: '<25 eng · Race to fit',
    title: 'Company Stage 1 · Early-Stage Startup (Pre-Seed to Series A)',
    detail:
      'Usually 1–3 (up to 5) product teams and fewer than 25 engineers. A co-founder (often the CEO) covers the Product Manager role. The sole priority is achieving Product/Market Fit (PMF) before cash runs out, with low bureaucracy and fast, cheap discovery.',
    metric: '1–5 teams · Cash clock',
    tone: 'p3',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 3, pp. 9–10' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 20–21' },
    ],
  },
  {
    id: 'stage-growth',
    label: 'Growth-Stage',
    sublabel: '25–100s eng · Scale',
    title: 'Company Stage 2 · Emerging / Growth-Stage (Series B+)',
    detail:
      '25 to several hundred engineers. Product/Market Fit is reached, but org stress erupts: teams lose the big picture, early Go-to-Market (GTM) stops fitting adjacent products, tech debt piles up, and leadership must hire a VP of Product and balance big bets with safer medium bets.',
    metric: 'Replicate & scale',
    tone: 'p1',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 4, pp. 11–12' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 21–23' },
    ],
  },
  {
    id: 'stage-enterprise',
    label: 'Enterprise',
    sublabel: 'Consistent innovation',
    title: 'Company Stage 3 · Enterprise (Avoiding the Slow Death Spiral)',
    detail:
      'Stakeholders fiercely protect the core business ("value capture"), causing slow decisions, design by committee, and failed "innovation centers." Winning enterprises (Adobe, Amazon, Netflix, Apple) keep creating new disruptive value rather than coasting on brand.',
    metric: 'Value creation ≠ capture',
    tone: 'p5',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 5, pp. 13–14' },
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 23–25' },
    ],
  },
  {
    id: 'lvl-apm',
    label: 'Associate',
    sublabel: '1–2 yrs · Feature scope',
    title: 'Career Level · Associate Product Manager (Rotational)',
    detail:
      '1–2 years of experience, often rotating across teams. In Mkrtchyan’s referral-program example, the Associate Product Manager (APM) evaluates a bounded question: should we add Twitter as a sharing option inside an existing referral flow?',
    metric: 'Bounded feature bet',
    tone: 'p7',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 31–32' },
    ],
  },
  {
    id: 'lvl-pm',
    label: 'Product Mgr',
    sublabel: '3+ yrs · Area owner',
    title: 'Career Level · Product Manager (Full Squad Owner)',
    detail:
      '3+ years of experience owning a full product area and mastering its domain in the first 3 months. In the referral example, decides how the Twitter API integration should work and prioritizes it against other squad bets.',
    metric: 'Owns product area',
    tone: 'p6',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 32–33' },
    ],
  },
  {
    id: 'lvl-spm',
    label: 'Senior Product',
    sublabel: 'Strategic bets',
    title: 'Career Level · Senior Product Manager (Multi-Bet Strategy)',
    detail:
      'Deep B2C/B2B pattern recognition across multiple launches. Instead of optimizing one channel, decides the strategic question upstream: should the company even build a referral program compared to other growth levers?',
    metric: 'Should we build it?',
    tone: 'p2',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 33–34' },
    ],
  },
  {
    id: 'lvl-lead',
    label: 'Group / Director',
    sublabel: 'Dual Track · Specialist vs. People',
    title: 'Career Level · Dual Track: Group Product Manager vs. Director of Product',
    detail:
      'The ladder forks: Group Product Managers stay hands-on as Individual Contributor (IC) domain specialists mentoring peers across their product line; Directors of Product shift to people management, hiring, and multi-team strategy, reporting to the VP of Product or Chief Product Officer (CPO).',
    metric: 'Domain mentor or people lead',
    tone: 'p1',
    citations: [
      { bookId: 'empower-b', bookShortTitle: 'Empower Part B', location: 'pp. 34–36' },
    ],
  },
];

export function StageAndLadderVisual() {
  const [selectedId, setSelectedId] = useState<string>('stage-growth');
  const selected = STAGE_LADDER_NODES.find((n) => n.id === selectedId) ?? STAGE_LADDER_NODES[0];

  const stages = STAGE_LADDER_NODES.slice(0, 3);
  const levels = STAGE_LADDER_NODES.slice(3);

  return (
    <DiagramFigure
      label="Interactive diagram · Company Stages & Career Ladder"
      hint="Click any stage or career level"
      caption="Figure 1.6 · How the Product Manager’s core challenge shifts from Startup to Enterprise, and how decision scope widens from Associate to Director and VP."
      selectedNode={selected}
    >
      <svg
        viewBox="0 0 760 264"
        className="svg-diagram"
        role="img"
        aria-label="Two-row interactive diagram showing Startup, Growth-Stage, and Enterprise stages above the APM to GPM/Director career ladder"
      >
        {/* Row 1 Label */}
        <text
          x="24"
          y="24"
          fill="var(--color-ink-muted)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          COMPANY EVOLUTION · HOW PRODUCT LEADERSHIP SHIFTS
        </text>

        {/* Stage arrows */}
        <path d="M 244 74 L 266 74" stroke="var(--color-border-strong)" strokeWidth="2" />
        <polygon points="266,70 274,74 266,78" fill="var(--color-border-strong)" />
        <path d="M 490 74 L 512 74" stroke="var(--color-border-strong)" strokeWidth="2" />
        <polygon points="512,70 520,74 512,78" fill="var(--color-border-strong)" />

        {/* Row 1: 3 Company Stages */}
        {stages.map((node, i) => {
          const x = 24 + i * 246;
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
                width="220"
                height="72"
                rx="10"
                fill={active ? t.tint : 'var(--color-surface)'}
                stroke={active ? 'var(--color-ink-border)' : t.border}
                strokeWidth={active ? 2.4 : 1.7}
              />
              <circle cx={x + 22} cy="64" r="6" fill={t.main} stroke="var(--color-ink-border)" strokeWidth="1.2" />
              <text
                x={x + 38}
                y="69"
                fill={active ? t.ink : 'var(--color-ink)'}
                fontSize="15"
                fontWeight="400"
                fontFamily="var(--font-display)"
              >
                {node.label}
              </text>
              <text
                x={x + 22}
                y="94"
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

        {/* Divider */}
        <line
          x1="24"
          y1="136"
          x2="736"
          y2="136"
          stroke="var(--color-ink-border)"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />

        {/* Row 2 Label */}
        <text
          x="24"
          y="160"
          fill="var(--color-ink-muted)"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="var(--font-mono)"
        >
          CAREER LADDER · DECISION SCOPE EXPANSION (MKRTCHYAN REFERRAL EXAMPLE)
        </text>

        {/* Row 2: 4 Career Levels */}
        {levels.map((node, i) => {
          const x = 24 + i * 182;
          const active = selectedId === node.id;
          const t = toneVars(node.tone);
          return (
            <g key={node.id}>
              {i < levels.length - 1 && (
                <>
                  <line
                    x1={x + 166}
                    y1="210"
                    x2={x + 178}
                    y2="210"
                    stroke="var(--color-ink-border)"
                    strokeWidth="1.8"
                  />
                  <polygon
                    points={`${x + 177},206 ${x + 184},210 ${x + 177},214`}
                    fill="var(--color-ink-border)"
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
                  y="174"
                  width="166"
                  height="72"
                  rx="10"
                  fill={active ? t.tint : 'var(--color-surface)'}
                  stroke={active ? 'var(--color-ink-border)' : t.border}
                  strokeWidth={active ? 2.4 : 1.7}
                />
                <text
                  x={x + 16}
                  y="204"
                  fill={active ? t.ink : 'var(--color-ink)'}
                  fontSize="14.5"
                  fontWeight="400"
                  fontFamily="var(--font-display)"
                >
                  {node.label}
                </text>
                <text
                  x={x + 16}
                  y="227"
                  fill="var(--color-ink-muted)"
                  fontSize="11.5"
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
