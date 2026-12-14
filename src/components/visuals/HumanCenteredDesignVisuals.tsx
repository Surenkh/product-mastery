import { useState } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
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

function handleActivateKey(e: KeyboardEvent<SVGGElement>, onActivate: () => void) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    onActivate();
  }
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
          <span className="visual-inspector-metric">{selectedNode.metric}</span>
        </div>
        <p className="visual-inspector-body">{selectedNode.detail}</p>
        <CitationList citations={selectedNode.citations} />
      </div>

      <figcaption className="visual-caption">{caption}</figcaption>
    </figure>
  );
}

/* ============================================================================
   VISUAL 3.1-A: Don Norman's 7 Stages of Action, Gulfs & 3 Processing Levels
   ============================================================================ */

interface StageNode extends DiagramNode {
  shortLabel: string;
  question: string;
}

const SEVEN_STAGES_NODES: Record<string, StageNode> = {
  goal: {
    id: 'goal',
    shortLabel: 'Goal',
    question: 'What do I want to accomplish?',
    title: 'Stage 1 · Forming the Goal (Reflective Level)',
    metric: 'Reflective · Start',
    tone: 'p3',
    detail:
      'Diagnostic question: "What do I want to accomplish?" Failure symptom: the product forces a rigid internal workflow instead of honoring the user’s real intent (for example, forcing manual file-folder syntax when the user just wants to share a note). Start every workflow by anchoring on the root goal, not the UI widget.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 40–44, 71–73' }],
  },
  plan: {
    id: 'plan',
    shortLabel: 'Plan',
    question: 'What are the alternatives?',
    title: 'Stage 2 · Plan the Action (Gulf of Execution)',
    metric: 'Execution · Reflective',
    tone: 'p2',
    detail:
      'Diagnostic question: "What are the alternative action sequences?" Failure symptom: users hesitate at a blank dashboard because no clear conceptual model suggests which paths exist. Provide a coherent conceptual model and obvious primary entry points so valid plans surface immediately.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 40–43, 71–72' }],
  },
  specify: {
    id: 'specify',
    shortLabel: 'Specify',
    question: 'What action can I do now?',
    title: 'Stage 3 · Specify an Action Sequence (Gulf of Execution)',
    metric: 'Execution · Behavioral',
    tone: 'p2',
    detail:
      'Diagnostic question: "What action can I do now?" Failure symptom: users stare at flat, unlabeled controls or mystery icons and guess which button maps to their plan. Strong signifiers, clear constraints, and natural mappings eliminate guessing before the click.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 38–43, 71–72' }],
  },
  perform: {
    id: 'perform',
    shortLabel: 'Perform',
    question: 'How do I do it?',
    title: 'Stage 4 · Perform the Action (Visceral Motor Level)',
    metric: 'Execution · Visceral',
    tone: 'p4',
    detail:
      'Diagnostic question: "How do I do it?" Failure symptom: tiny tap targets, awkward drag gestures, or ambiguous physical controls (like Norman Doors with pull handles on push doors) cause physical fumbles. Match physical affordances and motor ergonomics to natural human movement.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 40–44, 71–72' }],
  },
  world: {
    id: 'world',
    shortLabel: 'The World',
    question: 'Interface & physical state',
    title: 'The World · Physical & Digital System State',
    metric: 'Execution -> Evaluation',
    tone: 'p6',
    detail:
      'Every executed action alters the state of the world (a database record, a thermostat setting, or a checkout total). Users cannot see internal code; they rely strictly on the System Image projected back across the Gulf of Evaluation.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 1, pp. 31–32; Ch. 2, pp. 40–42' }],
  },
  perceive: {
    id: 'perceive',
    shortLabel: 'Perceive',
    question: 'What happened?',
    title: 'Stage 5 · Perceive the State of the World (Visceral Sensory Level)',
    metric: 'Evaluation · Visceral',
    tone: 'p1',
    detail:
      'Diagnostic question: "What happened?" Failure symptom: the user clicks "Pay" or "Submit", nothing visibly moves, and they click three more times causing duplicate orders. Provide immediate, perceivable sensory feedback (visual state change, progress indicator, or confirmation chime) within a fraction of a second.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 38–44, 71–73' }],
  },
  interpret: {
    id: 'interpret',
    shortLabel: 'Interpret',
    question: 'What does it mean?',
    title: 'Stage 6 · Interpret the Perception (Behavioral Level)',
    metric: 'Evaluation · Behavioral',
    tone: 'p1',
    detail:
      'Diagnostic question: "What does it mean?" Failure symptom: cryptic error codes like "Error 422" or silent spinning icons force users to invent false mental models. Translate system changes into plain human language tied directly to the user’s conceptual model.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 40–45, 71–73' }],
  },
  compare: {
    id: 'compare',
    shortLabel: 'Compare',
    question: 'Did I reach my goal?',
    title: 'Stage 7 · Compare Outcome with Goal (Reflective Level)',
    metric: 'Evaluation · Reflective',
    tone: 'p5',
    detail:
      'Diagnostic question: "Is this okay? Have I accomplished my goal?" Failure symptom: users close an app unsure whether their booking was confirmed or saved, triggering support tickets or learned helplessness. Close the loop with an unmistakable summary matching the original goal.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 40–46, 52–56, 71–73' }],
  },
  'gulf-execution': {
    id: 'gulf-execution',
    shortLabel: 'Gulf of Execution',
    question: 'How do I work this?',
    title: 'Bridge: Gulf of Execution (Feedforward)',
    metric: 'Feedforward Design',
    tone: 'p2',
    detail:
      'The Gulf of Execution measures how hard it is to figure out what actions are possible and how to execute them. Designers bridge it with Feedforward: visible signifiers, sensible constraints, natural mappings, and a clear conceptual model.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 38–40, 71–72' }],
  },
  'gulf-evaluation': {
    id: 'gulf-evaluation',
    shortLabel: 'Gulf of Evaluation',
    question: 'What state is it in?',
    title: 'Bridge: Gulf of Evaluation (Feedback)',
    metric: 'Feedback Design',
    tone: 'p1',
    detail:
      'The Gulf of Evaluation measures the effort required to interpret the physical or digital state of the system and check whether expectations were met. Designers bridge it with timely, informative Feedback and an honest conceptual model.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 38–40, 72–73' }],
  },
  'lvl-reflective': {
    id: 'lvl-reflective',
    shortLabel: 'Reflective',
    question: 'Conscious meaning & blame',
    title: 'Reflective Processing Level (Goal, Plan & Compare)',
    metric: 'Conscious · Slow',
    tone: 'p5',
    detail:
      'Home of conscious thought, deep understanding, and emotional memory (pride, shame, or self-blame). When poorly designed systems confuse users, Reflective processing often triggers "learned helplessness" where users wrongly blame themselves instead of the interface.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 52–56, 61–65' }],
  },
  'lvl-behavioral': {
    id: 'lvl-behavioral',
    shortLabel: 'Behavioral',
    question: 'Learned skills & expectations',
    title: 'Behavioral Processing Level (Specify & Interpret)',
    metric: 'Subconscious · Skilled',
    tone: 'p2',
    detail:
      'Drives learned routines, muscle memory, and subconscious expectations. Every action carries an expectation of what should happen next; matching those expectations produces calm mastery, while broken feedback triggers immediate frustration.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 50–54' }],
  },
  'lvl-visceral': {
    id: 'lvl-visceral',
    shortLabel: 'Visceral',
    question: 'Immediate sensory & motor response',
    title: 'Visceral Processing Level (Perform & Perceive)',
    metric: 'Automatic · Fast',
    tone: 'p4',
    detail:
      'The fastest, pre-conscious layer governing immediate sensory perception (color contrast, motion, tactile feel) and direct motor responses. Visceral signals judge safety, quality, and clarity in milliseconds before conscious reflection begins.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 2, pp. 49–50, 54–56' }],
  },
};

export function GulfSevenStagesVisual() {
  const [selectedId, setSelectedId] = useState<string>('gulf-execution');
  const [overlayMode, setOverlayMode] = useState<'bridges' | 'levels'>('bridges');
  const selected = SEVEN_STAGES_NODES[selectedId] ?? SEVEN_STAGES_NODES['gulf-execution'];

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  const renderStageBox = (id: string, x: number, y: number, w: number, h: number, baseFill: string, baseStroke: string) => {
    const node = SEVEN_STAGES_NODES[id];
    const isSelected = selectedId === id;
    const fill = isSelected ? 'var(--note-yellow)' : baseFill;
    const ink = isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)';
    const subInk = isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)';
    return (
      <g
        key={id}
        className="diagram-node"
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        onClick={() => selectNode(id)}
        onKeyDown={(e) => handleActivateKey(e, () => selectNode(id))}
      >
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="9"
          fill={fill}
          stroke={isSelected ? 'var(--color-ink-border)' : baseStroke}
          strokeWidth={isSelected ? '2.4' : '1.6'}
        />
        <text x={x + w / 2} y={y + 22} textAnchor="middle" fill={ink} fontFamily="var(--font-display)" fontSize="15.5">
          {node.shortLabel}
        </text>
        <text
          x={x + w / 2}
          y={y + 39}
          textAnchor="middle"
          fill={subInk}
          opacity={isSelected ? 0.85 : 1}
          fontFamily="var(--font-sans)"
          fontSize="10.5"
          fontWeight="600"
        >
          {node.question}
        </text>
      </g>
    );
  };

  return (
    <DiagramFigure
      label="Figure 3.1 · Norman's 7 Stages of Action & Dual Gulfs"
      caption="Click any of the 7 stages, the World, or the center overlays to inspect diagnostic questions, failure symptoms, and Norman's processing levels."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={overlayMode === 'bridges' ? 'true' : undefined}
            aria-pressed={overlayMode === 'bridges'}
            onClick={() => {
              playPageFlip();
              setOverlayMode('bridges');
              if (selectedId.startsWith('lvl-')) setSelectedId('gulf-execution');
            }}
          >
            Design Bridges (Feedforward & Feedback)
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={overlayMode === 'levels' ? 'true' : undefined}
            aria-pressed={overlayMode === 'levels'}
            onClick={() => {
              playPageFlip();
              setOverlayMode('levels');
              if (selectedId.startsWith('gulf-')) setSelectedId('lvl-reflective');
            }}
          >
            3 Levels of Processing
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 385"
        role="img"
        aria-label="Don Norman's 7 Stages of Action connecting Goal, Execution stages, The World, and Evaluation stages across the Gulfs of Execution and Evaluation"
        className="svg-diagram"
      >
        {/* Connecting loop arrows */}
        {/* Goal -> Plan */}
        <path
          d="M 272 37 L 154 37 L 154 88"
          fill="none"
          stroke="var(--p2-main)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <polyline points="148,80 154,90 160,80" fill="none" stroke="var(--p2-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Plan -> Specify -> Perform */}
        <line x1="154" y1="146" x2="154" y2="162" stroke="var(--p2-main)" strokeWidth="2.2" />
        <polyline points="149,156 154,164 159,156" fill="none" stroke="var(--p2-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="154" y1="220" x2="154" y2="236" stroke="var(--p2-main)" strokeWidth="2.2" />
        <polyline points="149,230 154,238 159,230" fill="none" stroke="var(--p2-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Perform -> World */}
        <path
          d="M 154 294 L 154 344 L 246 344"
          fill="none"
          stroke="var(--p2-main)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <polyline points="238,338 248,344 238,350" fill="none" stroke="var(--p2-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* World -> Perceive */}
        <path
          d="M 508 344 L 606 344 L 606 298"
          fill="none"
          stroke="var(--p1-main)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <polyline points="600,306 606,296 612,306" fill="none" stroke="var(--p1-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Perceive -> Interpret -> Compare */}
        <line x1="606" y1="240" x2="606" y2="224" stroke="var(--p1-main)" strokeWidth="2.2" />
        <polyline points="601,230 606,222 611,230" fill="none" stroke="var(--p1-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="606" y1="166" x2="606" y2="150" stroke="var(--p1-main)" strokeWidth="2.2" />
        <polyline points="601,156 606,148 611,156" fill="none" stroke="var(--p1-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Compare -> Goal */}
        <path
          d="M 606 92 L 606 37 L 492 37"
          fill="none"
          stroke="var(--p1-main)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <polyline points="500,31 490,37 500,43" fill="none" stroke="var(--p1-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Side vertical labels */}
        <text x="26" y="192" textAnchor="middle" transform="rotate(-90 26 192)" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
          EXECUTION (DOING)
        </text>
        <text x="734" y="192" textAnchor="middle" transform="rotate(90 734 192)" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
          EVALUATION (CHECKING)
        </text>

        {/* Top Goal & Bottom World */}
        {renderStageBox('goal', 274, 14, 212, 48, 'var(--p3-tint)', 'var(--p3-border)')}
        {renderStageBox('world', 250, 318, 258, 50, 'var(--p6-tint)', 'var(--p6-border)')}

        {/* Left Execution Stages */}
        {renderStageBox('plan', 54, 92, 200, 52, 'var(--slab-sky-bg)', 'var(--p2-border)')}
        {renderStageBox('specify', 54, 166, 200, 52, 'var(--slab-sky-bg)', 'var(--p2-border)')}
        {renderStageBox('perform', 54, 240, 200, 52, 'var(--slab-gold-bg)', 'var(--p4-border)')}

        {/* Right Evaluation Stages */}
        {renderStageBox('compare', 506, 92, 200, 52, 'var(--p5-tint)', 'var(--p5-border)')}
        {renderStageBox('interpret', 506, 166, 200, 52, 'var(--slab-lime-bg)', 'var(--p1-border)')}
        {renderStageBox('perceive', 506, 240, 200, 52, 'var(--slab-lime-bg)', 'var(--p1-border)')}

        {/* Center Overlay: Design Bridges OR 3 Processing Levels */}
        {overlayMode === 'bridges' ? (
          <g>
            {/* Gulf of Execution Card */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'gulf-execution'}
              onClick={() => selectNode('gulf-execution')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('gulf-execution'))}
            >
              <line x1="254" y1="138" x2="274" y2="138" stroke="var(--p2-main)" strokeWidth="2" strokeDasharray="4 3" />
              <rect
                x="274"
                y="94"
                width="212"
                height="88"
                rx="10"
                fill={selectedId === 'gulf-execution' ? 'var(--note-yellow)' : 'var(--p2-tint-soft)'}
                stroke={selectedId === 'gulf-execution' ? 'var(--color-ink-border)' : 'var(--p2-border)'}
                strokeWidth={selectedId === 'gulf-execution' ? '2.4' : '1.8'}
              />
              <text
                x="380"
                y="116"
                textAnchor="middle"
                fill={selectedId === 'gulf-execution' ? 'var(--color-ink-on-sticker)' : 'var(--p2-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                GULF OF EXECUTION
              </text>
              <text
                x="380"
                y="137"
                textAnchor="middle"
                fill={selectedId === 'gulf-execution' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="15"
              >
                Feedforward Bridge
              </text>
              <text
                x="380"
                y="155"
                textAnchor="middle"
                fill={selectedId === 'gulf-execution' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                fontFamily="var(--font-sans)"
                fontSize="10.5"
                fontWeight="600"
              >
                Signifiers · Constraints
              </text>
              <text
                x="380"
                y="170"
                textAnchor="middle"
                fill={selectedId === 'gulf-execution' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                fontFamily="var(--font-sans)"
                fontSize="10.5"
                fontWeight="600"
              >
                Mappings · Conceptual Model
              </text>
            </g>

            {/* Gulf of Evaluation Card */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'gulf-evaluation'}
              onClick={() => selectNode('gulf-evaluation')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('gulf-evaluation'))}
            >
              <line x1="486" y1="244" x2="506" y2="244" stroke="var(--p1-main)" strokeWidth="2" strokeDasharray="4 3" />
              <rect
                x="274"
                y="200"
                width="212"
                height="88"
                rx="10"
                fill={selectedId === 'gulf-evaluation' ? 'var(--note-yellow)' : 'var(--p1-tint-soft)'}
                stroke={selectedId === 'gulf-evaluation' ? 'var(--color-ink-border)' : 'var(--p1-border)'}
                strokeWidth={selectedId === 'gulf-evaluation' ? '2.4' : '1.8'}
              />
              <text
                x="380"
                y="222"
                textAnchor="middle"
                fill={selectedId === 'gulf-evaluation' ? 'var(--color-ink-on-sticker)' : 'var(--p1-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                GULF OF EVALUATION
              </text>
              <text
                x="380"
                y="243"
                textAnchor="middle"
                fill={selectedId === 'gulf-evaluation' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="15"
              >
                Feedback Bridge
              </text>
              <text
                x="380"
                y="261"
                textAnchor="middle"
                fill={selectedId === 'gulf-evaluation' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                fontFamily="var(--font-sans)"
                fontSize="10.5"
                fontWeight="600"
              >
                Immediate Informative Feedback
              </text>
              <text
                x="380"
                y="276"
                textAnchor="middle"
                fill={selectedId === 'gulf-evaluation' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                fontFamily="var(--font-sans)"
                fontSize="10.5"
                fontWeight="600"
              >
                Honest System Image
              </text>
            </g>
          </g>
        ) : (
          <g>
            {[
              { id: 'lvl-reflective', y: 92, bg: 'var(--p5-tint-soft)', border: 'var(--p5-border)', ink: 'var(--p5-ink)', tag: 'REFLECTIVE LEVEL', sub: 'Goal · Plan · Compare' },
              { id: 'lvl-behavioral', y: 166, bg: 'var(--p2-tint-soft)', border: 'var(--p2-border)', ink: 'var(--p2-ink)', tag: 'BEHAVIORAL LEVEL', sub: 'Specify · Interpret' },
              { id: 'lvl-visceral', y: 240, bg: 'var(--p4-tint-soft)', border: 'var(--p4-border)', ink: 'var(--p4-ink)', tag: 'VISCERAL LEVEL', sub: 'Perform · Perceive' },
            ].map((lvl) => {
              const isSelected = selectedId === lvl.id;
              return (
                <g
                  key={lvl.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(lvl.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(lvl.id))}
                >
                  <line x1="254" y1={lvl.y + 26} x2="274" y2={lvl.y + 26} stroke={lvl.border} strokeWidth="1.8" strokeDasharray="4 3" />
                  <line x1="486" y1={lvl.y + 26} x2="506" y2={lvl.y + 26} stroke={lvl.border} strokeWidth="1.8" strokeDasharray="4 3" />
                  <rect
                    x="274"
                    y={lvl.y}
                    width="212"
                    height="52"
                    rx="9"
                    fill={isSelected ? 'var(--note-yellow)' : lvl.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : lvl.border}
                    strokeWidth={isSelected ? '2.4' : '1.8'}
                  />
                  <text
                    x="380"
                    y={lvl.y + 21}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : lvl.ink}
                    fontFamily="var(--font-mono)"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {lvl.tag}
                  </text>
                  <text
                    x="380"
                    y={lvl.y + 39}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {lvl.sub}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.1-B: 4 Constraints, Forcing Functions & Knowledge in World vs. Head
   ============================================================================ */

const CONSTRAINTS_NODES: Record<string, DiagramNode> = {
  physical: {
    id: 'physical',
    title: '1. Physical Constraints (Shape & Mechanics)',
    metric: 'Zero Training Needed',
    tone: 'p2',
    detail:
      'Physical properties limit possible operations without instructions. Reversible USB-C connectors eliminate upside-down insertion entirely, while asymmetric Lego motorcycle axles physically prevent attaching the wrong wheel to the wrong mount. Strongest when visible before the user acts.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 123–126' }],
  },
  cultural: {
    id: 'cultural',
    title: '2. Cultural Constraints (Shared Conventions)',
    metric: 'Learned Social Norms',
    tone: 'p5',
    detail:
      'Accepted social conventions dictate how people interpret colors, gestures, and layouts (such as red signaling stop/danger, or scrolling conventions). Cultural constraints work fast inside one community yet break unexpectedly across regions or generations.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 126–128' }],
  },
  semantic: {
    id: 'semantic',
    title: '3. Semantic Constraints (Meaning of the Situation)',
    metric: 'Context & World Knowledge',
    tone: 'p4',
    detail:
      'Meaning derived from the real-world situation narrows valid actions. On Norman’s toy Lego motorcycle, the rider faces forward toward the handlebars and the windshield mounts in front of the rider because real-world meaning makes reversed assembly nonsensical.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 128–129' }],
  },
  logical: {
    id: 'logical',
    title: '4. Logical Constraints (Natural Mapping & Reasoning)',
    metric: 'Spatial & Functional Logic',
    tone: 'p1',
    detail:
      'Logical relationships connect layout directly to effect: two switches arranged next to two lights map left-to-left and right-to-right. Likewise, finding one leftover screw after assembling furniture logically proves a step was missed.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 129–130' }],
  },
  interlock: {
    id: 'interlock',
    title: 'Forcing Function · Interlock (Strict Sequence)',
    metric: 'Sequence Gate',
    tone: 'p3',
    detail:
      'Forces operations to take place in proper order. Opening a microwave door automatically cuts power before a hand enters, and modern cars require pressing the brake pedal before shifting out of Park. Ideal for high-consequence sequential steps.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 141–143' }],
  },
  'lock-in': {
    id: 'lock-in',
    title: 'Forcing Function · Lock-In (Prevent Premature Exit)',
    metric: 'Continuity Guard',
    tone: 'p2',
    detail:
      'Keeps an active operation running to prevent someone from stopping it accidentally. Examples include "Save changes before closing?" dialogs on unsaved documents and recessed or flip-covered server power switches that resist an accidental elbow bump.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 143–144' }],
  },
  lockout: {
    id: 'lockout',
    title: 'Forcing Function · Lockout (Block Dangerous Entry)',
    metric: 'Hazard Barrier',
    tone: 'p4',
    detail:
      'Prevents an unwanted event from occurring or blocks physical entry into a hazardous zone. Stairwell lockout bars in high-rises block evacuating occupants from accidentally running past the ground floor down into a smoke-filled basement.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 144–145' }],
  },
  caveat: {
    id: 'caveat',
    title: 'Critical Failure Caveat · Bypassed Forcing Functions',
    metric: 'Friction Warning',
    tone: 'p3',
    detail:
      'Norman warns that forcing functions that feel annoying during routine work get actively defeated: workers prop open heavy fire doors with wedges, tape down safety switches, or disable security alerts. Make safe paths convenient so people never feel forced to sabotage them.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 4, pp. 145–146' }],
  },
  'know-world': {
    id: 'know-world',
    title: 'Knowledge in the World (External Signifiers)',
    metric: 'Zero Memory Load',
    tone: 'p6',
    detail:
      'Information embedded directly in visible labels, spatial constraints, and cues. Requires no prior training and remains reliable whenever visible, though reading external cues is slower than acting from habit and clutter can overwhelm the screen.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 3, pp. 109–111' }],
  },
  'know-head': {
    id: 'know-head',
    title: 'Knowledge in the Head (Memory & Mental Models)',
    metric: 'Fast Yet Fragile',
    tone: 'p5',
    detail:
      'Learned shortcuts, passwords, and mental models stored in human memory. Enables rapid, expert execution once learned, yet imposes steep onboarding friction and breaks down easily under stress, fatigue, or interruption. Great interfaces pair both.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 3, pp. 109–111' }],
  },
};

