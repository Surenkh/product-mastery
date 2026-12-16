import type { CSSProperties } from 'react';

type OnbTone = 'green' | 'sky' | 'lavender' | 'yellow' | 'salmon';
type OnbBarTone = 'green' | 'blue' | 'purple' | 'gold' | 'coral';
type OnbIconName =
  | 'book'
  | 'search'
  | 'design'
  | 'target'
  | 'analytics'
  | 'chip'
  | 'chat'
  | 'database'
  | 'compass'
  | 'question'
  | 'bulb'
  | 'trophy';

interface StepSpec {
  number: string;
  label: string;
  tone: OnbTone;
  bar: OnbBarTone;
  icon: OnbIconName;
  progress: number;
  desktopLabelSize: number;
  mobileLabelSize: number;
}

const COURSE_STEPS: StepSpec[] = [
  {
    number: '01',
    label: 'Foundations',
    tone: 'green',
    bar: 'green',
    icon: 'book',
    progress: 0.62,
    desktopLabelSize: 17,
    mobileLabelSize: 25,
  },
  {
    number: '02',
    label: 'Discovery',
    tone: 'sky',
    bar: 'blue',
    icon: 'search',
    progress: 0.46,
    desktopLabelSize: 17,
    mobileLabelSize: 25,
  },
  {
    number: '03',
    label: 'Design',
    tone: 'lavender',
    bar: 'purple',
    icon: 'design',
    progress: 0.55,
    desktopLabelSize: 17,
    mobileLabelSize: 25,
  },
  {
    number: '04',
    label: 'Validation',
    tone: 'yellow',
    bar: 'gold',
    icon: 'target',
    progress: 0.68,
    desktopLabelSize: 17,
    mobileLabelSize: 25,
  },
  {
    number: '05',
    label: 'Analytics',
    tone: 'salmon',
    bar: 'coral',
    icon: 'analytics',
    progress: 0.37,
    desktopLabelSize: 17,
    mobileLabelSize: 25,
  },
];

const AI_STEPS: StepSpec[] = [
  {
    number: 'T1',
    label: 'AI & ML Foundations',
    tone: 'green',
    bar: 'green',
    icon: 'chip',
    progress: 0.62,
    desktopLabelSize: 14.5,
    mobileLabelSize: 24,
  },
  {
    number: 'T2',
    label: 'LLMs & Prompting',
    tone: 'lavender',
    bar: 'purple',
    icon: 'chat',
    progress: 0.5,
    desktopLabelSize: 14.5,
    mobileLabelSize: 24,
  },
  {
    number: 'T3',
    label: 'RAG & Agents',
    tone: 'sky',
    bar: 'blue',
    icon: 'database',
    progress: 0.57,
    desktopLabelSize: 14.5,
    mobileLabelSize: 24,
  },
  {
    number: 'T4',
    label: 'AI Product Strategy',
    tone: 'yellow',
    bar: 'gold',
    icon: 'compass',
    progress: 0.44,
    desktopLabelSize: 14.5,
    mobileLabelSize: 24,
  },
];

const ARENA_STEPS: StepSpec[] = [
  {
    number: '01',
    label: 'Real PM Dilemma',
    tone: 'sky',
    bar: 'blue',
    icon: 'question',
    progress: 0.68,
    desktopLabelSize: 18,
    mobileLabelSize: 24,
  },
  {
    number: '02',
    label: 'Instant Key Insight',
    tone: 'lavender',
    bar: 'purple',
    icon: 'bulb',
    progress: 0.54,
    desktopLabelSize: 18,
    mobileLabelSize: 24,
  },
  {
    number: '03',
    label: 'Mastery & Streak',
    tone: 'yellow',
    bar: 'gold',
    icon: 'trophy',
    progress: 0.72,
    desktopLabelSize: 18,
    mobileLabelSize: 24,
  },
];

