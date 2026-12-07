import type { AiDiagramKind } from '../../types/aiHub';

interface AiCourseCardThumbSvgProps {
  kind: AiDiagramKind;
  courseNumber: number;
  state: 'free-preview' | 'unlocked' | 'completed' | 'sequential-locked' | 'pro-locked';
}

export function AiCourseCardThumbSvg({ kind, courseNumber, state }: AiCourseCardThumbSvgProps) {
  const isMuted = state === 'sequential-locked';
  const primaryFill =
    state === 'completed'
      ? 'var(--p1-tint)'
      : state === 'unlocked' || state === 'free-preview'
        ? 'var(--p5-tint)'
        : 'var(--p5-tint-soft)';
  const accentFill =
    state === 'completed'
      ? 'var(--note-lime)'
      : state === 'unlocked' || state === 'free-preview'
        ? 'var(--note-yellow)'
        : 'var(--slab-sky-bg)';
  const stroke = isMuted ? 'var(--color-ink-muted)' : 'var(--color-ink-border)';
  const mainAccent = state === 'completed' ? 'var(--p1-main)' : 'var(--p5-main)';

  return (
    <svg
      viewBox="0 0 280 76"
      className="ai-card-thumb-svg"
      role="img"
      aria-label={`Visual schematic for AI Course ${courseNumber}`}
    >
      {kind === 'nested-hierarchy' && (
        <g>
          <rect x="24" y="10" width="232" height="56" rx="12" fill={primaryFill} stroke={stroke} strokeWidth="2" />
          <rect x="46" y="18" width="188" height="40" rx="10" fill="var(--slab-sky-bg)" stroke={stroke} strokeWidth="1.8" />
          <rect x="74" y="26" width="132" height="24" rx="8" fill={accentFill} stroke={stroke} strokeWidth="1.8" />
          <circle cx="96" cy="38" r="5" fill={mainAccent} stroke={stroke} strokeWidth="1.5" />
          <line x1="108" y1="38" x2="188" y2="38" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 4" />
        </g>
      )}

      {kind === 'pipeline-flow' && (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const x = 16 + i * 66;
            const fill = i === 0 ? primaryFill : i === 3 ? accentFill : 'var(--color-surface)';
            return (
              <g key={i}>
                <rect x={x} y="20" width="48" height="36" rx="8" fill={fill} stroke={stroke} strokeWidth="2" />
                <line x1={x + 9} y1="33" x2={x + 39} y2="33" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
                <line x1={x + 9} y1="43" x2={x + 29} y2="43" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
                {i < 3 && (
                  <path
                    d={`M ${x + 50} 38 L ${x + 62} 38 M ${x + 58} 34 L ${x + 62} 38 L ${x + 58} 42`}
                    fill="none"
                    stroke={mainAccent}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            );
          })}
        </g>
      )}

      {kind === 'comparison-matrix' && (
        <g>
          <rect x="20" y="12" width="108" height="52" rx="9" fill={primaryFill} stroke={stroke} strokeWidth="2" />
          <rect x="152" y="12" width="108" height="52" rx="9" fill={accentFill} stroke={stroke} strokeWidth="2" />
          <circle cx="140" cy="38" r="12" fill="var(--color-surface)" stroke={stroke} strokeWidth="2" />
          <text x="140" y="42" textAnchor="middle" fontSize="9" fontWeight="800" fill={stroke} fontFamily="var(--font-mono)">
            VS
          </text>
          <line x1="34" y1="28" x2="112" y2="28" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="34" y1="40" x2="96" y2="40" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <line x1="34" y1="50" x2="104" y2="50" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <line x1="166" y1="28" x2="244" y2="28" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="166" y1="40" x2="228" y2="40" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          <line x1="166" y1="50" x2="236" y2="50" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </g>
      )}

      {kind === 'hub-spoke' && (
        <g>
          {[
            [48, 20],
            [48, 56],
            [232, 20],
            [232, 56],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1="140" y1="38" x2={cx} y2={cy} stroke={mainAccent} strokeWidth="2" strokeDasharray="4 3" />
              <rect
                x={cx - 24}
                y={cy - 11}
                width="48"
                height="22"
                rx="6"
                fill={idx % 2 === 0 ? primaryFill : 'var(--color-surface)'}
                stroke={stroke}
                strokeWidth="1.8"
              />
            </g>
          ))}
          <rect x="108" y="21" width="64" height="34" rx="10" fill={accentFill} stroke={stroke} strokeWidth="2.2" />
          <circle cx="140" cy="38" r="6" fill={mainAccent} stroke={stroke} strokeWidth="1.6" />
        </g>
      )}

      {kind === 'layered-stack' && (
        <g>
          <rect x="44" y="10" width="192" height="15" rx="5" fill={accentFill} stroke={stroke} strokeWidth="1.9" />
          <rect x="34" y="31" width="212" height="15" rx="5" fill={primaryFill} stroke={stroke} strokeWidth="1.9" />
          <rect x="24" y="52" width="232" height="15" rx="5" fill="var(--slab-sky-bg)" stroke={stroke} strokeWidth="1.9" />
          <circle cx="58" cy="17.5" r="2.8" fill={mainAccent} />
          <circle cx="48" cy="38.5" r="2.8" fill={mainAccent} />
          <circle cx="38" cy="59.5" r="2.8" fill={mainAccent} />
        </g>
      )}

      {kind === 'loop-decision' && (
        <g>
          <path
            d="M 68 38 C 68 18, 212 18, 212 38 C 212 58, 68 58, 68 38 Z"
            fill="none"
            stroke={mainAccent}
            strokeWidth="2.2"
            strokeDasharray="6 4"
          />
          <rect x="36" y="25" width="56" height="26" rx="8" fill={primaryFill} stroke={stroke} strokeWidth="2" />
          <rect x="112" y="12" width="56" height="22" rx="7" fill={accentFill} stroke={stroke} strokeWidth="2" />
          <rect x="188" y="25" width="56" height="26" rx="8" fill="var(--slab-sky-bg)" stroke={stroke} strokeWidth="2" />
          <rect x="112" y="44" width="56" height="22" rx="7" fill="var(--color-surface)" stroke={stroke} strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}