export function ConstraintsForcingFunctionsVisual() {
  const [mode, setMode] = useState<'constraints' | 'forcing'>('constraints');
  const [selectedId, setSelectedId] = useState<string>('physical');
  const selected = CONSTRAINTS_NODES[selectedId] ?? CONSTRAINTS_NODES.physical;

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  return (
    <DiagramFigure
      label="Figure 3.2 · Design Constraints, Forcing Functions & Knowledge Split"
      caption="Toggle between Norman's 4 Design Constraints and Forcing Functions plus Knowledge in the World vs. Head, then click any card to inspect mechanisms and failure caveats."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'constraints' ? 'true' : undefined}
            aria-pressed={mode === 'constraints'}
            onClick={() => {
              playPageFlip();
              setMode('constraints');
              setSelectedId('physical');
            }}
          >
            4 Design Constraints
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'forcing' ? 'true' : undefined}
            aria-pressed={mode === 'forcing'}
            onClick={() => {
              playPageFlip();
              setMode('forcing');
              setSelectedId('interlock');
            }}
          >
            Forcing Functions & Knowledge
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 368"
        role="img"
        aria-label="Interactive comparison of Norman's four design constraints, three forcing functions, and knowledge in the world versus in the head"
        className="svg-diagram"
      >
        {mode === 'constraints' ? (
          <g>
            {[
              {
                id: 'physical',
                x: 24,
                y: 22,
                tag: '01 · PHYSICAL',
                heading: 'Physical Constraints',
                line1: 'Shape, size & mechanics limit valid moves',
                line2: 'Ex: Symmetrical USB-C plug, Lego axle fit',
                bg: 'var(--slab-sky-bg)',
                border: 'var(--p2-border)',
                ink: 'var(--p2-ink)',
              },
              {
                id: 'cultural',
                x: 394,
                y: 22,
                tag: '02 · CULTURAL',
                heading: 'Cultural Constraints',
                line1: 'Shared social conventions & learned cues',
                line2: 'Ex: Red stop signs, swipe/scroll norms',
                bg: 'var(--p5-tint-soft)',
                border: 'var(--p5-border)',
                ink: 'var(--p5-ink)',
              },
              {
                id: 'semantic',
                x: 24,
                y: 194,
                tag: '03 · SEMANTIC',
                heading: 'Semantic Constraints',
                line1: 'Real-world meaning of the situation guides fit',
                line2: 'Ex: Windshield & rider face forward',
                bg: 'var(--slab-gold-bg)',
                border: 'var(--p4-border)',
                ink: 'var(--p4-ink)',
              },
              {
                id: 'logical',
                x: 394,
                y: 194,
                tag: '04 · LOGICAL',
                heading: 'Logical Constraints',
                line1: 'Natural spatial mapping & deduction',
                line2: 'Ex: Left switch = left lamp; leftover screw',
                bg: 'var(--slab-lime-bg)',
                border: 'var(--p1-border)',
                ink: 'var(--p1-ink)',
              },
            ].map((card) => {
              const isSelected = selectedId === card.id;
              return (
                <g
                  key={card.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(card.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(card.id))}
                >
                  <rect
                    x={card.x}
                    y={card.y}
                    width="342"
                    height="150"
                    rx="11"
                    fill={isSelected ? 'var(--note-yellow)' : card.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : card.border}
                    strokeWidth={isSelected ? '2.5' : '1.8'}
                  />
                  <text
                    x={card.x + 20}
                    y={card.y + 30}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : card.ink}
                    fontFamily="var(--font-mono)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {card.tag}
                  </text>
                  <text
                    x={card.x + 20}
                    y={card.y + 62}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="21"
                  >
                    {card.heading}
                  </text>
                  <text
                    x={card.x + 20}
                    y={card.y + 92}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="12.5"
                    fontWeight="600"
                  >
                    {card.line1}
                  </text>
                  <rect
                    x={card.x + 20}
                    y={card.y + 108}
                    width="302"
                    height="26"
                    rx="6"
                    fill="var(--color-surface)"
                    stroke="var(--color-border-quiet)"
                    strokeWidth="1.2"
                  />
                  <text
                    x={card.x + 30}
                    y={card.y + 125}
                    fill="var(--color-ink-muted)"
                    fontFamily="var(--font-mono)"
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    {card.line2}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          <g>
            {/* Left column header */}
            <text x="24" y="28" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
              FORCING FUNCTIONS (CH. 4, PP. 141–145)
            </text>

            {[
              {
                id: 'interlock',
                y: 40,
                title: '1. Interlock (Strict Sequence)',
                sub: 'Microwave door cuts power · Press brake before shifting',
                bg: 'var(--p3-tint-soft)',
                border: 'var(--p3-border)',
              },
              {
                id: 'lock-in',
                y: 126,
                title: '2. Lock-In (Prevent Early Stop)',
                sub: 'Unsaved-work prompt · Guarded server power switch',
                bg: 'var(--slab-sky-bg)',
                border: 'var(--p2-border)',
              },
              {
                id: 'lockout',
                y: 212,
                title: '3. Lockout (Block Dangerous Zone)',
                sub: 'Stairwell bar blocking basement · Child-resistant cap',
                bg: 'var(--slab-gold-bg)',
                border: 'var(--p4-border)',
              },
            ].map((fn) => {
              const isSelected = selectedId === fn.id;
              return (
                <g
                  key={fn.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(fn.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(fn.id))}
                >
                  <rect
                    x="24"
                    y={fn.y}
                    width="414"
                    height="74"
                    rx="10"
                    fill={isSelected ? 'var(--note-yellow)' : fn.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : fn.border}
                    strokeWidth={isSelected ? '2.4' : '1.7'}
                  />
                  <text
                    x="42"
                    y={fn.y + 30}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="17"
                  >
                    {fn.title}
                  </text>
                  <text
                    x="42"
                    y={fn.y + 53}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {fn.sub}
                  </text>
                </g>
              );
            })}

            {/* Failure Caveat Strip */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'caveat'}
              onClick={() => selectNode('caveat')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('caveat'))}
            >
              <rect
                x="24"
                y="300"
                width="414"
                height="48"
                rx="8"
                fill={selectedId === 'caveat' ? 'var(--note-yellow)' : 'var(--slab-blush-bg)'}
                stroke={selectedId === 'caveat' ? 'var(--color-ink-border)' : 'var(--color-error)'}
                strokeWidth={selectedId === 'caveat' ? '2.4' : '1.7'}
                strokeDasharray={selectedId === 'caveat' ? undefined : '5 3'}
              />
              <text
                x="42"
                y="321"
                fill={selectedId === 'caveat' ? 'var(--color-ink-on-sticker)' : 'var(--color-error-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fontWeight="700"
              >
                FAILURE CAVEAT (CLICK TO INSPECT)
              </text>
              <text
                x="42"
                y="338"
                fill={selectedId === 'caveat' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-sans)"
                fontSize="11.5"
                fontWeight="600"
              >
                Annoying forcing functions get bypassed or propped open.
              </text>
            </g>

            {/* Right column: Knowledge in World vs Head */}
            <text x="462" y="28" fill="var(--p6-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
              KNOWLEDGE SPLIT (CH. 3, PP. 109–111)
            </text>

            {[
              {
                id: 'know-world',
                y: 40,
                badge: 'IN THE WORLD',
                heading: 'Visible External Cues',
                b1: '• Zero memorization on first use',
                b2: '• Self-explaining labels & constraints',
                b3: '• Trade-off: slower visual scanning',
                bg: 'var(--p6-tint-soft)',
                border: 'var(--p6-border)',
                ink: 'var(--p6-ink)',
              },
              {
                id: 'know-head',
                y: 202,
                badge: 'IN THE HEAD',
                heading: 'Memory & Mental Models',
                b1: '• Fast expert execution & shortcuts',
                b2: '• Works when cues are out of sight',
                b3: '• Trade-off: fails under stress',
                bg: 'var(--p5-tint-soft)',
                border: 'var(--p5-border)',
                ink: 'var(--p5-ink)',
              },
            ].map((kn) => {
              const isSelected = selectedId === kn.id;
              return (
                <g
                  key={kn.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(kn.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(kn.id))}
                >
                  <rect
                    x="462"
                    y={kn.y}
                    width="274"
                    height="146"
                    rx="10"
                    fill={isSelected ? 'var(--note-yellow)' : kn.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : kn.border}
                    strokeWidth={isSelected ? '2.4' : '1.8'}
                  />
                  <text
                    x="480"
                    y={kn.y + 26}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : kn.ink}
                    fontFamily="var(--font-mono)"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {kn.badge}
                  </text>
                  <text
                    x="480"
                    y={kn.y + 52}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="18"
                  >
                    {kn.heading}
                  </text>
                  <text
                    x="480"
                    y={kn.y + 80}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {kn.b1}
                  </text>
                  <text
                    x="480"
                    y={kn.y + 102}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {kn.b2}
                  </text>
                  <text
                    x="480"
                    y={kn.y + 124}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {kn.b3}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.1-C: Dan Olsen's 4-Layer UX Design Iceberg & Copy Pillar
   ============================================================================ */

const ICEBERG_NODES: Record<string, DiagramNode> = {
  visual: {
    id: 'visual',
    title: 'Layer 4 · Visual Design (Above the Waterline)',
    metric: 'Style Guide · Surface',
    tone: 'p2',
    detail:
      'Color palettes, typography, grid rhythm, icons, and brand polish (documented in a style guide and high-fidelity mockups). Visual Design is the visible tip users notice first, yet polishing colors cannot rescue broken navigation or a confusing conceptual model underneath.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 116–118, 134–140' }],
  },
  interaction: {
    id: 'interaction',
    title: 'Layer 3 · Interaction Design (Workflows & States)',
    metric: 'Flowcharts & Wireframes',
    tone: 'p6',
    detail:
      'Governs how users move step-by-step through tasks using flowcharts, low-fidelity wireframes, and interactive states. TurboTax EasyStep replaced intimidating paper forms with a guided interview flow that revealed one clear question at a time.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 117, 124–133' }],
  },
  ia: {
    id: 'ia',
    title: 'Layer 2 · Information Architecture (Structure & Grouping)',
    metric: 'Sitemaps & Navigation',
    tone: 'p5',
    detail:
      'Organizes screens, content hierarchy, and navigation paths via sitemaps and taxonomy trees so customers predict where features live. When Information Architecture mirrors internal org charts instead of user tasks, users get lost regardless of surface styling.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 117, 121–124' }],
  },
  conceptual: {
    id: 'conceptual',
    title: 'Layer 1 · Conceptual Design (Core Metaphor & Foundation)',
    metric: 'Iceberg Base',
    tone: 'p1',
    detail:
      'The deepest submerged layer defining the product’s underlying mental model. Quicken defeated 46 earlier accounting competitors by grounding its Conceptual Design in an everyday paper checkbook register rather than double-entry accounting ledgers.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 116–121' }],
  },
  copy: {
    id: 'copy',
    title: 'Cross-Cutting Pillar · Copy & Microcopy',
    metric: 'Spans All 4 Layers',
    tone: 'p4',
    detail:
      'Button labels, navigation titles, empty states, error messages, and onboarding prompts cut vertically across every layer of the iceberg. Clear microcopy anchors the Conceptual Design, labels the Information Architecture, guides Interaction states, and harmonizes Visual Design.',
    citations: [{ bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 118, 138–140' }],
  },
  featuritis: {
    id: 'featuritis',
    title: 'Chrome-First Failure · Featuritis & Hill-Climbing',
    metric: 'Local Maximum Trap',
    tone: 'p3',
    detail:
      'Teams that polish Visual Design first or keep bolting requested widgets onto an outdated Conceptual Design suffer from Norman’s Featuritis and incremental hill-climbing: each small tweak climbs a local peak while making the overall product bloated and unintelligible.',
    citations: [
      { bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 261–264, 279–282' },
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 8, pp. 116–120' },
    ],
  },
};

export function UxDesignIcebergVisual() {
  const [selectedId, setSelectedId] = useState<string>('conceptual');
  const [buildMode, setBuildMode] = useState<'healthy' | 'chrome'>('healthy');
  const selected = ICEBERG_NODES[selectedId] ?? ICEBERG_NODES.conceptual;

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  return (
    <DiagramFigure
      label="Figure 3.3 · Dan Olsen's 4-Layer UX Design Iceberg"
      caption="Only Visual Design sits above the waterline. Toggle build direction and click any layer or the Copy pillar to inspect artifacts, examples, and citations."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={buildMode === 'healthy' ? 'true' : undefined}
            aria-pressed={buildMode === 'healthy'}
            onClick={() => {
              playPageFlip();
              setBuildMode('healthy');
              if (selectedId === 'featuritis') setSelectedId('conceptual');
            }}
          >
            Healthy Bottom-Up Build
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={buildMode === 'chrome' ? 'true' : undefined}
            aria-pressed={buildMode === 'chrome'}
            onClick={() => {
              playPageFlip();
              setBuildMode('chrome');
              setSelectedId('featuritis');
            }}
          >
            Chrome-First Failure & Featuritis
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 378"
        role="img"
        aria-label="Four-layer UX Design Iceberg with Visual Design above the waterline and Interaction Design, Information Architecture, and Conceptual Design below, spanned by Copy and Microcopy"
        className="svg-diagram"
      >
        {/* Subtle water tint band below waterline */}
        <rect x="12" y="110" width="736" height="256" rx="10" fill="var(--p2-tint-soft)" opacity="0.55" />

        {/* Waterline */}
        <line x1="12" y1="110" x2="748" y2="110" stroke="var(--p2-main)" strokeWidth="2.4" strokeDasharray="8 5" />
        <text x="258" y="100" textAnchor="end" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          VISIBLE TIP
        </text>
        <text x="258" y="128" textAnchor="end" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          SUBMERGED 80%
        </text>

        {/* Left Build Direction / Featuritis Panel */}
        {buildMode === 'healthy' ? (
          <g>
            <line x1="86" y1="336" x2="86" y2="48" stroke="var(--color-success)" strokeWidth="3.2" strokeLinecap="round" />
            <polyline points="77,60 86,44 95,60" fill="none" stroke="var(--color-success)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="24" y="166" width="124" height="74" rx="8" fill="var(--slab-lime-bg)" stroke="var(--color-success)" strokeWidth="1.6" />
            <text x="86" y="188" textAnchor="middle" fill="var(--color-success-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              BOTTOM-UP
            </text>
            <text x="86" y="207" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700">
              Validate concept
            </text>
            <text x="86" y="224" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
              before visual polish
            </text>
          </g>
        ) : (
          <g
            className="diagram-node"
            role="button"
            tabIndex={0}
            aria-pressed={selectedId === 'featuritis'}
            onClick={() => selectNode('featuritis')}
            onKeyDown={(e) => handleActivateKey(e, () => selectNode('featuritis'))}
          >
            <line x1="86" y1="48" x2="86" y2="336" stroke="var(--color-error)" strokeWidth="3" strokeDasharray="5 4" strokeLinecap="round" />
            <polyline points="77,324 86,340 95,324" fill="none" stroke="var(--color-error)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect
              x="20"
              y="156"
              width="134"
              height="118"
              rx="9"
              fill={selectedId === 'featuritis' ? 'var(--note-yellow)' : 'var(--slab-blush-bg)'}
              stroke={selectedId === 'featuritis' ? 'var(--color-ink-border)' : 'var(--color-error)'}
              strokeWidth={selectedId === 'featuritis' ? '2.4' : '1.8'}
            />
            <text
              x="87"
              y="178"
              textAnchor="middle"
              fill={selectedId === 'featuritis' ? 'var(--color-ink-on-sticker)' : 'var(--color-error-ink)'}
              fontFamily="var(--font-mono)"
              fontSize="9.5"
              fontWeight="700"
            >
              CHROME-FIRST TRAP
            </text>
            <text
              x="87"
              y="200"
              textAnchor="middle"
              fill={selectedId === 'featuritis' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
              fontFamily="var(--font-display)"
              fontSize="15"
            >
              Featuritis &
            </text>
            <text
              x="87"
              y="218"
              textAnchor="middle"
              fill={selectedId === 'featuritis' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
              fontFamily="var(--font-display)"
              fontSize="15"
            >
              Hill-Climbing
            </text>
            <text
              x="87"
              y="239"
              textAnchor="middle"
              fill={selectedId === 'featuritis' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
              fontFamily="var(--font-sans)"
              fontSize="10"
              fontWeight="600"
            >
              Norman Ch. 7
            </text>
            <text
              x="87"
              y="255"
              textAnchor="middle"
              fill={selectedId === 'featuritis' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
              fontFamily="var(--font-sans)"
              fontSize="10"
              fontWeight="600"
            >
              (Click for detail)
            </text>
          </g>
        )}

        {/* 4 Iceberg Layers (centered at x=384) */}
        {[
          {
            id: 'visual',
            points: '314,24 454,24 490,96 278,96',
            labelY: 56,
            subY: 77,
            title: '4. Visual Design',
            sub: 'Color · Type · Style Guide',
            fill: 'var(--color-surface)',
            stroke: 'var(--p2-border)',
          },
          {
            id: 'interaction',
            points: '270,124 498,124 532,190 236,190',
            labelY: 152,
            subY: 173,
            title: '3. Interaction Design',
            sub: 'Flowcharts · Wireframes · EasyStep',
            fill: 'var(--p6-tint)',
            stroke: 'var(--p6-border)',
          },
          {
            id: 'ia',
            points: '230,204 538,204 568,270 200,270',
            labelY: 232,
            subY: 253,
            title: '2. Information Architecture',
            sub: 'Sitemaps · Navigation Hierarchy',
            fill: 'var(--p5-tint)',
            stroke: 'var(--p5-border)',
          },
          {
            id: 'conceptual',
            points: '194,284 574,284 598,354 170,354',
            labelY: 314,
            subY: 336,
            title: '1. Conceptual Design',
            sub: 'Core Metaphor · Quicken Checkbook',
            fill: 'var(--p1-tint)',
            stroke: 'var(--p1-border)',
          },
        ].map((layer) => {
          const isSelected = selectedId === layer.id;
          return (
            <g
              key={layer.id}
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onClick={() => selectNode(layer.id)}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode(layer.id))}
            >
              <polygon
                points={layer.points}
                fill={isSelected ? 'var(--note-yellow)' : layer.fill}
                stroke={isSelected ? 'var(--color-ink-border)' : layer.stroke}
                strokeWidth={isSelected ? '2.6' : '1.8'}
                strokeLinejoin="round"
              />
              <text
                x="384"
                y={layer.labelY}
                textAnchor="middle"
                fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="17"
              >
                {layer.title}
              </text>
              <text
                x="384"
                y={layer.subY}
                textAnchor="middle"
                fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                fontFamily="var(--font-sans)"
                fontSize="11.5"
                fontWeight="600"
              >
                {layer.sub}
              </text>
            </g>
          );
        })}

        {/* Dashed connectors from Iceberg layers to Copy pillar */}
        <line x1="472" y1="60" x2="622" y2="60" stroke="var(--p4-border)" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="516" y1="158" x2="622" y2="158" stroke="var(--p4-border)" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="554" y1="238" x2="622" y2="238" stroke="var(--p4-border)" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="586" y1="320" x2="622" y2="320" stroke="var(--p4-border)" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* Right Vertical Pillar: Copy & Microcopy */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'copy'}
          onClick={() => selectNode('copy')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('copy'))}
        >
          <rect
            x="622"
            y="24"
            width="118"
            height="330"
            rx="10"
            fill={selectedId === 'copy' ? 'var(--note-yellow)' : 'var(--slab-gold-bg)'}
            stroke={selectedId === 'copy' ? 'var(--color-ink-border)' : 'var(--p4-border)'}
            strokeWidth={selectedId === 'copy' ? '2.5' : '1.8'}
          />
          <text
            x="681"
            y="62"
            textAnchor="middle"
            fill={selectedId === 'copy' ? 'var(--color-ink-on-sticker)' : 'var(--p4-ink)'}
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="700"
          >
            ALL LAYERS
          </text>
          <text
            x="681"
            y="148"
            textAnchor="middle"
            fill={selectedId === 'copy' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
            fontFamily="var(--font-display)"
            fontSize="17"
          >
            Copy &
          </text>
          <text
            x="681"
            y="170"
            textAnchor="middle"
            fill={selectedId === 'copy' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
            fontFamily="var(--font-display)"
            fontSize="17"
          >
            Microcopy
          </text>
          <text
            x="681"
            y="206"
            textAnchor="middle"
            fill={selectedId === 'copy' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
            fontFamily="var(--font-sans)"
            fontSize="11"
            fontWeight="600"
          >
            Labels · CTAs
          </text>
          <text
            x="681"
            y="226"
            textAnchor="middle"
            fill={selectedId === 'copy' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
            fontFamily="var(--font-sans)"
            fontSize="11"
            fontWeight="600"
          >
            Error States
          </text>
          <text
            x="681"
            y="246"
            textAnchor="middle"
            fill={selectedId === 'copy' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
            fontFamily="var(--font-sans)"
            fontSize="11"
            fontWeight="600"
          >
            Empty States
          </text>
          <text
            x="681"
            y="266"
            textAnchor="middle"
            fill={selectedId === 'copy' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
            fontFamily="var(--font-sans)"
            fontSize="11"
            fontWeight="600"
          >
            Onboarding
          </text>
        </g>
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.2-A: Steve Krug's 6-Landmark Trunk Test & Reservoir of Goodwill
   ============================================================================ */

const TRUNK_TEST_NODES: Record<string, DiagramNode> = {
  'site-id': {
    id: 'site-id',
    title: 'Trunk Test 1 · Site ID ("What site is this?")',
    metric: 'Top-Left Anchor',
    tone: 'p2',
    detail:
      'Krug’s Trunk Test asks: if you are dropped blindfolded onto any deep page, can you circle the Site ID at a glance? Convention places the logo at the top-left, clickable back to Home, framing the entire page hierarchy.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6, pp. 62–63, 82–83' },
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 3, pp. 31–34' },
    ],
  },
  'page-name': {
    id: 'page-name',
    title: 'Trunk Test 2 · Page Name ("What page am I on?")',
    metric: 'Billboard Headline',
    tone: 'p3',
    detail:
      'Every page needs a prominent, unmistakable name framed around the specific content below it, matching the exact wording of the link the user just clicked. Replacing the page title with promotional happy talk forces users to stop and think.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6, pp. 72–73, 82–83' },
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 5, pp. 45–50' },
    ],
  },
  sections: {
    id: 'sections',
    title: 'Trunk Test 3 · Major Sections ("What are the major sections?")',
    metric: 'Persistent Primary Nav',
    tone: 'p1',
    detail:
      'Persistent primary navigation tabs expose the site’s top-level architecture in plain language. Because web users scan pages like highway billboards at 60 mph and satisfice on the first plausible link, clever or vague jargon slows every task.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 2, pp. 21–29; Ch. 6, pp. 64–66, 82–83' },
    ],
  },
  local: {
    id: 'local',
    title: 'Trunk Test 4 · Local Options ("What are my options at this level?")',
    metric: 'Section Sub-Navigation',
    tone: 'p6',
    detail:
      'Local navigation reveals sibling destinations inside the active section without forcing users to memorize a hidden sitemap. Clear visual hierarchy separates local choices from site-wide utilities and main content.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 3, pp. 34–37; Ch. 6, pp. 66–70, 82–83' },
    ],
  },
  'you-are-here': {
    id: 'you-are-here',
    title: 'Trunk Test 5 · "You Are Here" Indicator',
    metric: 'Active Highlight + Trail',
    tone: 'p4',
    detail:
      'Highlighted active tabs plus a breadcrumb trail tell visitors immediately where they stand in the hierarchy. Make the indicator bold and unmistakable; subtle two-shade color shifts disappear during fast scanning.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6, pp. 74–78, 82–83' },
    ],
  },
  search: {
    id: 'search',
    title: 'Trunk Test 6 · Search Box ("How can I search?")',
    metric: 'Top-Right Convention',
    tone: 'p5',
    detail:
      'Search-dominant users look immediately to the top-right for a recognizable text input paired with a simple "Search" button (not "Quick Find Utility"). Respecting established web conventions saves precious cognitive effort.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 6, pp. 67–69, 82–83; Ch. 1, pp. 11–19' },
    ],
  },
  goodwill: {
    id: 'goodwill',
    title: 'Krug’s Reservoir of Goodwill (Ch. 11)',
    metric: 'Trust & Tolerance Budget',
    tone: 'p3',
    detail:
      'Every user arrives with a limited Reservoir of Goodwill. Hiding pricing, forcing unnecessary signups, cluttering screens with happy talk, or failing the Trunk Test drains goodwill rapidly; clear answers, concise copy, and easy error recovery refill it.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 11, pp. 166–173; Ch. 7, pp. 86–98' },
    ],
  },
};