function IconPaths({ name }: { name: OnbIconName }) {
  switch (name) {
    case 'book':
      return (
        <>
          <path d="M12 6.5C10.3 5 7.7 4.5 4.5 5v12c3.2-.5 5.8 0 7.5 1.5 1.7-1.5 4.3-2 7.5-1.5V5c-3.2-.5-5.8 0-7.5 1.5Z" />
          <path d="M12 6.5v12" />
        </>
      );
    case 'search':
      return (
        <>
          <circle cx="10.5" cy="10.5" r="5.5" />
          <path d="m15 15 4.5 4.5" />
        </>
      );
    case 'design':
      return (
        <>
          <path d="m5 19 2-6 8-8 4 4-8 8-6 2Z" />
          <path d="m7 13 4 4M13.5 7.5l3 3" />
          <path d="m16 3 1.2 3.1L20 7.3l-2.8 1.2L16 11.5l-1.2-3L12 7.3l2.8-1.2L16 3Z" />
        </>
      );
    case 'target':
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <path d="m9.2 12 1.9 1.9 3.8-4.8" />
        </>
      );
    case 'analytics':
      return (
        <>
          <path d="M4 19h16" />
          <path d="M7 19v-6M12 19V8M17 19v-9" />
          <path d="m5 11 4-4 3 2 5-5" />
        </>
      );
    case 'chip':
      return (
        <>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
          <path d="M9 12h6M12 9v6" />
        </>
      );
    case 'chat':
      return (
        <>
          <path d="M5 5h14v11H9l-4 4V5Z" />
          <path d="M8.5 9.5h7M8.5 12.5h5" />
        </>
      );
    case 'database':
      return (
        <>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
          <path d="M5 9c0 1.7 3.1 3 7 3s7-1.3 7-3" />
        </>
      );
    case 'compass':
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
        </>
      );
    case 'question':
      return (
        <>
          <rect x="4" y="4" width="16" height="14" rx="3" />
          <path d="M9 10a3 3 0 1 1 4.2 2.7c-.8.4-1.2 1-1.2 1.8" />
          <circle cx="12" cy="17" r="0.7" fill="currentColor" stroke="none" />
        </>
      );
    case 'bulb':
      return (
        <>
          <path d="M9 18h6M10 21h4" />
          <path d="M8.5 14.5a6 6 0 1 1 7 0c-.9.6-1.5 1.5-1.5 2.5h-4c0-1-.6-1.9-1.5-2.5Z" />
        </>
      );
    case 'trophy':
      return (
        <>
          <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
          <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" />
          <path d="M12 12v4M8 20h8M10 16h4v4h-4z" />
        </>
      );
  }
}

function Icon({
  name,
  x,
  y,
  size = 28,
}: {
  name: OnbIconName;
  x: number;
  y: number;
  size?: number;
}) {
  return (
    <g
      className="onb-icon"
      transform={`translate(${x} ${y}) scale(${size / 24})`}
      aria-hidden="true"
    >
      <IconPaths name={name} />
    </g>
  );
}

function DesktopStepCard({
  step,
  x,
  y,
  width,
  height,
  topHeight,
  index,
}: {
  step: StepSpec;
  x: number;
  y: number;
  width: number;
  height: number;
  topHeight: number;
  index: number;
}) {
  const labelY = topHeight + 24;
  const barY = topHeight + 34;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="onb-step-card" style={{ '--onb-i': index } as CSSProperties}>
        <rect className="onb-card-base" width={width} height={height} rx={16} />
        <path
          className="onb-card-top"
          style={{ fill: `var(--onb-${step.tone})` }}
          d={`M16 0H${width - 16}Q${width} 0 ${width} 16V${topHeight}H0V16Q0 0 16 0Z`}
        />
        <rect className="onb-number-badge" x={8} y={7} width={32} height={20} rx={6} />
        <text className="onb-number" x={24} y={21.5} textAnchor="middle">
          {step.number}
        </text>
        <Icon name={step.icon} x={width / 2 - 13.5} y={topHeight / 2 - 13.5} size={27} />
        <text
          className="onb-label"
          x={width / 2}
          y={labelY}
          textAnchor="middle"
          style={{ fontSize: step.desktopLabelSize }}
        >
          {step.label}
        </text>
        <rect
          className="onb-progress-track"
          x={10}
          y={barY}
          width={width - 20}
          height={9}
          rx={4.5}
        />
        <rect
          className="onb-progress-fill"
          x={11.5}
          y={barY + 1.5}
          width={(width - 23) * step.progress}
          height={6}
          rx={3}
          style={{ fill: `var(--onb-bar-${step.bar})` }}
        />
      </g>
    </g>
  );
}

