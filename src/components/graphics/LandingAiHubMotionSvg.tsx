export function LandingAiHubMotionSvg() {
  return (
    <div className="landing-ai-motion-frame" aria-label="Animated overview of the 5-track sequential AI Knowledge Hub">
      <svg
        viewBox="0 0 920 260"
        className="landing-ai-motion-svg"
        role="img"
        aria-label="Sequential motion flow across Track 1 Foundations, Track 2 RAG & Memory, Track 3 MCP & Skills, Track 4 Multi-Agent Teams, and Track 5 Enterprise Stack"
      >
        <defs>
          <marker
            id="ai-motion-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--p5-main)" />
          </marker>
        </defs>

        {/* Top Header Ribbon inside Graph-Paper Canvas */}
        <g>
          <rect
            x="24"
            y="18"
            width="238"
            height="28"
            rx="14"
            fill="var(--p5-tint)"
            stroke="var(--color-ink-border)"
            strokeWidth="2"
          />
          <circle cx="42" cy="32" r="5" fill="var(--p5-main)" className="ai-motion-pulse" />
          <text
            x="55"
            y="36"
            fontSize="11.5"
            fontWeight="700"
            fill="var(--p5-ink)"
            fontFamily="var(--font-mono)"
          >
            30 COURSES · STEP-BY-STEP
          </text>

          <rect
            x="694"
            y="18"
            width="202"
            height="28"
            rx="14"
            fill="var(--slab-lime-bg)"
            stroke="var(--color-ink-border)"
            strokeWidth="2"
          />
          <text
            x="795"
            y="36"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="var(--p1-ink)"
            fontFamily="var(--font-mono)"
          >
            COURSE 01 FREE · +75 XP
          </text>
        </g>

        {/* Animated Dashed Sequence Rails Connecting All 5 Tracks */}
        <path
          d="M 110 135 L 810 135"
          fill="none"
          stroke="var(--p5-main)"
          strokeWidth="3"
          strokeDasharray="8 6"
          className="ai-motion-rail"
        />

        {/* Traveling Glowing Data Packets Along Track Sequence */}
        <circle r="6" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="2" className="ai-motion-packet">
          <animateMotion dur="5.5s" repeatCount="indefinite" path="M 110 135 L 810 135" />
        </circle>
        <circle r="5" fill="var(--note-lime)" stroke="var(--color-ink-border)" strokeWidth="1.8" className="ai-motion-packet">
          <animateMotion dur="5.5s" begin="2.75s" repeatCount="indefinite" path="M 110 135 L 810 135" />
        </circle>

        {/* 5 Animated Track Nodes */}
        {[
          {
            x: 28,
            num: 'T1',
            title: 'ML & Models',
            sub: '01–06 · Free C01',
            fill: 'var(--slab-lime-bg)',
            badgeFill: 'var(--note-lime)',
            delay: '0s',
          },
          {
            x: 204,
            num: 'T2',
            title: 'RAG & Memory',
            sub: '07–12 · CoALA',
            fill: 'var(--slab-sky-bg)',
            badgeFill: 'var(--p2-tint)',
            delay: '0.4s',
          },
          {
            x: 380,
            num: 'T3',
            title: 'MCP & Skills',
            sub: '13–18 · USB-C',
            fill: 'var(--p5-tint-soft)',
            badgeFill: 'var(--p5-tint)',
            delay: '0.8s',
          },
          {
            x: 556,
            num: 'T4',
            title: 'Multi-Agent',
            sub: '19–24 · ReAct',
            fill: 'var(--slab-gold-bg)',
            badgeFill: 'var(--note-yellow)',
            delay: '1.2s',
          },
          {
            x: 732,
            num: 'T5',
            title: 'Enterprise AI',
            sub: '25–30 · HITL/MaaS',
            fill: 'var(--p3-tint-soft)',
            badgeFill: 'var(--p3-tint)',
            delay: '1.6s',
          },
        ].map((node, idx) => (
          <g key={node.num} className="ai-motion-card-float" style={{ animationDelay: node.delay }}>
            {/* Hard sticker shadow */}
            <rect
              x={node.x + 4}
              y="76"
              width="156"
              height="118"
              rx="14"
              fill="var(--color-ink-border)"
              opacity="0.92"
            />
            {/* Card paper surface */}
            <rect
              x={node.x}
              y="72"
              width="156"
              height="118"
              rx="14"
              fill="var(--color-surface)"
              stroke="var(--color-ink-border)"
              strokeWidth="2.2"
            />
            {/* Colored header strip */}
            <rect
              x={node.x}
              y="72"
              width="156"
              height="32"
              rx="12"
              fill={node.fill}
              stroke="var(--color-ink-border)"
              strokeWidth="2"
            />
            <rect
              x={node.x + 10}
              y="79"
              width="32"
              height="18"
              rx="9"
              fill={node.badgeFill}
              stroke="var(--color-ink-border)"
              strokeWidth="1.5"
            />
            <text
              x={node.x + 26}
              y="91.5"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="var(--color-ink-on-sticker)"
              fontFamily="var(--font-mono)"
            >
              {node.num}
            </text>

            {/* Mini animated icon per track */}
            {idx === 0 && (
              <g>
                <circle cx={node.x + 132} cy="88" r="8" fill="none" stroke="var(--p1-main)" strokeWidth="1.8" />
                <circle cx={node.x + 132} cy="88" r="3.5" fill="var(--p1-main)" className="ai-motion-pulse" />
              </g>
            )}
            {idx === 1 && (
              <g>
                <rect x={node.x + 122} y="82" width="18" height="12" rx="3" fill="var(--color-surface)" stroke="var(--p2-main)" strokeWidth="1.6" />
                <line x1={node.x + 125} y1="88" x2={node.x + 137} y2="88" stroke="var(--p2-main)" strokeWidth="2" className="ai-motion-pulse" />
              </g>
            )}
            {idx === 2 && (
              <g>
                <path d={`M ${node.x + 122} 88 H ${node.x + 140}`} stroke="var(--p5-main)" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx={node.x + 126} cy="88" r="3" fill="var(--p5-main)" />
                <circle cx={node.x + 137} cy="88" r="3" fill="var(--note-yellow)" stroke="var(--color-ink-border)" strokeWidth="1.2" />
              </g>
            )}
            {idx === 3 && (
              <g>
                <circle cx={node.x + 131} cy="84" r="3" fill="var(--p4-main)" />
                <circle cx={node.x + 125} cy="92" r="2.6" fill="var(--p5-main)" />
                <circle cx={node.x + 137} cy="92" r="2.6" fill="var(--p1-main)" />
              </g>
            )}
            {idx === 4 && (
              <g>
                <path
                  d={`M ${node.x + 131} 80 L ${node.x + 139} 83 V 89 C ${node.x + 139} 93, ${node.x + 135} 95, ${node.x + 131} 96 C ${node.x + 127} 95, ${node.x + 123} 93, ${node.x + 123} 89 V 83 Z`}
                  fill="var(--p3-tint)"
                  stroke="var(--color-ink-border)"
                  strokeWidth="1.5"
                />
              </g>
            )}

            {/* Track Title & Sub */}
            <text
              x={node.x + 12}
              y="126"
              fontSize="16"
              fontWeight="400"
              fill="var(--color-ink)"
              fontFamily="var(--font-display)"
            >
              {node.title}
            </text>
            <text
              x={node.x + 12}
              y="144"
              fontSize="10.5"
              fontWeight="700"
              fill="var(--color-ink-secondary)"
              fontFamily="var(--font-mono)"
            >
              {node.sub}
            </text>

            {/* Bottom 5-Q Gate Progress Pill */}
            <rect
              x={node.x + 12}
              y="158"
              width="132"
              height="20"
              rx="6"
              fill={node.fill}
              stroke="var(--color-border-card)"
              strokeWidth="1.3"
            />
            <text
              x={node.x + 78}
              y="171.5"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="var(--color-ink)"
              fontFamily="var(--font-mono)"
            >
              {idx === 0 ? '✓ FREE PREVIEW' : '5-Q GATE → UNLOCK'}
            </text>
          </g>
        ))}

        {/* Bottom Caption Strip */}
        <g>
          <rect
            x="230"
            y="214"
            width="460"
            height="28"
            rx="14"
            fill="var(--note-cream)"
            stroke="var(--color-ink-border)"
            strokeWidth="1.8"
          />
          <text
            x="460"
            y="232"
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill="var(--color-ink)"
            fontFamily="var(--font-mono)"
          >
            Visual Diagram → 5-Question Gate (4/5) → Unlock Next Course + XP
          </text>
        </g>
      </svg>
    </div>
  );
}