export function ScannabilityTrunkTestVisual() {
  const [layoutMode, setLayoutMode] = useState<'clear' | 'cluttered'>('clear');
  const [selectedId, setSelectedId] = useState<string>('page-name');
  const selected = TRUNK_TEST_NODES[selectedId] ?? TRUNK_TEST_NODES['page-name'];

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  const isClear = layoutMode === 'clear';

  const badge = (num: string, cx: number, cy: number, active: boolean) => (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r="10"
        fill={active ? 'var(--color-ink-border)' : 'var(--p3-main)'}
        stroke="var(--color-surface)"
        strokeWidth="1.5"
      />
      <text
        x={cx}
        y={cy + 3.5}
        textAnchor="middle"
        fill={active ? 'var(--note-yellow)' : 'var(--pillar-btn-text)'}
        fontFamily="var(--font-mono)"
        fontSize="10"
        fontWeight="700"
      >
        {num}
      </text>
    </g>
  );

  return (
    <DiagramFigure
      label="Figure 3.4 · Krug's 6-Landmark Trunk Test Wireframe"
      caption="Click any numbered Trunk Test landmark (1–6) or the Goodwill meter, and toggle between Clear Billboard Layout and Cluttered Mystery Page."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={isClear ? 'true' : undefined}
            aria-pressed={isClear}
            onClick={() => {
              playPageFlip();
              setLayoutMode('clear');
            }}
          >
            Clear Billboard Layout (High Goodwill)
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={!isClear ? 'true' : undefined}
            aria-pressed={!isClear}
            onClick={() => {
              playPageFlip();
              setLayoutMode('cluttered');
            }}
          >
            Cluttered Mystery Page (Depleted Goodwill)
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 382"
        role="img"
        aria-label="Interactive miniature browser wireframe demonstrating Steve Krug's six Trunk Test landmarks and Reservoir of Goodwill"
        className="svg-diagram"
      >
        {/* Browser Outer Shell */}
        <rect x="18" y="12" width="724" height="358" rx="11" fill="var(--color-surface)" stroke="var(--color-ink-border)" strokeWidth="2" />
        {/* Browser Chrome Bar */}
        <rect x="18" y="12" width="724" height="34" rx="11" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.6" />
        <circle cx="38" cy="29" r="4.5" fill="var(--p3-main)" />
        <circle cx="53" cy="29" r="4.5" fill="var(--p4-main)" />
        <circle cx="68" cy="29" r="4.5" fill="var(--p1-main)" />

        {/* URL Bar */}
        <rect x="86" y="20" width="414" height="18" rx="5" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.2" />
        <text x="98" y="33" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10">
          {isClear ? 'https://acme-cloud.example/billing/invoices' : 'https://acme-cloud.example/portal?p=88392&x=1'}
        </text>

        {/* Reservoir of Goodwill Meter (Clickable) */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'goodwill'}
          onClick={() => selectNode('goodwill')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('goodwill'))}
        >
          <rect
            x="514"
            y="18"
            width="216"
            height="22"
            rx="11"
            fill={selectedId === 'goodwill' ? 'var(--note-yellow)' : isClear ? 'var(--slab-lime-bg)' : 'var(--slab-blush-bg)'}
            stroke={selectedId === 'goodwill' ? 'var(--color-ink-border)' : isClear ? 'var(--color-success)' : 'var(--color-error)'}
            strokeWidth="1.5"
          />
          <text
            x="622"
            y="32.5"
            textAnchor="middle"
            fill={selectedId === 'goodwill' ? 'var(--color-ink-on-sticker)' : isClear ? 'var(--color-success-ink)' : 'var(--color-error-ink)'}
            fontFamily="var(--font-mono)"
            fontSize="9.5"
            fontWeight="700"
          >
            {isClear ? 'GOODWILL: HIGH (88%)' : 'GOODWILL: DEPLETED (18%)'}
          </text>
        </g>

        {/* 1. Site ID */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'site-id'}
          onClick={() => selectNode('site-id')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('site-id'))}
        >
          <rect
            x="32"
            y="58"
            width="136"
            height="38"
            rx="7"
            fill={selectedId === 'site-id' ? 'var(--note-yellow)' : isClear ? 'var(--p2-tint)' : 'var(--color-surface-sunk)'}
            stroke={selectedId === 'site-id' ? 'var(--color-ink-border)' : 'var(--p2-border)'}
            strokeWidth={selectedId === 'site-id' ? '2.4' : '1.5'}
          />
          <text
            x="104"
            y="82"
            textAnchor="middle"
            fill={selectedId === 'site-id' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
            fontFamily="var(--font-display)"
            fontSize={isClear ? '15' : '12'}
          >
            {isClear ? 'ACME CLOUD' : 'ac? (tiny)'}
          </text>
          {badge('1', 36, 62, selectedId === 'site-id')}
        </g>

        {/* 3. Major Sections */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'sections'}
          onClick={() => selectNode('sections')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('sections'))}
        >
          <rect
            x="180"
            y="58"
            width="342"
            height="38"
            rx="7"
            fill={selectedId === 'sections' ? 'var(--note-yellow)' : 'var(--color-surface-sunk)'}
            stroke={selectedId === 'sections' ? 'var(--color-ink-border)' : 'var(--p1-border)'}
            strokeWidth={selectedId === 'sections' ? '2.4' : '1.5'}
          />
          {(isClear ? ['Overview', 'Projects', 'Billing', 'Team'] : ['Synergy', 'Portal', 'Hub', 'Misc...']).map((tab, idx) => {
            const tx = 194 + idx * 80;
            const isBillingActive = isClear && idx === 2;
            return (
              <g key={tab}>
                <rect
                  x={tx}
                  y="65"
                  width="72"
                  height="24"
                  rx="5"
                  fill={isBillingActive ? 'var(--p1-main)' : 'var(--color-surface)'}
                  stroke={isBillingActive ? 'var(--color-ink-border)' : 'var(--color-border-quiet)'}
                  strokeWidth="1.2"
                />
                <text
                  x={tx + 36}
                  y="81"
                  textAnchor="middle"
                  fill={isBillingActive ? 'var(--pillar-btn-text)' : 'var(--color-ink)'}
                  fontFamily="var(--font-sans)"
                  fontSize="11"
                  fontWeight="700"
                >
                  {tab}
                </text>
              </g>
            );
          })}
          {badge('3', 184, 62, selectedId === 'sections')}
        </g>

        {/* 6. Search Box */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'search'}
          onClick={() => selectNode('search')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('search'))}
        >
          <rect
            x="534"
            y="58"
            width="194"
            height="38"
            rx="7"
            fill={selectedId === 'search' ? 'var(--note-yellow)' : 'var(--p5-tint-soft)'}
            stroke={selectedId === 'search' ? 'var(--color-ink-border)' : 'var(--p5-border)'}
            strokeWidth={selectedId === 'search' ? '2.4' : '1.5'}
          />
          <rect x="546" y="66" width="122" height="22" rx="4" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.2" />
          <text x="554" y="81" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="10.5">
            {isClear ? 'Search invoices...' : 'Quick Find Utility'}
          </text>
          <rect x="673" y="66" width="47" height="22" rx="4" fill="var(--p5-main)" />
          <text x="696.5" y="81" textAnchor="middle" fill="var(--pillar-btn-text)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
            {isClear ? 'Search' : 'Exec'}
          </text>
          {badge('6', 538, 62, selectedId === 'search')}
        </g>

        {/* 5. "You Are Here" Breadcrumb Bar */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'you-are-here'}
          onClick={() => selectNode('you-are-here')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('you-are-here'))}
        >
          <rect
            x="32"
            y="108"
            width="696"
            height="28"
            rx="6"
            fill={selectedId === 'you-are-here' ? 'var(--note-yellow)' : isClear ? 'var(--slab-gold-bg)' : 'var(--slab-blush-bg)'}
            stroke={selectedId === 'you-are-here' ? 'var(--color-ink-border)' : isClear ? 'var(--p4-border)' : 'var(--color-error)'}
            strokeWidth={selectedId === 'you-are-here' ? '2.3' : '1.4'}
          />
          <text
            x="54"
            y="126"
            fill={selectedId === 'you-are-here' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
            fontFamily="var(--font-mono)"
            fontSize="11"
            fontWeight="700"
          >
            {isClear
              ? 'You are here:  Home  >  Billing  >  Monthly Invoices'
              : 'No breadcrumb trail · Active section unmarked · Promo banner flashing'}
          </text>
          {badge('5', 36, 112, selectedId === 'you-are-here')}
        </g>

        {/* 4. Local Options Sidebar */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'local'}
          onClick={() => selectNode('local')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('local'))}
        >
          <rect
            x="32"
            y="148"
            width="178"
            height="208"
            rx="8"
            fill={selectedId === 'local' ? 'var(--note-yellow)' : 'var(--p6-tint-soft)'}
            stroke={selectedId === 'local' ? 'var(--color-ink-border)' : 'var(--p6-border)'}
            strokeWidth={selectedId === 'local' ? '2.4' : '1.6'}
          />
          <text
            x="52"
            y="172"
            fill={selectedId === 'local' ? 'var(--color-ink-on-sticker)' : 'var(--p6-ink)'}
            fontFamily="var(--font-mono)"
            fontSize="10"
            fontWeight="700"
          >
            {isClear ? 'BILLING OPTIONS' : 'MYSTERY LINKS'}
          </text>
          {(isClear
            ? ['> Monthly Invoices', 'Payment Methods', 'Usage & Alerts', 'Tax Receipts']
            : ['• Docs v2 (Old)', '• Sync Engine', '• Click Here', '• Quick Actions', '• More Tools']
          ).map((item, idx) => (
            <g key={item}>
              <rect
                x="44"
                y={184 + idx * 32}
                width="154"
                height="24"
                rx="5"
                fill={isClear && idx === 0 ? 'var(--p6-main)' : 'var(--color-surface)'}
                stroke="var(--color-border-quiet)"
                strokeWidth="1"
              />
              <text
                x="54"
                y={200 + idx * 32}
                fill={isClear && idx === 0 ? 'var(--pillar-btn-text)' : 'var(--color-ink)'}
                fontFamily="var(--font-sans)"
                fontSize="11"
                fontWeight={isClear && idx === 0 ? '700' : '600'}
              >
                {item}
              </text>
            </g>
          ))}
          {badge('4', 36, 152, selectedId === 'local')}
        </g>

        {/* 2. Page Name Banner */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'page-name'}
          onClick={() => selectNode('page-name')}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode('page-name'))}
        >
          <rect
            x="224"
            y="148"
            width="504"
            height="56"
            rx="8"
            fill={selectedId === 'page-name' ? 'var(--note-yellow)' : isClear ? 'var(--p3-tint-soft)' : 'var(--slab-blush-bg)'}
            stroke={selectedId === 'page-name' ? 'var(--color-ink-border)' : isClear ? 'var(--p3-border)' : 'var(--color-error)'}
            strokeWidth={selectedId === 'page-name' ? '2.4' : '1.6'}
          />
          <text
            x="248"
            y="174"
            fill={selectedId === 'page-name' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
            fontFamily="var(--font-display)"
            fontSize={isClear ? '20' : '15'}
          >
            {isClear ? 'Monthly Invoices' : 'Welcome to Our Innovative Customer Financial Experience!'}
          </text>
          <text
            x="248"
            y="194"
            fill={selectedId === 'page-name' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
            fontFamily="var(--font-sans)"
            fontSize="11"
            fontWeight="600"
          >
            {isClear
              ? 'Matches the clicked navigation link · Scannable in under 2 seconds'
              : 'Happy talk wastes space and hides what page the user landed on'}
          </text>
          {badge('2', 228, 152, selectedId === 'page-name')}
        </g>

        {/* Content Body Preview (Visual Contrast between Billboard vs Wall of Text) */}
        <rect x="224" y="216" width="504" height="140" rx="8" fill="var(--color-surface-sunk)" stroke="var(--color-border)" strokeWidth="1.4" />
        {isClear ? (
          <g>
            <text x="242" y="240" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
              April Statement · Paid ($240.00)
            </text>
            <text x="242" y="262" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11.5">
              • Short scannable bullet points instead of narrative paragraphs
            </text>
            <text x="242" y="282" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11.5">
              • Obvious visual hierarchy and zero needless filler words
            </text>
            <rect x="242" y="302" width="166" height="34" rx="7" fill="var(--p1-main)" />
            <text x="325" y="323" textAnchor="middle" fill="var(--pillar-btn-text)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
              Download April PDF
            </text>
            <text x="424" y="323" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10.5">
              1 click · Zero guessing
            </text>
          </g>
        ) : (
          <g>
            <text x="242" y="238" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              WALL OF HAPPY TALK + COMPETING NOISE
            </text>
            <text x="242" y="258" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11">
              We are proud to introduce our newly reimagined portal designed to empower
            </text>
            <text x="242" y="274" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11">
              your organization with holistic solutions. Before viewing statements, please
            </text>
            <text x="242" y="290" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11">
              complete our 9-field marketing survey and re-enter your account number...
            </text>
            <rect x="242" y="306" width="104" height="30" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
            <text x="294" y="325" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700">
              Submit
            </text>
            <rect x="358" y="306" width="104" height="30" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
            <text x="410" y="325" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700">
              Proceed
            </text>
            <rect x="474" y="306" width="124" height="30" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" />
            <text x="536" y="325" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="700">
              More Info
            </text>
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.2-B: Norman's Slips vs. Mistakes Taxonomy & Swiss Cheese Defenses
   ============================================================================ */

const ERROR_NODES: Record<string, DiagramNode> = {
  root: {
    id: 'root',
    title: 'Root Principle · Blame the Design, Not the User',
    metric: 'Norman Ch. 5',
    tone: 'p3',
    detail:
      'Most industrial and software accidents labeled "human error" stem from poor system design colliding with predictable human cognition. Diagnosing whether an error is a Slip (execution failure) or a Mistake (goal/model failure) determines the exact design fix.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 162–171' }],
  },
  'capture-slip': {
    id: 'capture-slip',
    title: 'Capture Slip (Correct Goal, Hijacked by Habit)',
    metric: 'Slip · Execution',
    tone: 'p2',
    detail:
      'A frequent, automatic sequence captures control when a rarer intended action shares the same starting steps (for example, driving toward the office on Saturday morning). Design defense: differentiate starting cues for destructive or unusual flows.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 171–173' }],
  },
  'desc-slip': {
    id: 'desc-slip',
    title: 'Description-Similarity Slip (Lookalike Controls)',
    metric: 'Slip · Execution',
    tone: 'p2',
    detail:
      'Acting on the wrong control because it looks, feels, or sits next to the intended one (for example, identical adjacent cockpit toggles or "Save" placed right beside "Delete"). Design defense: visually, spatially, and tactually separate dissimilar controls.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 173–174' }],
  },
  'memory-slip': {
    id: 'memory-slip',
    title: 'Memory-Lapse Slip (Interrupted Routine)',
    metric: 'Slip · Execution',
    tone: 'p2',
    detail:
      'Interruptions wipe working memory mid-task, causing skipped or repeated steps (such as leaving a bank card inside an ATM after grabbing cash). Design defense: build forcing functions that return the card before dispensing cash, and keep state visible.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 174–175' }],
  },
  'mode-slip': {
    id: 'mode-slip',
    title: 'Mode-Error Slip (Airbus A320 Case)',
    metric: 'Slip · Hidden Mode',
    tone: 'p3',
    detail:
      'Executing an action valid in one mode while the system silently sits in another. In the 1992 Strasbourg Airbus A320 crash, pilots entered "3.3" expecting a 3.3-degree flight-path angle, while the cockpit was in vertical-speed mode (3,300 feet per minute). Defense: eliminate hidden modes or make mode state unmistakably distinct.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 175–178' }],
  },
  'rule-mistake': {
    id: 'rule-mistake',
    title: 'Rule-Based Mistake (Anti-Lock Brakes & Nightclub Exit Rule)',
    metric: 'Mistake · Wrong Rule',
    tone: 'p4',
    detail:
      'Misdiagnosing a situation to invoke the wrong rule or applying a faulty rule. Norman cites drivers releasing vibrating anti-lock brakes because old non-ABS rules taught pumping the pedal, and nightclub guards blocking exits during a fire to stop unpaid tabs. Defense: match feedback to accurate rules and override dangerous defaults.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 180–182' }],
  },
  'knowledge-mistake': {
    id: 'knowledge-mistake',
    title: 'Knowledge-Based Mistake (Gimli Glider Fuel Conversion)',
    metric: 'Mistake · Broken Model',
    tone: 'p5',
    detail:
      'Facing an unfamiliar situation with no applicable rule and reasoning from a flawed model. Norman classifies the 1983 Gimli Glider incident as a knowledge-based mistake: fuel weight was calculated in pounds instead of kilograms on a metric aircraft. Defense: provide clear conceptual models, explicit units, and sensibility checks.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 172, 184–185' }],
  },
  'memory-mistake': {
    id: 'memory-mistake',
    title: 'Memory-Lapse Mistake (Lost Goal or Constraint)',
    metric: 'Mistake · Planning',
    tone: 'p4',
    detail:
      'Forgetting an overarching goal, constraint, or context while formulating a plan, leading to a coherent yet inappropriate strategy. Design defense: provide structured checklists, contextual reminders, and sensible defaults that keep constraints visible.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 183–184' }],
  },
  'confirm-slip': {
    id: 'confirm-slip',
    title: 'Confirmations vs. Slips (Partial Catch + Undo Superiority)',
    metric: 'Use Undo Over Modals',
    tone: 'p2',
    detail:
      'A confirmation dialog ("Are you sure?") occasionally interrupts an accidental slip, yet repeated dialogs train users to click "Yes" reflexively without reading. Reversible Undo lets people recover smoothly without training modal blindness.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 203–206' }],
  },
  'confirm-mistake': {
    id: 'confirm-mistake',
    title: 'Why Confirmations Fail on Mistakes',
    metric: 'Wrong Goal = Confident Yes',
    tone: 'p3',
    detail:
      'When a user holds a mistaken goal (for example, deleting the wrong environment believing it is staging), a generic confirmation asks "Are you sure you want to delete?" Because that matches their mistaken intent, they click "Yes" with 100% confidence. Show concrete consequences (exact name, impact) and allow rollback.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 203–205' }],
  },
  'swiss-cheese': {
    id: 'swiss-cheese',
    title: 'Reason’s Swiss Cheese Model of Layered Defenses',
    metric: 'Defense in Depth',
    tone: 'p1',
    detail:
      'Every single barrier (training, UI constraints, defaults, undo, or automated checks) has holes. Safe products stack multiple independent defense layers with non-aligned holes so a single human slip or mistake is caught long before it becomes a catastrophe.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 5, pp. 208–214' }],
  },
};