function MobileStepCard({
  step,
  x,
  y,
  width,
  height,
  index,
}: {
  step: StepSpec;
  x: number;
  y: number;
  width: number;
  height: number;
  index: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="onb-step-card" style={{ '--onb-i': index } as CSSProperties}>
        <rect
          className="onb-card-base"
          width={width}
          height={height}
          rx={14}
          style={{ fill: `var(--onb-${step.tone})` }}
        />
        <rect
          className="onb-number-badge"
          x={10}
          y={(height - 30) / 2}
          width={36}
          height={30}
          rx={7}
        />
        <text
          className="onb-number onb-number--mobile"
          x={28}
          y={height / 2 + 6}
          textAnchor="middle"
        >
          {step.number}
        </text>
        <text
          className="onb-label onb-label--mobile"
          x={56}
          y={height / 2 - 4}
          style={{ fontSize: step.mobileLabelSize }}
        >
          {step.label}
        </text>
        <Icon name={step.icon} x={width - 46} y={(height - 28) / 2} size={28} />
        <rect
          className="onb-progress-track"
          x={56}
          y={height / 2 + 8}
          width={width - 106}
          height={8}
          rx={4}
        />
        <rect
          className="onb-progress-fill"
          x={57.5}
          y={height / 2 + 9.5}
          width={(width - 109) * step.progress}
          height={5}
          rx={2.5}
          style={{ fill: `var(--onb-bar-${step.bar})` }}
        />
      </g>
    </g>
  );
}

function arrowHead(x: number, y: number, angle: number, size = 10): string {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const length = size * 1.2;
  const half = size * 0.65;
  const baseX = x - cos * length;
  const baseY = y - sin * length;
  return [
    `${x},${y}`,
    `${baseX - sin * half},${baseY + cos * half}`,
    `${baseX + sin * half},${baseY - cos * half}`,
  ].join(' ');
}

function Arrow({
  d,
  endX,
  endY,
  angle,
  dashed = false,
  index = 0,
  headSize = 10,
}: {
  d: string;
  endX: number;
  endY: number;
  angle: number;
  dashed?: boolean;
  index?: number;
  headSize?: number;
}) {
  return (
    <g className="onb-arrow" style={{ '--onb-a': index } as CSSProperties}>
      <path className="onb-arrow-path" d={d} pathLength={100} />
      {dashed ? <path className="onb-arrow-gap" d={d} pathLength={100} /> : null}
      <polygon
        className="onb-arrow-head"
        points={arrowHead(endX, endY, angle, headSize)}
      />
    </g>
  );
}

function Sparkle({
  x,
  y,
  scale = 1,
  index = 0,
}: {
  x: number;
  y: number;
  scale?: number;
  index?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        className="onb-sparkle"
        style={{ '--onb-s': index } as CSSProperties}
        d="M0-10 2.7-2.7 10 0 2.7 2.7 0 10-2.7 2.7-10 0-2.7-2.7Z"
      />
    </g>
  );
}

function IllustrationPill({
  x,
  y,
  width,
  label,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="onb-pill">
        <rect className="onb-pill-bg" width={width} height={34} rx={17} />
        <text className="onb-pill-text" x={width / 2} y={22.5} textAnchor="middle">
          {label}
        </text>
      </g>
    </g>
  );
}

const COURSE_DESKTOP_POSITIONS = [
  { x: 28, y: 150 },
  { x: 222, y: 188 },
  { x: 418, y: 118 },
  { x: 634, y: 62 },
  { x: 812, y: 185 },
];

const COURSE_MOBILE_Y = [78, 166, 254, 342, 430];