export function SlipsVsMistakesLabVisual() {
  const [mode, setMode] = useState<'taxonomy' | 'defenses'>('taxonomy');
  const [selectedId, setSelectedId] = useState<string>('mode-slip');
  const selected = ERROR_NODES[selectedId] ?? ERROR_NODES['mode-slip'];

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  return (
    <DiagramFigure
      label="Figure 3.5 · Norman's Slips vs. Mistakes Taxonomy & Swiss Cheese Defenses"
      caption="Click any error type to inspect real-world cases (Airbus A320, Anti-Lock Brakes, Gimli Glider) or toggle to inspect why confirmations fail on mistakes and how Swiss Cheese layers protect users."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'taxonomy' ? 'true' : undefined}
            aria-pressed={mode === 'taxonomy'}
            onClick={() => {
              playPageFlip();
              setMode('taxonomy');
              setSelectedId('mode-slip');
            }}
          >
            Slips vs. Mistakes Tree
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'defenses' ? 'true' : undefined}
            aria-pressed={mode === 'defenses'}
            onClick={() => {
              playPageFlip();
              setMode('defenses');
              setSelectedId('confirm-mistake');
            }}
          >
            Confirmations & Swiss Cheese
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 390"
        role="img"
        aria-label="Cognitive error taxonomy comparing Slips and Mistakes alongside confirmation limits and Swiss Cheese defense layers"
        className="svg-diagram"
      >
        {mode === 'taxonomy' ? (
          <g>
            {/* Connectors */}
            <path d="M 380 54 L 380 68 L 194 68 L 194 80" fill="none" stroke="var(--p2-main)" strokeWidth="2.2" />
            <path d="M 380 54 L 380 68 L 566 68 L 566 80" fill="none" stroke="var(--p4-main)" strokeWidth="2.2" />

            {/* Root */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'root'}
              onClick={() => selectNode('root')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('root'))}
            >
              <rect
                x="230"
                y="12"
                width="300"
                height="42"
                rx="9"
                fill={selectedId === 'root' ? 'var(--note-yellow)' : 'var(--p3-tint)'}
                stroke={selectedId === 'root' ? 'var(--color-ink-border)' : 'var(--p3-border)'}
                strokeWidth={selectedId === 'root' ? '2.4' : '1.8'}
              />
              <text
                x="380"
                y="38"
                textAnchor="middle"
                fill={selectedId === 'root' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="16.5"
              >
                Human Error (Blame the Design)
              </text>
            </g>

            {/* Left Branch Banner: SLIPS */}
            <rect x="24" y="80" width="340" height="46" rx="8" fill="var(--p2-tint)" stroke="var(--p2-border)" strokeWidth="1.8" />
            <text x="194" y="101" textAnchor="middle" fill="var(--p2-ink)" fontFamily="var(--font-display)" fontSize="16">
              SLIPS · Correct Goal, Flawed Execution
            </text>
            <text x="194" y="118" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              AUTOMATIC / SKILLED BEHAVIOR
            </text>

            {/* Right Branch Banner: MISTAKES */}
            <rect x="396" y="80" width="340" height="46" rx="8" fill="var(--p4-tint)" stroke="var(--p4-border)" strokeWidth="1.8" />
            <text x="566" y="101" textAnchor="middle" fill="var(--p4-ink)" fontFamily="var(--font-display)" fontSize="16">
              MISTAKES · Wrong Goal or Mental Model
            </text>
            <text x="566" y="118" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              CONSCIOUS PLANNING / DIAGNOSIS
            </text>

            {/* 4 Slip Cards (2x2) */}
            {[
              { id: 'capture-slip', x: 24, y: 142, title: 'Capture Slip', line1: 'Routine habit hijacks', line2: 'intended detour' },
              { id: 'desc-slip', x: 200, y: 142, title: 'Description-Sim.', line1: 'Act on adjacent', line2: 'lookalike control' },
              { id: 'memory-slip', x: 24, y: 264, title: 'Memory-Lapse', line1: 'Interruption drops', line2: 'step (ATM card)' },
              { id: 'mode-slip', x: 200, y: 264, title: 'Mode-Error Slip', line1: 'Wrong system mode', line2: 'Case: Airbus A320' },
            ].map((card) => {
              const isSelected = selectedId === card.id;
              return (
                <g
                  key={card.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(card.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(card.id))}
                >
                  <rect
                    x={card.x}
                    y={card.y}
                    width="164"
                    height="108"
                    rx="9"
                    fill={isSelected ? 'var(--note-yellow)' : 'var(--slab-sky-bg)'}
                    stroke={isSelected ? 'var(--color-ink-border)' : 'var(--p2-border)'}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  <text
                    x={card.x + 82}
                    y={card.y + 32}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="15.5"
                  >
                    {card.title}
                  </text>
                  <text
                    x={card.x + 82}
                    y={card.y + 60}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {card.line1}
                  </text>
                  <text
                    x={card.x + 82}
                    y={card.y + 79}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {card.line2}
                  </text>
                </g>
              );
            })}

            {/* 3 Mistake Cards (Stacked) */}
            {[
              {
                id: 'rule-mistake',
                y: 142,
                title: 'Rule-Based Mistake',
                sub: 'Wrong rule applied · Anti-lock brakes & exits',
                bg: 'var(--slab-gold-bg)',
                border: 'var(--p4-border)',
              },
              {
                id: 'knowledge-mistake',
                y: 224,
                title: 'Knowledge-Based Mistake',
                sub: 'Broken mental model · Gimli Glider fuel units',
                bg: 'var(--p5-tint-soft)',
                border: 'var(--p5-border)',
              },
              {
                id: 'memory-mistake',
                y: 306,
                title: 'Memory-Lapse Mistake',
                sub: 'Forgot goal or key constraint while forming the plan',
                bg: 'var(--slab-gold-bg)',
                border: 'var(--p4-border)',
              },
            ].map((card) => {
              const isSelected = selectedId === card.id;
              return (
                <g
                  key={card.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(card.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(card.id))}
                >
                  <rect
                    x="396"
                    y={card.y}
                    width="340"
                    height="66"
                    rx="9"
                    fill={isSelected ? 'var(--note-yellow)' : card.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : card.border}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  <text
                    x="414"
                    y={card.y + 27}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="16"
                  >
                    {card.title}
                  </text>
                  <text
                    x="414"
                    y={card.y + 48}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.2"
                    fontWeight="600"
                  >
                    {card.sub}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          <g>
            {/* Top section: Confirmation asymmetry */}
            <text x="24" y="26" fill="var(--p3-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
              WHY CONFIRMATIONS CATCH SLIPS YET FAIL ON MISTAKES (CH. 5, PP. 203–205)
            </text>

            {/* Left Confirmation Card: Slips */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'confirm-slip'}
              onClick={() => selectNode('confirm-slip')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('confirm-slip'))}
            >
              <rect
                x="24"
                y="38"
                width="344"
                height="128"
                rx="10"
                fill={selectedId === 'confirm-slip' ? 'var(--note-yellow)' : 'var(--slab-sky-bg)'}
                stroke={selectedId === 'confirm-slip' ? 'var(--color-ink-border)' : 'var(--p2-border)'}
                strokeWidth={selectedId === 'confirm-slip' ? '2.4' : '1.7'}
              />
              <text
                x="42"
                y="64"
                fill={selectedId === 'confirm-slip' ? 'var(--color-ink-on-sticker)' : 'var(--p2-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                SLIP + CONFIRMATION DIALOG
              </text>
              <text
                x="42"
                y="90"
                fill={selectedId === 'confirm-slip' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="17"
              >
                May Catch Accidental Click
              </text>
              <text
                x="42"
                y="115"
                fill={selectedId === 'confirm-slip' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                fontFamily="var(--font-sans)"
                fontSize="11.5"
                fontWeight="600"
              >
                Goal was Save, finger hit Delete → Dialog alerts user.
              </text>
              <text
                x="42"
                y="138"
                fill={selectedId === 'confirm-slip' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                fontFamily="var(--font-sans)"
                fontSize="11.2"
                fontWeight="600"
              >
                Better fix: Reversible Undo prevents modal blindness.
              </text>
            </g>

            {/* Right Confirmation Card: Mistakes */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'confirm-mistake'}
              onClick={() => selectNode('confirm-mistake')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('confirm-mistake'))}
            >
              <rect
                x="392"
                y="38"
                width="344"
                height="128"
                rx="10"
                fill={selectedId === 'confirm-mistake' ? 'var(--note-yellow)' : 'var(--slab-blush-bg)'}
                stroke={selectedId === 'confirm-mistake' ? 'var(--color-ink-border)' : 'var(--color-error)'}
                strokeWidth={selectedId === 'confirm-mistake' ? '2.4' : '1.7'}
              />
              <text
                x="410"
                y="64"
                fill={selectedId === 'confirm-mistake' ? 'var(--color-ink-on-sticker)' : 'var(--color-error-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                MISTAKE + CONFIRMATION DIALOG
              </text>
              <text
                x="410"
                y="90"
                fill={selectedId === 'confirm-mistake' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="17"
              >
                User Clicks "Yes" Confidently
              </text>
              <text
                x="410"
                y="115"
                fill={selectedId === 'confirm-mistake' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                fontFamily="var(--font-sans)"
                fontSize="11.5"
                fontWeight="600"
              >
                Wrong goal matches prompt ("Delete DB?") → Confirmed!
              </text>
              <text
                x="410"
                y="138"
                fill={selectedId === 'confirm-mistake' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                fontFamily="var(--font-sans)"
                fontSize="11.2"
                fontWeight="600"
              >
                Better fix: Expose real impact, show context & rollback.
              </text>
            </g>

            {/* Bottom section: Swiss Cheese Defense Layers */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'swiss-cheese'}
              onClick={() => selectNode('swiss-cheese')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('swiss-cheese'))}
            >
              <rect
                x="24"
                y="188"
                width="712"
                height="184"
                rx="11"
                fill={selectedId === 'swiss-cheese' ? 'var(--note-yellow)' : 'var(--slab-lime-bg)'}
                stroke={selectedId === 'swiss-cheese' ? 'var(--color-ink-border)' : 'var(--p1-border)'}
                strokeWidth={selectedId === 'swiss-cheese' ? '2.5' : '1.8'}
              />
              <text
                x="44"
                y="214"
                fill={selectedId === 'swiss-cheese' ? 'var(--color-ink-on-sticker)' : 'var(--p1-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fontWeight="700"
              >
                JAMES REASON'S SWISS CHEESE DEFENSE LAYERS (CH. 5, PP. 208–210)
              </text>

              {/* Hazard Input */}
              <text
                x="44"
                y="286"
                fill={selectedId === 'swiss-cheese' ? 'var(--color-ink-on-sticker)' : 'var(--color-error-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                HAZARD
              </text>
              {/* 4 Independent Defense Slices with Staggered Holes */}
              {[
                { x: 162, holeY: 282, label: '1. Constraints' },
                { x: 302, holeY: 252, label: '2. Defaults' },
                { x: 442, holeY: 314, label: '3. Undo / Diff' },
                { x: 582, holeY: 266, label: '4. Audit Check' },
              ].map((slice) => (
                <g key={slice.label}>
                  <rect
                    x={slice.x}
                    y="232"
                    width="44"
                    height="104"
                    rx="6"
                    fill="var(--color-surface)"
                    stroke="var(--color-ink-border)"
                    strokeWidth="1.6"
                  />
                  <circle cx={slice.x + 22} cy={slice.holeY} r="9" fill="var(--p4-tint)" stroke="var(--p4-border)" strokeWidth="1.4" />
                  <text
                    x={slice.x + 22}
                    y="355"
                    textAnchor="middle"
                    fill={selectedId === 'swiss-cheese' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {slice.label}
                  </text>
                </g>
              ))}

              {/* Hazard Trajectory: passes directly through Slice 1 hole, stopped at Slice 2 */}
              <line x1="94" y1="282" x2="296" y2="282" stroke="var(--color-error)" strokeWidth="2.8" />
              <polyline points="287,276 298,282 287,288" fill="none" stroke="var(--color-error)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

              {/* Blocked label */}
              <rect x="646" y="264" width="76" height="36" rx="7" fill="var(--p1-main)" />
              <text x="684" y="286" textAnchor="middle" fill="var(--pillar-btn-text)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
                STOPPED
              </text>
            </g>
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.2-C: Usability vs. Value Matrix & Testing Cadence Comparison
   ============================================================================ */

const USABILITY_VALUE_NODES: Record<string, DiagramNode> = {
  pmf: {
    id: 'pmf',
    title: 'Top-Right · Product-Market Fit (High Value + Clear UX)',
    metric: 'Scale & Protect',
    tone: 'p1',
    detail:
      'Target customers immediately grasp the value proposition and complete core workflows without hand-holding. Next action: move from prototype validation to engineering delivery, instrument retention cohorts, and guard core flows against feature bloat.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 163–165' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–53, pp. 243–262' },
    ],
  },
  'hidden-gem': {
    id: 'hidden-gem',
    title: 'Top-Left · Hidden Gem Masked by Bad UX (High Value + Confusing UX)',
    metric: 'Fix UX First',
    tone: 'p4',
    detail:
      'Users struggle with labels, navigation, or layout yet keep asking "When can I buy this?" because the underlying pain is acute. Next action: never pivot away from a strong market need because of poor usability; fix the UX blockers and re-test.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 161–165' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50, pp. 243–249' },
    ],
  },
  'ghost-town': {
    id: 'ghost-town',
    title: 'Bottom-Right · Polished Ghost Town (Low Value + Clear UX)',
    metric: 'Pivot Value Prop',
    tone: 'p2',
    detail:
      'Test participants sail through every screen with zero errors, say "That looks nice!", and never touch it again. Usability testing confirmed the UI works, while value testing exposed weak demand. Next action: stop polishing chrome and return to Problem Space discovery.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 163–165' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 51–53, pp. 251–262' },
    ],
  },
  'double-fail': {
    id: 'double-fail',
    title: 'Bottom-Left · Double Failure (Low Value + Confusing UX)',
    metric: 'Stop Coding · Rediscover',
    tone: 'p3',
    detail:
      'Customers neither understand how to operate the interface nor care about the problem once explained. Next action: pause engineering investment, verify whether you recruited the wrong target segment, and re-examine underserved customer needs from scratch.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 161–165' },
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–51, pp. 243–252' },
    ],
  },
  'cadence-krug': {
    id: 'cadence-krug',
    title: 'Steve Krug · DIY Guerrilla Usability Cadence',
    metric: '3 Users / Month',
    tone: 'p2',
    detail:
      'Test 3 users in a single morning every month using loose recruiting (almost anyone reasonably close works for spotting glaring usability bugs). Have the whole team watch live in a debrief room and fix the most serious problems before next month’s round.',
    citations: [
      { bookId: 'dont-make-me-think', bookShortTitle: "Don't Make Me Think", location: 'Ch. 9, pp. 114–138' },
    ],
  },
  'cadence-olsen': {
    id: 'cadence-olsen',
    title: 'Dan Olsen · Structured Target-Customer Waves',
    metric: '5–8 Users / Wave',
    tone: 'p6',
    detail:
      'Recruit waves of 5 to 8 strictly screened target customers (because value feedback from non-target users creates false negatives). Run moderated sessions on clickable prototypes, separate Usability findings from Product-Market Fit findings, iterate, and test the next wave.',
    citations: [
      { bookId: 'lean-product-playbook', bookShortTitle: 'Lean Product Playbook', location: 'Ch. 9, pp. 143–165' },
    ],
  },
  'cadence-cagan': {
    id: 'cadence-cagan',
    title: 'Marty Cagan · Continuous Prototype-First Discovery',
    metric: '2–3 Users / Week',
    tone: 'p1',
    detail:
      'Run 2 to 3 customer sessions every single week with the Product Manager and Product Designer observing together. Test both Value (will they choose or pay for it?) and Usability (can they figure out how to use it?) on cheap prototypes before writing production code.',
    citations: [
      { bookId: 'inspired', bookShortTitle: 'Inspired', location: 'Ch. 50–53, pp. 243–262' },
    ],
  },
};

export function UsabilityVsValueMatrixVisual() {
  const [mode, setMode] = useState<'matrix' | 'cadence'>('matrix');
  const [selectedId, setSelectedId] = useState<string>('hidden-gem');
  const selected = USABILITY_VALUE_NODES[selectedId] ?? USABILITY_VALUE_NODES['hidden-gem'];

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  return (
    <DiagramFigure
      label="Figure 3.6 · Usability vs. Customer Value Matrix & Testing Cadence"
      caption="Click any quadrant to diagnose Usability vs. Product-Market Fit signals, or switch modes to compare Krug, Olsen, and Cagan testing cadences."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'matrix' ? 'true' : undefined}
            aria-pressed={mode === 'matrix'}
            onClick={() => {
              playPageFlip();
              setMode('matrix');
              setSelectedId('hidden-gem');
            }}
          >
            Usability vs. Value (2×2)
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'cadence' ? 'true' : undefined}
            aria-pressed={mode === 'cadence'}
            onClick={() => {
              playPageFlip();
              setMode('cadence');
              setSelectedId('cadence-olsen');
            }}
          >
            Testing Cadence & Recruiting
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 384"
        role="img"
        aria-label="Diagnostic 2 by 2 matrix separating Usability from Customer Value, plus comparison of Krug, Olsen, and Cagan user testing cadences"
        className="svg-diagram"
      >
        {mode === 'matrix' ? (
          <g>
            {/* Axis Labels */}
            <text x="26" y="180" textAnchor="middle" transform="rotate(-90 26 180)" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
              VALUE / PRODUCT-MARKET FIT
            </text>
            <text x="80" y="106" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              HIGH
            </text>
            <text x="80" y="258" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              LOW
            </text>

            <text x="424" y="370" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
              USABILITY (EASE OF USE)
            </text>
            <text x="266" y="346" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              CONFUSING / HIGH FRICTION
            </text>
            <text x="582" y="346" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              CLEAR / INTUITIVE
            </text>

            {/* Matrix Quadrants */}
            {[
              {
                id: 'hidden-gem',
                x: 114,
                y: 26,
                tag: 'HIGH VALUE · POOR UX',
                title: 'Hidden Gem (Masked by UX)',
                line1: 'Users fumble yet still want it badly',
                line2: 'Next: Fix usability before judging demand',
                bg: 'var(--slab-gold-bg)',
                border: 'var(--p4-border)',
                ink: 'var(--p4-ink)',
              },
              {
                id: 'pmf',
                x: 432,
                y: 26,
                tag: 'HIGH VALUE · CLEAR UX',
                title: 'Product-Market Fit',
                line1: 'Users succeed fast and return organically',
                line2: 'Next: Build, measure retention & scale',
                bg: 'var(--slab-lime-bg)',
                border: 'var(--p1-border)',
                ink: 'var(--p1-ink)',
              },
              {
                id: 'double-fail',
                x: 114,
                y: 184,
                tag: 'LOW VALUE · POOR UX',
                title: 'Double Failure',
                line1: 'Wrong customer need + confusing flow',
                line2: 'Next: Stop coding; revisit Problem Space',
                bg: 'var(--slab-blush-bg)',
                border: 'var(--color-error)',
                ink: 'var(--color-error-ink)',
              },
              {
                id: 'ghost-town',
                x: 432,
                y: 184,
                tag: 'LOW VALUE · CLEAR UX',
                title: 'Polished Ghost Town',
                line1: 'Effortless UI that nobody comes back for',
                line2: 'Next: Pivot value prop, not visual polish',
                bg: 'var(--slab-sky-bg)',
                border: 'var(--p2-border)',
                ink: 'var(--p2-ink)',
              },
            ].map((q) => {
              const isSelected = selectedId === q.id;
              return (
                <g
                  key={q.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(q.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(q.id))}
                >
                  <rect
                    x={q.x}
                    y={q.y}
                    width="304"
                    height="144"
                    rx="10"
                    fill={isSelected ? 'var(--note-yellow)' : q.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : q.border}
                    strokeWidth={isSelected ? '2.5' : '1.8'}
                  />
                  <text
                    x={q.x + 18}
                    y={q.y + 28}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : q.ink}
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {q.tag}
                  </text>
                  <text
                    x={q.x + 18}
                    y={q.y + 58}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="18.5"
                  >
                    {q.title}
                  </text>
                  <text
                    x={q.x + 18}
                    y={q.y + 88}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.8"
                    fontWeight="600"
                  >
                    {q.line1}
                  </text>
                  <text
                    x={q.x + 18}
                    y={q.y + 116}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-mono)"
                    fontSize="10.2"
                    fontWeight="700"
                  >
                    {q.line2}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          <g>
            <text x="380" y="28" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
              MATCH RECRUITING STRICTNESS & CADENCE TO THE RISK BEING TESTED
            </text>

            {[
              {
                id: 'cadence-krug',
                x: 24,
                author: 'Steve Krug',
                method: 'DIY Guerrilla Testing',
                pill: '3 USERS / MONTH',
                recruiting: 'Loose recruiting (almost anyone)',
                cadence: '1 morning per month',
                focus: 'Usability blockers only',
                rule: 'Whole team watches live',
                bg: 'var(--slab-sky-bg)',
                border: 'var(--p2-border)',
                main: 'var(--p2-main)',
              },
              {
                id: 'cadence-olsen',
                x: 268,
                author: 'Dan Olsen',
                method: 'Structured Target Waves',
                pill: '5–8 TARGET USERS',
                recruiting: 'Strict target-persona screener',
                cadence: 'Wave -> Iterate -> Next wave',
                focus: 'Usability + Value on prototype',
                rule: 'Separate UX vs. PMF bugs',
                bg: 'var(--p6-tint-soft)',
                border: 'var(--p6-border)',
                main: 'var(--p6-main)',
              },
              {
                id: 'cadence-cagan',
                x: 512,
                author: 'Marty Cagan',
                method: 'Continuous Discovery',
                pill: '2–3 USERS / WEEK',
                recruiting: 'Target & reference customers',
                cadence: 'Every single week nonstop',
                focus: 'Value + Usability pre-code',
                rule: 'Prototype before engineering',
                bg: 'var(--slab-lime-bg)',
                border: 'var(--p1-border)',
                main: 'var(--p1-main)',
              },
            ].map((col) => {
              const isSelected = selectedId === col.id;
              return (
                <g
                  key={col.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(col.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(col.id))}
                >
                  <rect
                    x={col.x}
                    y="46"
                    width="224"
                    height="316"
                    rx="11"
                    fill={isSelected ? 'var(--note-yellow)' : col.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : col.border}
                    strokeWidth={isSelected ? '2.5' : '1.8'}
                  />
                  <rect x={col.x + 16} y="62" width="192" height="26" rx="13" fill={col.main} />
                  <text x={col.x + 112} y="79" textAnchor="middle" fill="var(--pillar-btn-text)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
                    {col.pill}
                  </text>
                  <text
                    x={col.x + 112}
                    y="118"
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="20"
                  >
                    {col.author}
                  </text>
                  <text
                    x={col.x + 112}
                    y="138"
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {col.method}
                  </text>

                  {[
                    { k: 'RECRUITING', v: col.recruiting, y: 164 },
                    { k: 'CADENCE', v: col.cadence, y: 214 },
                    { k: 'TEST SCOPE', v: col.focus, y: 264 },
                    { k: 'KEY HABIT', v: col.rule, y: 314 },
                  ].map((row) => (
                    <g key={row.k}>
                      <text
                        x={col.x + 16}
                        y={row.y}
                        fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                        fontFamily="var(--font-mono)"
                        fontSize="9"
                        fontWeight="700"
                      >
                        {row.k}
                      </text>
                      <text
                        x={col.x + 16}
                        y={row.y + 17}
                        fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                        fontFamily="var(--font-sans)"
                        fontSize="11.5"
                        fontWeight="700"
                      >
                        {row.v}
                      </text>
                    </g>
                  ))}
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.3-A: Nir Eyal's Habit Zone Curve & External-to-Internal Trigger Bridge
   ============================================================================ */

const HABIT_ZONE_NODES: Record<string, DiagramNode> = {
  'life-insurance': {
    id: 'life-insurance',
    title: 'Life Insurance · Outside the Habit Zone (Asymptote Proof)',
    metric: 'High Utility · Near-Zero Freq.',
    tone: 'p3',
    detail:
      'Even though Life Insurance delivers massive perceived utility, people buy it once every decade or two. Because the Habit Zone curve never touches the vertical Y-axis, ultra-infrequent products cannot form automatic habits and must rely on paid acquisition and sales rather than Hook loops.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
  },
  amazon: {
    id: 'amazon',
    title: 'Amazon · Inside the Habit Zone (High Utility + Regular Frequency)',
    metric: 'Habit-Forming',
    tone: 'p1',
    detail:
      'Amazon pairs high perceived utility (selection, fast delivery, trusted reviews) with frequent weekly or monthly purchase occasions. That combination pushes it comfortably above the threshold curve so shopping defaults to Amazon without price-comparison friction.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
  },
  google: {
    id: 'google',
    title: 'Google Search · Inside the Habit Zone (Very High Frequency)',
    metric: 'Daily Default Habit',
    tone: 'p2',
    detail:
      'Even when a single search query feels only slightly faster or better than a rival engine, occurring dozens of times per day makes Google Search deeply habitual. High frequency compensates for modest per-use utility differences.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
  },
  vitamin: {
    id: 'vitamin',
    title: 'Low-Utility App · Outside the Habit Zone (Novelty Churn)',
    metric: 'Below Threshold',
    tone: 'p4',
    detail:
      'Products that attempt daily reminders without solving a recurring emotional or practical itch fall below the Habit Zone curve. Once external push alerts stop or users disable notifications, engagement collapses back to zero.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 1, "The Habit Zone"' }],
  },
  'trig-paid': {
    id: 'trig-paid',
    title: 'External Trigger · Paid Triggers',
    metric: 'Acquisition Only',
    tone: 'p4',
    detail:
      'Advertising, search engine marketing, and paid placements buy initial attention. Eyal warns that habit-forming companies use Paid Triggers to acquire new users, never as a permanent crutch to keep paying for repeat visits.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' }],
  },
  'trig-earned': {
    id: 'trig-earned',
    title: 'External Trigger · Earned Triggers',
    metric: 'Short-Lived Spikes',
    tone: 'p5',
    detail:
      'Press coverage, viral videos, and featured app store placements earn free awareness without ad spend. Earned Triggers spike traffic fast yet fade quickly unless the product transitions users into Owned and Internal Triggers.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' }],
  },
  'trig-relationship': {
    id: 'trig-relationship',
    title: 'External Trigger · Relationship Triggers',
    metric: 'Social & Viral Cue',
    tone: 'p6',
    detail:
      'One person telling another about a product through invites, shared links, social likes, or payment requests (like PayPal or Facebook notifications). Relationship Triggers drive viral growth when sharing genuinely benefits the recipient.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' }],
  },
  'trig-owned': {
    id: 'trig-owned',
    title: 'External Trigger · Owned Triggers',
    metric: 'User-Opted Channel',
    tone: 'p2',
    detail:
      'Channels the user explicitly opts into: an app icon on their home screen, an email digest, or a timely push alert. Owned Triggers bridge the early cycles until the user forms an automatic Internal Trigger.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' }],
  },
  'trig-internal': {
    id: 'trig-internal',
    title: 'Internal Trigger · Automatic Emotional Cue',
    metric: 'Zero Ad Spend',
    tone: 'p1',
    detail:
      'When a product attaches tightly to an existing routine or uncomfortable emotion (boredom, loneliness, uncertainty, or fear of missing out), the mind cues the behavior automatically with no external notification required.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"' }],
  },
  'ellis-holdout': {
    id: 'ellis-holdout',
    title: 'Ellis & Brown Holdout Guardrail (Measuring Real Trigger Lift)',
    metric: 'Control Group Discipline',
    tone: 'p3',
    detail:
      'Sean Ellis and Morgan Brown advise Product Managers to maintain a control holdout group that receives no push or email triggers. Comparing triggered users against the holdout reveals whether cues truly drive incremental retention or merely annoy users into opting out.',
    citations: [{ bookId: 'hacking-growth', bookShortTitle: 'Hacking Growth', location: 'Ch. 6, "Ins and Outs of Triggers"' }],
  },
};

export function HabitZoneTriggerMapVisual() {
  const [mode, setMode] = useState<'zone' | 'triggers'>('zone');
  const [selectedId, setSelectedId] = useState<string>('life-insurance');
  const selected = HABIT_ZONE_NODES[selectedId] ?? HABIT_ZONE_NODES['life-insurance'];

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  return (
    <DiagramFigure
      label="Figure 3.7 · The Habit Zone Curve & External-to-Internal Trigger Bridge"
      caption="Inspect why the Habit Zone curve never touches the Y-axis (keeping Life Insurance outside), or switch to the Trigger Bridge and Ellis holdout guardrail."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'zone' ? 'true' : undefined}
            aria-pressed={mode === 'zone'}
            onClick={() => {
              playPageFlip();
              setMode('zone');
              setSelectedId('life-insurance');
            }}
          >
            The Habit Zone Curve
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'triggers' ? 'true' : undefined}
            aria-pressed={mode === 'triggers'}
            onClick={() => {
              playPageFlip();
              setMode('triggers');
              setSelectedId('trig-internal');
            }}
          >
            External-to-Internal Trigger Bridge
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 380"
        role="img"
        aria-label="Nir Eyal's Habit Zone curve plotting Frequency against Perceived Utility, plus the External to Internal Trigger Bridge"
        className="svg-diagram"
      >
        {mode === 'zone' ? (
          <g>
            {/* Shaded Habit Zone region above-right of asymptotic curve */}
            <path
              d="M 226 30 C 236 186, 336 246, 718 262 L 718 30 Z"
              fill="var(--p1-tint)"
              opacity="0.55"
            />
            <text x="582" y="64" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-display)" fontSize="18">
              INSIDE THE HABIT ZONE
            </text>
            <text x="582" y="82" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              AUTOMATIC DEFAULT BEHAVIOR
            </text>

            <text x="278" y="302" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              OUTSIDE HABIT ZONE (REQUIRES REMINDERS / ADS)
            </text>

            {/* Vertical asymptote showing curve never touches Y-axis */}
            <line x1="214" y1="30" x2="214" y2="320" stroke="var(--color-error)" strokeWidth="1.6" strokeDasharray="5 4" />
            <text x="206" y="212" textAnchor="end" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
              NEVER TOUCHES
            </text>
            <text x="206" y="224" textAnchor="end" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="9" fontWeight="700">
              Y-AXIS
            </text>

            {/* Threshold Curve */}
            <path
              d="M 226 30 C 236 186, 336 246, 718 262"
              fill="none"
              stroke="var(--p1-main)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Axes */}
            <line x1="88" y1="320" x2="726" y2="320" stroke="var(--color-ink-border)" strokeWidth="2.2" />
            <line x1="88" y1="320" x2="88" y2="24" stroke="var(--color-ink-border)" strokeWidth="2.2" />
            <text x="408" y="362" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
              FREQUENCY (HOW OFTEN THE BEHAVIOR OCCURS)
            </text>
            <text x="128" y="340" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
              Rarely / Yearly
            </text>
            <text x="396" y="340" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
              Weekly
            </text>
            <text x="676" y="340" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
              Daily / Hourly
            </text>

            <text x="28" y="176" textAnchor="middle" transform="rotate(-90 28 176)" fill="var(--color-ink)" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700">
              PERCEIVED UTILITY
            </text>
            <text x="76" y="42" textAnchor="end" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
              High
            </text>
            <text x="76" y="314" textAnchor="end" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
              Low
            </text>

            {/* Plotted Clickable Products */}
            {[
              { id: 'life-insurance', cx: 150, cy: 66, bx: 94, by: 82, bw: 114, label: 'Life Insurance', sub: 'Outside (yearly)', dot: 'var(--color-error)' },
              { id: 'amazon', cx: 384, cy: 112, bx: 306, by: 128, bw: 156, label: 'Amazon', sub: 'High utility + weekly', dot: 'var(--p1-main)' },
              { id: 'google', cx: 632, cy: 184, bx: 554, by: 200, bw: 156, label: 'Google Search', sub: 'Very high frequency', dot: 'var(--p2-main)' },
              { id: 'vitamin', cx: 544, cy: 266, bx: 466, by: 278, bw: 156, label: 'Low-Utility App', sub: 'Churns without alerts', dot: 'var(--p4-main)' },
            ].map((pt) => {
              const isSelected = selectedId === pt.id;
              return (
                <g
                  key={pt.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(pt.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(pt.id))}
                >
                  <circle
                    cx={pt.cx}
                    cy={pt.cy}
                    r={isSelected ? '9.5' : '7.5'}
                    fill={isSelected ? 'var(--note-yellow)' : pt.dot}
                    stroke="var(--color-ink-border)"
                    strokeWidth="2"
                  />
                  <rect
                    x={pt.bx}
                    y={pt.by}
                    width={pt.bw}
                    height="40"
                    rx="8"
                    fill={isSelected ? 'var(--note-yellow)' : 'var(--color-surface)'}
                    stroke={isSelected ? 'var(--color-ink-border)' : pt.dot}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  <text
                    x={pt.bx + pt.bw / 2}
                    y={pt.by + 17}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="13.5"
                  >
                    {pt.label}
                  </text>
                  <text
                    x={pt.bx + pt.bw / 2}
                    y={pt.by + 32}
                    textAnchor="middle"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {pt.sub}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          <g>
            {/* Left External Triggers */}
            <text x="24" y="24" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
              4 EXTERNAL TRIGGERS (EYAL CH. 2)
            </text>

            {[
              { id: 'trig-paid', y: 36, title: '1. Paid Triggers', sub: 'Ads, SEM · Buy first visit only', border: 'var(--p4-border)', bg: 'var(--slab-gold-bg)' },
              { id: 'trig-earned', y: 98, title: '2. Earned Triggers', sub: 'Press, viral hits · Short spike', border: 'var(--p5-border)', bg: 'var(--p5-tint-soft)' },
              { id: 'trig-relationship', y: 160, title: '3. Relationship Triggers', sub: 'Invites, referrals, social shares', border: 'var(--p6-border)', bg: 'var(--p6-tint-soft)' },
              { id: 'trig-owned', y: 222, title: '4. Owned Triggers', sub: 'App icon, opt-in push & email', border: 'var(--p2-border)', bg: 'var(--slab-sky-bg)' },
            ].map((t) => {
              const isSelected = selectedId === t.id;
              return (
                <g
                  key={t.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(t.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(t.id))}
                >
                  <rect
                    x="24"
                    y={t.y}
                    width="244"
                    height="52"
                    rx="8"
                    fill={isSelected ? 'var(--note-yellow)' : t.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : t.border}
                    strokeWidth={isSelected ? '2.4' : '1.6'}
                  />
                  <text
                    x="38"
                    y={t.y + 22}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="15"
                  >
                    {t.title}
                  </text>
                  <text
                    x="38"
                    y={t.y + 40}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11"
                    fontWeight="600"
                  >
                    {t.sub}
                  </text>
                </g>
              );
            })}

            {/* Center Bridge Arrow */}
            <line x1="278" y1="154" x2="442" y2="154" stroke="var(--p1-main)" strokeWidth="3.2" strokeLinecap="round" />
            <polyline points="432,146 446,154 432,162" fill="none" stroke="var(--p1-main)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="288" y="114" width="144" height="32" rx="7" fill="var(--color-surface)" stroke="var(--p1-border)" strokeWidth="1.4" />
            <text x="360" y="134" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              REPEATED HOOKS
            </text>
            <text x="360" y="176" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
              Hand off to memory
            </text>

            {/* Right Internal Trigger Box */}
            <text x="458" y="24" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
              INTERNAL TRIGGER (HABIT GOAL)
            </text>
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'trig-internal'}
              onClick={() => selectNode('trig-internal')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('trig-internal'))}
            >
              <rect
                x="458"
                y="36"
                width="278"
                height="238"
                rx="11"
                fill={selectedId === 'trig-internal' ? 'var(--note-yellow)' : 'var(--slab-lime-bg)'}
                stroke={selectedId === 'trig-internal' ? 'var(--color-ink-border)' : 'var(--p1-border)'}
                strokeWidth={selectedId === 'trig-internal' ? '2.5' : '1.9'}
              />
              <text
                x="597"
                y="72"
                textAnchor="middle"
                fill={selectedId === 'trig-internal' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="21"
              >
                Internal Emotion Cue
              </text>
              <text
                x="597"
                y="96"
                textAnchor="middle"
                fill={selectedId === 'trig-internal' ? 'var(--color-ink-on-sticker)' : 'var(--p1-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                FIRST-TO-MIND ASSOCIATION
              </text>

              {['Boredom -> Short video / feed', 'Uncertainty -> Instant search', 'Loneliness -> Messaging / community', 'Routine -> Morning check-in'].map((cue, idx) => (
                <g key={cue}>
                  <rect x="478" y={114 + idx * 36} width="238" height="27" rx="6" fill="var(--color-surface)" stroke="var(--color-border-quiet)" strokeWidth="1.2" />
                  <text x="597" y={132 + idx * 36} textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="11.2" fontWeight="600">
                    {cue}
                  </text>
                </g>
              ))}
            </g>

            {/* Bottom Ellis Holdout Guardrail */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'ellis-holdout'}
              onClick={() => selectNode('ellis-holdout')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('ellis-holdout'))}
            >
              <rect
                x="24"
                y="294"
                width="712"
                height="68"
                rx="10"
                fill={selectedId === 'ellis-holdout' ? 'var(--note-yellow)' : 'var(--slab-blush-bg)'}
                stroke={selectedId === 'ellis-holdout' ? 'var(--color-ink-border)' : 'var(--p3-border)'}
                strokeWidth={selectedId === 'ellis-holdout' ? '2.4' : '1.7'}
              />
              <text
                x="44"
                y="320"
                fill={selectedId === 'ellis-holdout' ? 'var(--color-ink-on-sticker)' : 'var(--p3-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fontWeight="700"
              >
                ELLIS & BROWN HOLDOUT GUARDRAIL (HACKING GROWTH, CH. 6)
              </text>
              <text
                x="44"
                y="344"
                fill={selectedId === 'ellis-holdout' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-sans)"
                fontSize="12"
                fontWeight="600"
              >
                Keep a control group receiving zero push/email triggers to verify real retention lift vs. opt-out fatigue.
              </text>
            </g>
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.3-B: Hook Model Loop, Fogg B=MAT, Maslow Needs & YouVersion Case
   ============================================================================ */

const HOOK_NODES: Record<string, DiagramNode> = {
  trigger: {
    id: 'trigger',
    title: 'Phase 1 · Trigger (Actuator of Behavior)',
    metric: 'External -> Internal',
    tone: 'p3',
    detail:
      'Every Hook cycle starts with an actuator telling the user what to do next. Early cycles rely on External Triggers (like YouVersion’s daily verse push notification), gradually transferring to Internal Triggers tied to daily routines or emotional needs.',
    citations: [
      { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 2, "Trigger"; Ch. 7, "Case Study: The Bible App"' },
    ],
  },
  action: {
    id: 'action',
    title: 'Phase 2 · Action (Fogg B = MAT & 6 Simplicity Factors)',
    metric: 'Ability Beats Motivation',
    tone: 'p2',
    detail:
      'The simplest behavior performed in anticipation of a reward. BJ Fogg’s model (Behavior = Motivation × Ability × Trigger) proves that reducing friction across 6 Simplicity Factors (Time, Money, Physical Effort, Brain Cycles, Social Deviance, Non-Routine) works far more reliably than trying to manufacture Motivation. YouVersion shrank reading to a single tap and bite-sized daily verses.',
    citations: [
      { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 3, "Action"; Ch. 7, "Case Study: The Bible App"' },
    ],
  },
  reward: {
    id: 'reward',
    title: 'Phase 3 · Variable Reward (Tribe · Hunt · Self)',
    metric: 'Predictable vs. Variable',
    tone: 'p4',
    detail:
      'Predictable rewards lose dopamine pull quickly; variable rewards scratch the itch while leaving curiosity alive across three types: Tribe (social belonging and validation), Hunt (search for material resources or information), and Self (mastery, competence, and completion). Must stay aligned with user autonomy.',
    citations: [
      { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"' },
      { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 380–385' },
    ],
  },
  investment: {
    id: 'investment',
    title: 'Phase 4 · Investment (Stored Value & Loading Next Trigger)',
    metric: 'Product Improves With Use',
    tone: 'p1',
    detail:
      'After receiving the reward, users put in a small bit of work (content, data, followers, reputation, or skill) that accrues Stored Value and loads the next Trigger. In YouVersion, bookmarking verses, adding study notes, and choosing reading plans make the app more valuable tomorrow and schedule tomorrow’s cue.',
    citations: [
      { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 5, "Investment"; Ch. 7, "Case Study: The Bible App"' },
    ],
  },
  'lens-fogg': {
    id: 'lens-fogg',
    title: 'BJ Fogg Behavior Model (B = MAT) & 6 Friction Levers',
    metric: 'Action Threshold Curve',
    tone: 'p2',
    detail:
      'For any Trigger to spark Action, the user must sit above the Action Line via Motivation and Ability. Because Motivation fluctuates wildly, Product Managers drive habit formation by attacking the scarcest of Fogg’s 6 Simplicity Factors: Time, Money, Physical Effort, Brain Cycles, Social Deviance, or Non-Routine.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 3, "Action"' }],
  },
  'lens-maslow': {
    id: 'lens-maslow',
    title: 'Maslow Needs Alignment (Belonging · Esteem · Self-Actualization)',
    metric: 'Psychological Depth',
    tone: 'p5',
    detail:
      'Maslow’s hierarchy illuminates why Eyal’s three Variable Rewards work: Rewards of the Tribe map to Belongingness and Love; Rewards of the Hunt tap Curiosity and Esteem; Rewards of the Self satisfy Mastery and Self-Actualization. Healthy hooks fulfill authentic higher needs rather than exploiting anxiety.',
    citations: [
      { bookId: 'maslow', bookShortTitle: 'Maslow', location: 'Section II, pp. 380–385' },
      { bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 4, "Variable Reward"' },
    ],
  },
  'lens-youversion': {
    id: 'lens-youversion',
    title: 'Case Walkthrough · YouVersion Bible App (100M+ Installs)',
    metric: 'Full 4-Phase Proof',
    tone: 'p6',
    detail:
      'Bobby Gruenewald’s team turned sporadic scripture reading into a daily habit: (1) Daily verse push Trigger -> (2) 1-tap open to short, audio-enabled verses -> (3) Variable daily inspiration & community notes -> (4) Highlights, bookmarks, and multi-day reading plans loading tomorrow’s trigger.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 7, "Case Study: The Bible App"' }],
  },
};

export function HookCycleFoggLabVisual() {
  const [lens, setLens] = useState<'fogg' | 'maslow' | 'youversion'>('fogg');
  const [selectedId, setSelectedId] = useState<string>('action');
  const selected = HOOK_NODES[selectedId] ?? HOOK_NODES.action;

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  const phaseSublabels: Record<string, Record<'fogg' | 'maslow' | 'youversion', string>> = {
    trigger: {
      fogg: 'External -> Internal cue',
      maslow: 'Emotional need / itch',
      youversion: 'Daily verse notification',
    },
    action: {
      fogg: 'B = MAT · 6 simplicity levers',
      maslow: 'Low-effort path to relief',
      youversion: '1-tap open · Short chunk',
    },
    reward: {
      fogg: 'Tribe · Hunt · Self',
      maslow: 'Belonging · Esteem · Self',
      youversion: 'Fresh verse & community',
    },
    investment: {
      fogg: 'Stored value + next cue',
      maslow: 'Personal identity & growth',
      youversion: 'Highlights & reading plan',
    },
  };

  const renderPhase = (id: string, x: number, y: number, w: number, h: number, title: string, bg: string, border: string) => {
    const isSelected = selectedId === id;
    return (
      <g
        key={id}
        className="diagram-node"
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        onClick={() => selectNode(id)}
        onKeyDown={(e) => handleActivateKey(e, () => selectNode(id))}
      >
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx="10"
          fill={isSelected ? 'var(--note-yellow)' : bg}
          stroke={isSelected ? 'var(--color-ink-border)' : border}
          strokeWidth={isSelected ? '2.5' : '1.8'}
        />
        <text
          x={x + w / 2}
          y={y + 27}
          textAnchor="middle"
          fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
          fontFamily="var(--font-display)"
          fontSize="16"
        >
          {title}
        </text>
        <text
          x={x + w / 2}
          y={y + 47}
          textAnchor="middle"
          fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
          fontFamily="var(--font-sans)"
          fontSize="11"
          fontWeight="600"
        >
          {phaseSublabels[id][lens]}
        </text>
      </g>
    );
  };

  const lensId = lens === 'fogg' ? 'lens-fogg' : lens === 'maslow' ? 'lens-maslow' : 'lens-youversion';

  return (
    <DiagramFigure
      label="Figure 3.8 · The 4-Phase Hook Cycle, Fogg B=MAT & Maslow Alignment"
      caption="Click any phase in the circular Hook loop or the right-hand lens panel to explore Fogg's 6 friction levers, Maslow's needs, and the YouVersion Bible App case."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={lens === 'fogg' ? 'true' : undefined}
            aria-pressed={lens === 'fogg'}
            onClick={() => {
              playPageFlip();
              setLens('fogg');
              setSelectedId('lens-fogg');
            }}
          >
            Fogg B=MAT & 6 Levers
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={lens === 'maslow' ? 'true' : undefined}
            aria-pressed={lens === 'maslow'}
            onClick={() => {
              playPageFlip();
              setLens('maslow');
              setSelectedId('lens-maslow');
            }}
          >
            Maslow Needs Alignment
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={lens === 'youversion' ? 'true' : undefined}
            aria-pressed={lens === 'youversion'}
            onClick={() => {
              playPageFlip();
              setLens('youversion');
              setSelectedId('lens-youversion');
            }}
          >
            YouVersion Walkthrough
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 388"
        role="img"
        aria-label="Four-phase circular Hook Model loop connecting Trigger, Action, Variable Reward, and Investment with Fogg B=MAT, Maslow Needs, and YouVersion lenses"
        className="svg-diagram"
      >
        {/* Clockwise Curved Loop Arrows */}
        <path d="M 342 52 Q 418 60 418 154" fill="none" stroke="var(--p3-main)" strokeWidth="2.6" strokeLinecap="round" />
        <polyline points="411,146 418,156 425,146" fill="none" stroke="var(--p3-main)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M 418 228 Q 418 326 346 334" fill="none" stroke="var(--p2-main)" strokeWidth="2.6" strokeLinecap="round" />
        <polyline points="354,327 344,334 354,341" fill="none" stroke="var(--p2-main)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M 164 334 Q 98 326 98 232" fill="none" stroke="var(--p4-main)" strokeWidth="2.6" strokeLinecap="round" />
        <polyline points="91,240 98,230 105,240" fill="none" stroke="var(--p4-main)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

        <path d="M 98 158 Q 98 60 162 52" fill="none" stroke="var(--p1-main)" strokeWidth="2.6" strokeLinecap="round" />
        <polyline points="154,45 164,52 154,59" fill="none" stroke="var(--p1-main)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

        {/* Center Hub Badge */}
        <circle cx="256" cy="193" r="52" fill="var(--color-surface-sunk)" stroke="var(--color-ink-border)" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="256" y="186" textAnchor="middle" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="15">
          HOOK LOOP
        </text>
        <text x="256" y="204" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
          4-PHASE CYCLE
        </text>

        {/* 4 Circular Phase Boxes */}
        {renderPhase('trigger', 166, 20, 178, 64, '1. Trigger', 'var(--p3-tint-soft)', 'var(--p3-border)')}
        {renderPhase('action', 330, 160, 176, 66, '2. Action', 'var(--slab-sky-bg)', 'var(--p2-border)')}
        {renderPhase('reward', 166, 302, 178, 64, '3. Variable Reward', 'var(--slab-gold-bg)', 'var(--p4-border)')}
        {renderPhase('investment', 14, 160, 176, 66, '4. Investment', 'var(--slab-lime-bg)', 'var(--p1-border)')}

        {/* Right Side Interactive Lens Card */}
        <g
          className="diagram-node"
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === lensId}
          onClick={() => selectNode(lensId)}
          onKeyDown={(e) => handleActivateKey(e, () => selectNode(lensId))}
        >
          <rect
            x="524"
            y="20"
            width="220"
            height="346"
            rx="11"
            fill={selectedId === lensId ? 'var(--note-yellow)' : 'var(--color-surface)'}
            stroke={selectedId === lensId ? 'var(--color-ink-border)' : 'var(--p5-border)'}
            strokeWidth={selectedId === lensId ? '2.5' : '1.8'}
          />

          {lens === 'fogg' && (
            <g>
              <text
                x="634"
                y="46"
                textAnchor="middle"
                fill={selectedId === lensId ? 'var(--color-ink-on-sticker)' : 'var(--p2-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                FOGG MODEL · B = MAT
              </text>
              {/* Mini B=MAT Action Line Plot */}
              <rect x="542" y="58" width="184" height="106" rx="7" fill="var(--color-surface-sunk)" stroke="var(--color-border)" strokeWidth="1.2" />
              <line x1="560" y1="148" x2="714" y2="148" stroke="var(--color-ink-border)" strokeWidth="1.4" />
              <line x1="560" y1="148" x2="560" y2="70" stroke="var(--color-ink-border)" strokeWidth="1.4" />
              <path d="M 574 74 C 584 126, 622 138, 710 142" fill="none" stroke="var(--p2-main)" strokeWidth="2.4" />
              <text x="646" y="96" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="8.5" fontWeight="700">
                ACTION LINE (PASS)
              </text>
              <text x="638" y="160" textAnchor="middle" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="8.5">
                Ability (Easy →)
              </text>
              <text x="553" y="109" textAnchor="middle" transform="rotate(-90 553 109)" fill="var(--color-ink-muted)" fontFamily="var(--font-mono)" fontSize="8.5">
                Motiv.
              </text>

              <text
                x="542"
                y="188"
                fill={selectedId === lensId ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="15"
              >
                6 Simplicity Levers
              </text>
              {['1. Time required', '2. Money cost', '3. Physical effort', '4. Brain cycles', '5. Social deviance', '6. Non-routine shift'].map((item, idx) => (
                <text
                  key={item}
                  x="544"
                  y={212 + idx * 24}
                  fill={selectedId === lensId ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                  fontFamily="var(--font-sans)"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  {item}
                </text>
              ))}
            </g>
          )}

          {lens === 'maslow' && (
            <g>
              <text
                x="634"
                y="46"
                textAnchor="middle"
                fill={selectedId === lensId ? 'var(--color-ink-on-sticker)' : 'var(--p5-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                MASLOW NEEDS MAP
              </text>
              <text
                x="634"
                y="68"
                textAnchor="middle"
                fill={selectedId === lensId ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="16"
              >
                Rewards Meet Needs
              </text>
              {[
                { need: 'Self-Actualization', map: '-> Reward of the Self', desc: 'Mastery & completion', y: 88, bg: 'var(--slab-lime-bg)' },
                { need: 'Esteem & Curiosity', map: '-> Reward of the Hunt', desc: 'Discovery & status', y: 174, bg: 'var(--slab-gold-bg)' },
                { need: 'Belongingness', map: '-> Reward of the Tribe', desc: 'Social acceptance', y: 260, bg: 'var(--p5-tint-soft)' },
              ].map((m) => (
                <g key={m.need}>
                  <rect x="540" y={m.y} width="188" height="74" rx="8" fill={m.bg} stroke="var(--color-border-quiet)" strokeWidth="1.2" />
                  <text x="552" y={m.y + 22} fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
                    {m.need}
                  </text>
                  <text x="552" y={m.y + 41} fill="var(--p5-ink)" fontFamily="var(--font-mono)" fontSize="9.8" fontWeight="700">
                    {m.map}
                  </text>
                  <text x="552" y={m.y + 59} fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
                    {m.desc}
                  </text>
                </g>
              ))}
            </g>
          )}

          {lens === 'youversion' && (
            <g>
              <text
                x="634"
                y="46"
                textAnchor="middle"
                fill={selectedId === lensId ? 'var(--color-ink-on-sticker)' : 'var(--p6-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10"
                fontWeight="700"
              >
                EYAL CH. 7 CASE STUDY
              </text>
              <text
                x="634"
                y="68"
                textAnchor="middle"
                fill={selectedId === lensId ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="16.5"
              >
                YouVersion Bible App
              </text>
              {[
                { step: '1. TRIGGER', line1: 'Daily push notification', line2: 'at morning routine', y: 88 },
                { step: '2. ACTION', line1: '1-tap open to short,', line2: 'audio-ready verse', y: 156 },
                { step: '3. REWARD', line1: 'Variable daily verse +', line2: 'community notes', y: 224 },
                { step: '4. INVEST', line1: 'Highlights & reading plan', line2: 'queue tomorrow’s cue', y: 292 },
              ].map((s) => (
                <g key={s.step}>
                  <rect x="540" y={s.y} width="188" height="58" rx="8" fill="var(--color-surface-sunk)" stroke="var(--color-border-quiet)" strokeWidth="1.2" />
                  <text x="552" y={s.y + 19} fill="var(--p6-ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
                    {s.step}
                  </text>
                  <text x="552" y={s.y + 37} fill="var(--color-ink)" fontFamily="var(--font-sans)" fontSize="10.8" fontWeight="600">
                    {s.line1}
                  </text>
                  <text x="552" y={s.y + 51} fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="10.5" fontWeight="600">
                    {s.line2}
                  </text>
                </g>
              ))}
            </g>
          )}
        </g>
      </svg>
    </DiagramFigure>
  );
}

/* ============================================================================
   VISUAL 3.3-C: Manipulation Matrix, Habit Testing Loop & Norman's Moral Design
   ============================================================================ */

const ETHICS_NODES: Record<string, DiagramNode> = {
  facilitator: {
    id: 'facilitator',
    title: 'Facilitator · Uses It + Materially Improves Users’ Lives',
    metric: 'Highest Ethical & Business Odds',
    tone: 'p1',
    detail:
      'You build something you personally use and genuinely believe improves customers’ lives. Scratching your own itch gives deep empathy for user pain while anchoring the Hook loop in authentic benefit rather than trickery.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' }],
  },
  peddler: {
    id: 'peddler',
    title: 'Peddler · Does Not Use It + Materially Improves Users’ Lives',
    metric: 'High Hubris Risk',
    tone: 'p4',
    detail:
      'Altruistic intent (for example, wellness or enterprise tools built for an audience you do not belong to), yet high failure risk from misunderstanding users’ daily reality. Requires disciplined customer discovery rather than assumptions.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' }],
  },
  entertainer: {
    id: 'entertainer',
    title: 'Entertainer · Uses It + Does Not Materially Improve Lives',
    metric: 'Hit-Driven Shelf Life',
    tone: 'p2',
    detail:
      'Art, games, and pure entertainment that makers enjoy themselves. Ethically honest when transparent about being play, yet commercially fragile because hits fade rapidly and demand a nonstop pipeline of fresh content.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' }],
  },
  dealer: {
    id: 'dealer',
    title: 'Dealer · Does Not Use It + Does Not Improve Lives',
    metric: 'Exploitative · Avoid',
    tone: 'p3',
    detail:
      'Designing compulsive loops for a product you would never let yourself or your family use, purely to extract money or attention. Carries the lowest long-term sustainability and severe ethical harm.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' }],
  },
  addiction: {
    id: 'addiction',
    title: 'The ~1% Compulsive-Use Safeguard Duty',
    metric: 'Protect Vulnerable Users',
    tone: 'p3',
    detail:
      'Eyal stresses that even Facilitators building beneficial tools face a statistical reality: roughly 1% of users can develop unhealthy compulsive patterns. Ethical Product Managers monitor extreme usage tails and offer limits, nudges, or off-ramps instead of monetizing addiction.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 6, "What Are You Going to Do with This?"' }],
  },
  'ht-identify': {
    id: 'ht-identify',
    title: 'Habit Testing Step 1 · Identify (The 5% Habit Signal)',
    metric: '>= 5% Active Cohort',
    tone: 'p2',
    detail:
      'Define the expected frequency of a truly habitual user, then check cohort analytics. Eyal’s rule of thumb: if fewer than 5% of users return at the intended habit frequency, you have not yet discovered a durable habit-forming product.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing"' }],
  },
  'ht-codify': {
    id: 'ht-codify',
    title: 'Habit Testing Step 2 · Codify the Habit Path',
    metric: 'Trace Devoted Users',
    tone: 'p6',
    detail:
      'Study what the devoted 5%+ cohort did in common during their first days (such as Twitter discovering that users who followed roughly 30 accounts hit a tipping point for retention). That common behavioral sequence is your Habit Path.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing"' }],
  },
  'ht-modify': {
    id: 'ht-modify',
    title: 'Habit Testing Step 3 · Modify Product & Re-Test',
    metric: 'Nudge New Users to Path',
    tone: 'p1',
    detail:
      'Redesign onboarding, remove friction along the codified Habit Path, and prune distractions that divert newcomers away from that key behavior. Re-measure cohort retention and loop back to Step 1.',
    citations: [{ bookId: 'hooked', bookShortTitle: 'Hooked', location: 'Ch. 8, "Habit Testing"' }],
  },
  'norman-moral': {
    id: 'norman-moral',
    title: 'Don Norman’s Moral Obligations of Design',
    metric: 'Human Dignity First',
    tone: 'p5',
    detail:
      'Norman closes The Design of Everyday Things by reminding designers and Product Managers that every design choice carries moral weight. Resist manipulative dark patterns, respect user autonomy, and design products that sustain human safety and long-term well-being even under commercial pressure.',
    citations: [{ bookId: 'design-everyday-things', bookShortTitle: 'Design of Everyday Things', location: 'Ch. 7, pp. 291–295' }],
  },
};

export function ManipulationMatrixEthicsVisual() {
  const [mode, setMode] = useState<'matrix' | 'testing'>('matrix');
  const [selectedId, setSelectedId] = useState<string>('facilitator');
  const selected = ETHICS_NODES[selectedId] ?? ETHICS_NODES.facilitator;

  const selectNode = (id: string) => {
    playPageFlip();
    setSelectedId(id);
  };

  return (
    <DiagramFigure
      label="Figure 3.9 · The Manipulation Matrix, Habit Testing & Moral Guardrails"
      caption="Evaluate ethical product intent across Eyal's Manipulation Matrix and the ~1% addiction duty, or switch to the 3-step Habit Testing loop and Norman's moral guardrails."
      selectedNode={selected}
      controls={
        <div className="arena-filter-pills">
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'matrix' ? 'true' : undefined}
            aria-pressed={mode === 'matrix'}
            onClick={() => {
              playPageFlip();
              setMode('matrix');
              setSelectedId('facilitator');
            }}
          >
            Manipulation Matrix (2×2)
          </button>
          <button
            type="button"
            className="arena-filter-pill"
            data-active={mode === 'testing' ? 'true' : undefined}
            aria-pressed={mode === 'testing'}
            onClick={() => {
              playPageFlip();
              setMode('testing');
              setSelectedId('ht-identify');
            }}
          >
            Habit Testing & Moral Design
          </button>
        </div>
      }
    >
      <svg
        viewBox="0 0 760 390"
        role="img"
        aria-label="Nir Eyal's Manipulation Matrix with four ethical quadrants plus Habit Testing 3-step loop and Don Norman's moral design guardrails"
        className="svg-diagram"
      >
        {mode === 'matrix' ? (
          <g>
            {/* Column Headers */}
            <text x="292" y="28" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
              IMPROVES USERS' LIVES: YES
            </text>
            <text x="588" y="28" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
              IMPROVES USERS' LIVES: NO
            </text>

            {/* Row Headers */}
            <text x="74" y="96" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              MAKER
            </text>
            <text x="74" y="111" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              USES IT:
            </text>
            <text x="74" y="128" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-display)" fontSize="15">
              YES
            </text>

            <text x="74" y="224" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              MAKER
            </text>
            <text x="74" y="239" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700">
              USES IT:
            </text>
            <text x="74" y="256" textAnchor="middle" fill="var(--color-error-ink)" fontFamily="var(--font-display)" fontSize="15">
              NO
            </text>

            {/* 4 Matrix Quadrants */}
            {[
              {
                id: 'facilitator',
                x: 146,
                y: 44,
                title: 'Facilitator',
                sub: 'Uses it + Improves lives',
                note: 'Best ethical & product-market odds',
                bg: 'var(--slab-lime-bg)',
                border: 'var(--p1-border)',
                ink: 'var(--p1-ink)',
              },
              {
                id: 'entertainer',
                x: 444,
                y: 44,
                title: 'Entertainer',
                sub: 'Uses it + Pure amusement',
                note: 'Art & games; short-lived hits',
                bg: 'var(--slab-sky-bg)',
                border: 'var(--p2-border)',
                ink: 'var(--p2-ink)',
              },
              {
                id: 'peddler',
                x: 146,
                y: 172,
                title: 'Peddler',
                sub: 'Does not use + Improves lives',
                note: 'Altruistic intent, high hubris risk',
                bg: 'var(--slab-gold-bg)',
                border: 'var(--p4-border)',
                ink: 'var(--p4-ink)',
              },
              {
                id: 'dealer',
                x: 444,
                y: 172,
                title: 'Dealer',
                sub: 'Does not use + Does not improve',
                note: 'Exploitative dark patterns; refuse',
                bg: 'var(--slab-blush-bg)',
                border: 'var(--color-error)',
                ink: 'var(--color-error-ink)',
              },
            ].map((q) => {
              const isSelected = selectedId === q.id;
              return (
                <g
                  key={q.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(q.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(q.id))}
                >
                  <rect
                    x={q.x}
                    y={q.y}
                    width="288"
                    height="116"
                    rx="10"
                    fill={isSelected ? 'var(--note-yellow)' : q.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : q.border}
                    strokeWidth={isSelected ? '2.5' : '1.8'}
                  />
                  <text
                    x={q.x + 18}
                    y={q.y + 36}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="21"
                  >
                    {q.title}
                  </text>
                  <text
                    x={q.x + 18}
                    y={q.y + 64}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : q.ink}
                    fontFamily="var(--font-mono)"
                    fontSize="10.2"
                    fontWeight="700"
                  >
                    {q.sub}
                  </text>
                  <text
                    x={q.x + 18}
                    y={q.y + 92}
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="12"
                    fontWeight="600"
                  >
                    {q.note}
                  </text>
                </g>
              );
            })}

            {/* ~1% Compulsive-Use Safeguard Bar */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'addiction'}
              onClick={() => selectNode('addiction')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('addiction'))}
            >
              <rect
                x="24"
                y="308"
                width="708"
                height="66"
                rx="10"
                fill={selectedId === 'addiction' ? 'var(--note-yellow)' : 'var(--p3-tint-soft)'}
                stroke={selectedId === 'addiction' ? 'var(--color-ink-border)' : 'var(--p3-border)'}
                strokeWidth={selectedId === 'addiction' ? '2.4' : '1.8'}
              />
              <text
                x="44"
                y="333"
                fill={selectedId === 'addiction' ? 'var(--color-ink-on-sticker)' : 'var(--p3-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fontWeight="700"
              >
                THE ~1% ADDICTION SAFEGUARD DUTY (EYAL CH. 6)
              </text>
              <text
                x="44"
                y="357"
                fill={selectedId === 'addiction' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-sans)"
                fontSize="12"
                fontWeight="600"
              >
                Even Facilitators must detect compulsive ~1% heavy users and build humane off-ramps rather than exploiting them.
              </text>
            </g>
          </g>
        ) : (
          <g>
            {/* Habit Testing 3-Step Loop */}
            <text x="24" y="26" fill="var(--p2-ink)" fontFamily="var(--font-mono)" fontSize="10.5" fontWeight="700">
              HABIT TESTING 3-STEP LOOP (EYAL CH. 8)
            </text>

            {/* Connecting Arrows */}
            <line x1="242" y1="112" x2="268" y2="112" stroke="var(--p2-main)" strokeWidth="2.6" />
            <polyline points="260,105 270,112 260,119" fill="none" stroke="var(--p2-main)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="490" y1="112" x2="516" y2="112" stroke="var(--p6-main)" strokeWidth="2.6" />
            <polyline points="508,105 518,112 508,119" fill="none" stroke="var(--p6-main)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />

            {/* Return Loop Arrow */}
            <path d="M 628 190 L 628 212 L 132 212 L 132 194" fill="none" stroke="var(--p1-main)" strokeWidth="2.2" strokeDasharray="6 4" />
            <polyline points="126,202 132,192 138,202" fill="none" stroke="var(--p1-main)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="380" y="207" textAnchor="middle" fill="var(--p1-ink)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="700">
              RE-MEASURE COHORT & ITERATE
            </text>

            {[
              {
                id: 'ht-identify',
                x: 24,
                step: 'STEP 1 · IDENTIFY',
                title: 'Find the 5% Signal',
                line1: 'Define expected habit cadence',
                line2: 'Target: >= 5% active cohort',
                bg: 'var(--slab-sky-bg)',
                border: 'var(--p2-border)',
                ink: 'var(--p2-ink)',
              },
              {
                id: 'ht-codify',
                x: 272,
                step: 'STEP 2 · CODIFY',
                title: 'Map the Habit Path',
                line1: 'Trace devoted users’ early steps',
                line2: 'Ex: Twitter 30-follow tipping point',
                bg: 'var(--p6-tint-soft)',
                border: 'var(--p6-border)',
                ink: 'var(--p6-ink)',
              },
              {
                id: 'ht-modify',
                x: 520,
                step: 'STEP 3 · MODIFY',
                title: 'Reshape Onboarding',
                line1: 'Guide newcomers down the path',
                line2: 'Cut friction & competing noise',
                bg: 'var(--slab-lime-bg)',
                border: 'var(--p1-border)',
                ink: 'var(--p1-ink)',
              },
            ].map((st) => {
              const isSelected = selectedId === st.id;
              return (
                <g
                  key={st.id}
                  className="diagram-node"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => selectNode(st.id)}
                  onKeyDown={(e) => handleActivateKey(e, () => selectNode(st.id))}
                >
                  <rect
                    x={st.x}
                    y="40"
                    width="216"
                    height="148"
                    rx="10"
                    fill={isSelected ? 'var(--note-yellow)' : st.bg}
                    stroke={isSelected ? 'var(--color-ink-border)' : st.border}
                    strokeWidth={isSelected ? '2.5' : '1.8'}
                  />
                  <text
                    x={st.x + 16}
                    y="66"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : st.ink}
                    fontFamily="var(--font-mono)"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {st.step}
                  </text>
                  <text
                    x={st.x + 16}
                    y="98"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                    fontFamily="var(--font-display)"
                    fontSize="18.5"
                  >
                    {st.title}
                  </text>
                  <text
                    x={st.x + 16}
                    y="128"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-secondary)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11.5"
                    fontWeight="600"
                  >
                    {st.line1}
                  </text>
                  <text
                    x={st.x + 16}
                    y="152"
                    fill={isSelected ? 'var(--color-ink-on-sticker)' : 'var(--color-ink-muted)'}
                    fontFamily="var(--font-sans)"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {st.line2}
                  </text>
                </g>
              );
            })}

            {/* Norman's Moral Design Guardrails */}
            <g
              className="diagram-node"
              role="button"
              tabIndex={0}
              aria-pressed={selectedId === 'norman-moral'}
              onClick={() => selectNode('norman-moral')}
              onKeyDown={(e) => handleActivateKey(e, () => selectNode('norman-moral'))}
            >
              <rect
                x="24"
                y="234"
                width="712"
                height="140"
                rx="11"
                fill={selectedId === 'norman-moral' ? 'var(--note-yellow)' : 'var(--p5-tint-soft)'}
                stroke={selectedId === 'norman-moral' ? 'var(--color-ink-border)' : 'var(--p5-border)'}
                strokeWidth={selectedId === 'norman-moral' ? '2.5' : '1.8'}
              />
              <text
                x="44"
                y="260"
                fill={selectedId === 'norman-moral' ? 'var(--color-ink-on-sticker)' : 'var(--p5-ink)'}
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                fontWeight="700"
              >
                DON NORMAN'S MORAL DESIGN GUARDRAILS (CH. 7, PP. 291–295)
              </text>
              <text
                x="44"
                y="286"
                fill={selectedId === 'norman-moral' ? 'var(--color-ink-on-sticker)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
                fontSize="18"
              >
                Designers & Product Managers Own the Human Consequences
              </text>

              {[
                { x: 44, title: 'Human Autonomy', sub: 'Aid real goals, never coerce' },
                { x: 274, title: 'Safety Over Vanity', sub: 'Prevent harm before growth hacks' },
                { x: 504, title: 'Refuse Dark Patterns', sub: 'Hold ethical line under pressure' },
              ].map((p) => (
                <g key={p.title}>
                  <rect x={p.x} y="302" width="212" height="56" rx="8" fill="var(--color-surface)" stroke="var(--color-border-quiet)" strokeWidth="1.2" />
                  <text x={p.x + 14} y="324" fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="14.5">
                    {p.title}
                  </text>
                  <text x={p.x + 14} y="344" fill="var(--color-ink-muted)" fontFamily="var(--font-sans)" fontSize="11" fontWeight="600">
                    {p.sub}
                  </text>
                </g>
              ))}
            </g>
          </g>
        )}
      </svg>
    </DiagramFigure>
  );
}