export function CourseIllustration() {
  return (
    <>
      <svg
        className="onb-svg onb-svg--desktop"
        viewBox="0 0 1000 340"
        role="img"
        aria-label="Product Course path: Foundations, Discovery, Design, Validation, and Analytics"
      >
        <IllustrationPill x={28} y={24} width={206} label="MAIN COURSE PATH" />
        {COURSE_STEPS.map((step, index) => {
          const pos = COURSE_DESKTOP_POSITIONS[index];
          return (
            <DesktopStepCard
              key={step.number}
              step={step}
              x={pos.x}
              y={pos.y}
              width={158}
              height={120}
              topHeight={62}
              index={index}
            />
          );
        })}
        <Arrow
          d="M186 236C200 236 206 240 218 246"
          endX={218}
          endY={246}
          angle={20}
          index={0}
        />
        <Arrow
          d="M380 250C396 250 398 228 414 218"
          endX={414}
          endY={218}
          angle={-25}
          index={1}
        />
        <Arrow
          d="M576 140C600 115 607 100 630 112"
          endX={630}
          endY={112}
          angle={20}
          dashed
          index={2}
        />
        <Arrow
          d="M742 184C770 208 784 196 808 196"
          endX={808}
          endY={196}
          angle={0}
          index={3}
        />
        <Arrow
          d="M96 272C125 300 172 302 200 286S210 280 218 276"
          endX={218}
          endY={276}
          angle={-10}
          dashed
          index={4}
        />
        <Sparkle x={604} y={246} scale={1.05} index={0} />
        <Sparkle x={616} y={92} scale={0.8} index={1} />
        <Sparkle x={800} y={226} scale={0.75} index={2} />
        <Sparkle x={390} y={84} scale={0.65} index={3} />
        <Sparkle x={764} y={260} scale={0.6} index={4} />
      </svg>

      <svg
        className="onb-svg onb-svg--mobile"
        viewBox="0 0 560 520"
        role="img"
        aria-label="Product Course path: Foundations, Discovery, Design, Validation, and Analytics"
      >
        <IllustrationPill x={50} y={18} width={228} label="MAIN COURSE PATH" />
        {COURSE_STEPS.map((step, index) => (
          <MobileStepCard
            key={step.number}
            step={step}
            x={50}
            y={COURSE_MOBILE_Y[index]}
            width={460}
            height={62}
            index={index}
          />
        ))}
        <Arrow
          d="M280 142C292 148 268 156 280 163"
          endX={280}
          endY={164}
          angle={90}
          index={0}
          headSize={8}
        />
        <Arrow
          d="M280 230C292 236 268 244 280 251"
          endX={280}
          endY={252}
          angle={90}
          dashed
          index={1}
          headSize={8}
        />
        <Arrow
          d="M280 318C292 324 268 332 280 339"
          endX={280}
          endY={340}
          angle={90}
          index={2}
          headSize={8}
        />
        <Arrow
          d="M280 406C292 412 268 420 280 427"
          endX={280}
          endY={428}
          angle={90}
          dashed
          index={3}
          headSize={8}
        />
        <Sparkle x={538} y={88} scale={0.8} index={0} />
        <Sparkle x={530} y={226} scale={0.65} index={1} />
        <Sparkle x={538} y={360} scale={0.7} index={2} />
      </svg>
    </>
  );
}

const AI_DESKTOP_POSITIONS = [
  { x: 36, y: 154 },
  { x: 270, y: 88 },
  { x: 505, y: 154 },
  { x: 740, y: 88 },
];

const AI_MOBILE_Y = [76, 176, 276, 376];

export function AiHubIllustration() {
  return (
    <>
      <svg
        className="onb-svg onb-svg--desktop"
        viewBox="0 0 1000 340"
        role="img"
        aria-label="AI Knowledge Hub tracks: AI and machine learning foundations, LLMs and prompting, RAG and agents, and AI product strategy"
      >
        <IllustrationPill x={36} y={24} width={195} label="AI KNOWLEDGE HUB" />
        {AI_STEPS.map((step, index) => {
          const pos = AI_DESKTOP_POSITIONS[index];
          return (
            <DesktopStepCard
              key={step.number}
              step={step}
              x={pos.x}
              y={pos.y}
              width={185}
              height={120}
              topHeight={62}
              index={index}
            />
          );
        })}
        <Arrow
          d="M221 210C242 196 252 184 266 176"
          endX={266}
          endY={176}
          angle={-18}
          index={0}
        />
        <Arrow
          d="M455 188C475 202 488 192 501 184"
          endX={501}
          endY={184}
          angle={-12}
          dashed
          index={1}
        />
        <Arrow
          d="M690 210C710 196 722 182 736 176"
          endX={736}
          endY={176}
          angle={-18}
          index={2}
        />
        <Sparkle x={620} y={250} scale={0.95} index={0} />
        <Sparkle x={610} y={80} scale={0.75} index={1} />
        <Sparkle x={706} y={252} scale={0.65} index={2} />
        <Sparkle x={246} y={260} scale={0.7} index={3} />
      </svg>

      <svg
        className="onb-svg onb-svg--mobile"
        viewBox="0 0 560 520"
        role="img"
        aria-label="AI Knowledge Hub tracks: AI and machine learning foundations, LLMs and prompting, RAG and agents, and AI product strategy"
      >
        <IllustrationPill x={50} y={18} width={228} label="AI KNOWLEDGE HUB" />
        {AI_STEPS.map((step, index) => (
          <MobileStepCard
            key={step.number}
            step={step}
            x={50}
            y={AI_MOBILE_Y[index]}
            width={460}
            height={70}
            index={index}
          />
        ))}
        <Arrow
          d="M280 148C292 156 268 166 280 175"
          endX={280}
          endY={176}
          angle={90}
          index={0}
          headSize={8}
        />
        <Arrow
          d="M280 248C292 256 268 266 280 275"
          endX={280}
          endY={276}
          angle={90}
          dashed
          index={1}
          headSize={8}
        />
        <Arrow
          d="M280 348C292 356 268 366 280 375"
          endX={280}
          endY={376}
          angle={90}
          index={2}
          headSize={8}
        />
        <Sparkle x={538} y={100} scale={0.8} index={0} />
        <Sparkle x={528} y={240} scale={0.65} index={1} />
        <Sparkle x={538} y={390} scale={0.7} index={2} />
      </svg>
    </>
  );
}

const ARENA_DESKTOP_POSITIONS = [
  { x: 64, y: 150 },
  { x: 388, y: 76 },
  { x: 712, y: 150 },
];

const ARENA_MOBILE_Y = [100, 230, 360];

export function ArenaIllustration() {
  return (
    <>
      <svg
        className="onb-svg onb-svg--desktop"
        viewBox="0 0 1000 340"
        role="img"
        aria-label="Quiz Arena active recall loop: a real product management dilemma, an instant key insight, and mastery with streaks"
      >
        <IllustrationPill x={64} y={24} width={230} label="131 SCENARIO DRILLS" />
        {ARENA_STEPS.map((step, index) => {
          const pos = ARENA_DESKTOP_POSITIONS[index];
          return (
            <DesktopStepCard
              key={step.number}
              step={step}
              x={pos.x}
              y={pos.y}
              width={225}
              height={126}
              topHeight={66}
              index={index}
            />
          );
        })}
        <Arrow
          d="M289 210C320 198 340 178 384 172"
          endX={384}
          endY={172}
          angle={-10}
          index={0}
        />
        <Arrow
          d="M613 170C650 170 670 190 708 200"
          endX={708}
          endY={200}
          angle={15}
          index={1}
        />
        <Arrow
          d="M760 276C680 326 480 330 320 318C160 306 30 278 30 220C30 190 42 182 58 182"
          endX={60}
          endY={182}
          angle={0}
          dashed
          index={2}
        />
        <Sparkle x={350} y={250} scale={0.85} index={0} />
        <Sparkle x={610} y={90} scale={0.75} index={1} />
        <Sparkle x={864} y={262} scale={0.7} index={2} />
        <Sparkle x={250} y={108} scale={0.65} index={3} />
      </svg>

      <svg
        className="onb-svg onb-svg--mobile"
        viewBox="0 0 560 520"
        role="img"
        aria-label="Quiz Arena active recall loop: a real product management dilemma, an instant key insight, and mastery with streaks"
      >
        <IllustrationPill x={100} y={18} width={246} label="131 SCENARIO DRILLS" />
        {ARENA_STEPS.map((step, index) => (
          <MobileStepCard
            key={step.number}
            step={step}
            x={100}
            y={ARENA_MOBILE_Y[index]}
            width={380}
            height={82}
            index={index}
          />
        ))}
        <Arrow
          d="M290 184C304 198 276 212 290 226"
          endX={290}
          endY={230}
          angle={90}
          index={0}
          headSize={8}
        />
        <Arrow
          d="M290 314C304 328 276 342 290 356"
          endX={290}
          endY={360}
          angle={90}
          index={1}
          headSize={8}
        />
        <Arrow
          d="M220 442C170 482 110 486 70 460C50 446 44 424 44 390L44 160C44 138 58 128 92 128"
          endX={92}
          endY={128}
          angle={0}
          dashed
          index={2}
          headSize={8}
        />
        <Sparkle x={528} y={116} scale={0.8} index={0} />
        <Sparkle x={530} y={282} scale={0.65} index={1} />
        <Sparkle x={540} y={394} scale={0.7} index={2} />
      </svg>
    </>
  );
}
