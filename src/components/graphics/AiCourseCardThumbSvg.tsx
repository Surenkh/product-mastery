import type { AiDiagramKind } from '../../types/aiHub';

interface AiCourseCardThumbSvgProps {
  kind: AiDiagramKind;
  courseNumber: number;
  state: 'free-preview' | 'unlocked' | 'completed' | 'sequential-locked' | 'pro-locked';
}

export function AiCourseCardThumbSvg({ courseNumber, state }: AiCourseCardThumbSvgProps) {
  const isMuted = state === 'sequential-locked';
  const fillA =
    state === 'completed'
      ? 'var(--p1-tint)'
      : state === 'unlocked' || state === 'free-preview'
        ? 'var(--p5-tint)'
        : 'var(--p5-tint-soft)';
  const fillB =
    state === 'completed'
      ? 'var(--note-lime)'
      : state === 'unlocked' || state === 'free-preview'
        ? 'var(--note-yellow)'
        : 'var(--slab-sky-bg)';
  const fillC = 'var(--slab-gold-bg)';
  const fillSky = 'var(--slab-sky-bg)';
  const surface = 'var(--color-surface)';
  const stroke = isMuted ? 'var(--color-ink-muted)' : 'var(--color-ink-border)';
  const ink = isMuted ? 'var(--color-ink-muted)' : 'var(--color-ink)';
  const inkOnSticker = 'var(--color-ink-on-sticker)';
  const accent = state === 'completed' ? 'var(--p1-main)' : 'var(--p5-main)';
  const mono = 'var(--font-mono)';

  function renderCourseArt() {
    switch (courseNumber) {
      case 1: // ML, AI & Deep Learning — nested concentric rings AI ⊃ ML ⊃ DL
        return (
          <g>
            <rect x="26" y="6" width="228" height="52" rx="14" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <text x="42" y="21" fontSize="8.5" fontWeight="800" fill={ink} fontFamily={mono}>AI</text>
            <rect x="64" y="13" width="174" height="38" rx="11" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
            <text x="77" y="27" fontSize="8.5" fontWeight="800" fill={ink} fontFamily={mono}>ML</text>
            <rect x="108" y="20" width="114" height="24" rx="8" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <circle cx="124" cy="32" r="4" fill={accent} stroke={stroke} strokeWidth="1.3" />
            <text x="136" y="35" fontSize="8.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>DEEP LEARNING</text>
          </g>
        );

      case 2: // Predictive vs Generative AI — Forecast trendline vs Spark token stream
        return (
          <g>
            <rect x="18" y="8" width="110" height="48" rx="8" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <text x="27" y="20" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>PREDICTIVE</text>
            <path d="M 28 46 L 52 38 L 76 41 L 100 28 L 116 24" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="116" cy="24" r="3" fill={fillB} stroke={stroke} strokeWidth="1.4" />
            <circle cx="140" cy="32" r="10" fill={surface} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>VS</text>
            <rect x="152" y="8" width="110" height="48" rx="8" fill={fillB} stroke={stroke} strokeWidth="1.8" />
            <text x="162" y="20" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>GENERATIVE</text>
            <rect x="162" y="27" width="24" height="10" rx="3" fill={surface} stroke={stroke} strokeWidth="1.3" />
            <rect x="191" y="27" width="32" height="10" rx="3" fill={surface} stroke={stroke} strokeWidth="1.3" />
            <rect x="228" y="27" width="22" height="10" rx="3" fill={fillA} stroke={stroke} strokeWidth="1.3" />
            <line x1="162" y1="45" x2="238" y2="45" stroke={stroke} strokeWidth="1.8" strokeDasharray="4 3" strokeLinecap="round" />
          </g>
        );

      case 3: // Inside a Neuron — x1,x2,x3 -> weights -> Σ -> ReLU
        return (
          <g>
            {[14, 32, 50].map((cy, idx) => (
              <g key={cy}>
                <line x1="48" y1={cy} x2="122" y2="32" stroke={accent} strokeWidth="1.8" />
                <circle cx="38" cy={cy} r="8" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
                <text x="38" y={cy + 3} textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>
                  x{idx + 1}
                </text>
              </g>
            ))}
            <circle cx="136" cy="32" r="15" fill={fillB} stroke={stroke} strokeWidth="1.8" />
            <text x="136" y="36" textAnchor="middle" fontSize="13" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>Σ</text>
            <line x1="151" y1="32" x2="180" y2="32" stroke={stroke} strokeWidth="1.8" />
            <rect x="182" y="13" width="76" height="38" rx="8" fill={surface} stroke={stroke} strokeWidth="1.8" />
            <path d="M 192 42 L 216 42 L 244 20" fill="none" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="234" y="45" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>ReLU</text>
          </g>
        );

      case 4: // Synthetic Data Generation — Doc -> Seed Q&A -> LLM -> Judge ✓
        return (
          <g>
            <rect x="16" y="14" width="44" height="36" rx="6" fill={fillSky} stroke={stroke} strokeWidth="1.7" />
            <line x1="24" y1="26" x2="50" y2="26" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
            <line x1="24" y1="34" x2="46" y2="34" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
            <text x="38" y="45" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>DOC</text>
            <path d="M 64 32 L 78 32" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <rect x="82" y="14" width="52" height="36" rx="6" fill={fillA} stroke={stroke} strokeWidth="1.7" />
            <text x="108" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>Q &amp; A</text>
            <path d="M 138 32 L 152 32" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <rect x="156" y="14" width="46" height="36" rx="6" fill={fillB} stroke={stroke} strokeWidth="1.7" />
            <text x="179" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>SDG</text>
            <path d="M 206 32 L 220 32" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <circle cx="242" cy="32" r="16" fill="var(--slab-lime-bg)" stroke={stroke} strokeWidth="1.8" />
            <path d="M 235 32 L 240 37 L 250 26" fill="none" stroke="var(--p1-main)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );

      case 5: // NeuroSymbolic AI — Neural mesh + Symbolic logic rules
        return (
          <g>
            <rect x="20" y="10" width="96" height="44" rx="8" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <circle cx="42" cy="24" r="4" fill={accent} />
            <circle cx="42" cy="40" r="4" fill={accent} />
            <circle cx="70" cy="32" r="4.5" fill={fillB} stroke={stroke} strokeWidth="1.2" />
            <circle cx="96" cy="24" r="4" fill={accent} />
            <circle cx="96" cy="40" r="4" fill={accent} />
            <line x1="46" y1="24" x2="66" y2="32" stroke={stroke} strokeWidth="1.4" />
            <line x1="46" y1="40" x2="66" y2="32" stroke={stroke} strokeWidth="1.4" />
            <line x1="74" y1="32" x2="92" y2="24" stroke={stroke} strokeWidth="1.4" />
            <line x1="74" y1="32" x2="92" y2="40" stroke={stroke} strokeWidth="1.4" />
            <circle cx="140" cy="32" r="10" fill={fillB} stroke={stroke} strokeWidth="1.7" />
            <text x="140" y="36" textAnchor="middle" fontSize="12" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>+</text>
            <rect x="164" y="10" width="96" height="44" rx="8" fill={fillSky} stroke={stroke} strokeWidth="1.8" />
            <text x="212" y="27" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>IF A ∧ B</text>
            <line x1="178" y1="33" x2="246" y2="33" stroke={stroke} strokeWidth="1.4" strokeDasharray="3 2" />
            <text x="212" y="45" textAnchor="middle" fontSize="8" fontWeight="800" fill={accent} fontFamily={mono}>THEN RULE</text>
          </g>
        );

      case 6: // Calibrated Decision Engines — Confidence bars + fast decision dial
        return (
          <g>
            <rect x="20" y="10" width="136" height="44" rx="8" fill={surface} stroke={stroke} strokeWidth="1.8" />
            <text x="30" y="23" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>P=0.92</text>
            <rect x="66" y="16" width="78" height="8" rx="4" fill={fillB} stroke={stroke} strokeWidth="1.2" />
            <text x="30" y="36" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>P=0.61</text>
            <rect x="66" y="29" width="50" height="8" rx="4" fill={fillA} stroke={stroke} strokeWidth="1.2" />
            <text x="30" y="49" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>P=0.14</text>
            <rect x="66" y="42" width="18" height="8" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.2" />
            <path d="M 162 32 L 182 32" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            <rect x="188" y="12" width="72" height="40" rx="10" fill={fillC} stroke={stroke} strokeWidth="1.8" />
            <path d="M 204 40 A 20 20 0 0 1 244 40" fill="none" stroke={stroke} strokeWidth="2" />
            <line x1="224" y1="40" x2="236" y2="24" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="224" cy="40" r="3" fill={stroke} />
          </g>
        );

      case 7: // AI Agents vs LLMs — Single prompt bubble vs Goal+Tools Agent
        return (
          <g>
            <rect x="20" y="14" width="94" height="36" rx="8" fill={surface} stroke={stroke} strokeWidth="1.7" />
            <text x="67" y="29" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>LLM</text>
            <text x="67" y="41" textAnchor="middle" fontSize="7" fontWeight="700" fill={ink} opacity="0.75" fontFamily={mono}>In → Out</text>
            <path d="M 122 32 L 142 32" stroke={accent} strokeWidth="2" strokeDasharray="3 3" />
            <rect x="148" y="8" width="112" height="48" rx="9" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <text x="204" y="21" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>AI AGENT</text>
            <rect x="158" y="28" width="28" height="19" rx="4" fill={fillB} stroke={stroke} strokeWidth="1.3" />
            <text x="172" y="40" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>MEM</text>
            <rect x="190" y="28" width="28" height="19" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.3" />
            <text x="204" y="40" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>PLAN</text>
            <rect x="222" y="28" width="28" height="19" rx="4" fill={surface} stroke={stroke} strokeWidth="1.3" />
            <text x="236" y="40" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>ACT</text>
          </g>
        );

      case 8: // RAG vs Long Context — Vector DB search vs 1M Window
        return (
          <g>
            <rect x="20" y="10" width="106" height="44" rx="8" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <ellipse cx="48" cy="22" rx="16" ry="5" fill={fillSky} stroke={stroke} strokeWidth="1.5" />
            <path d="M 32 22 L 32 42 A 16 5 0 0 0 64 42 L 64 22" fill={fillSky} stroke={stroke} strokeWidth="1.5" />
            <circle cx="96" cy="30" r="10" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <line x1="103" y1="37" x2="112" y2="45" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
            <text x="140" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={accent} fontFamily={mono}>VS</text>
            <rect x="154" y="10" width="106" height="44" rx="8" fill={surface} stroke={stroke} strokeWidth="1.8" />
            <text x="207" y="24" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>1M CONTEXT</text>
            <rect x="164" y="31" width="86" height="13" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.4" />
            <rect x="202" y="31" width="10" height="13" fill={fillB} stroke={stroke} strokeWidth="1.2" />
          </g>
        );

      case 9: // Multimodal RAG — Text + Img + Audio -> Shared Vector Space
        return (
          <g>
            <rect x="20" y="8" width="54" height="13" rx="4" fill={fillA} stroke={stroke} strokeWidth="1.4" />
            <text x="47" y="17.5" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>TEXT</text>
            <rect x="20" y="25.5" width="54" height="13" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.4" />
            <text x="47" y="35" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>IMAGE</text>
            <rect x="20" y="43" width="54" height="13" rx="4" fill={fillB} stroke={stroke} strokeWidth="1.4" />
            <text x="47" y="52.5" textAnchor="middle" fontSize="7" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>AUDIO</text>
            <path d="M 78 14 L 122 32 M 78 32 L 122 32 M 78 50 L 122 32" stroke={accent} strokeWidth="1.7" />
            <rect x="126" y="10" width="132" height="44" rx="10" fill={surface} stroke={stroke} strokeWidth="1.8" />
            <circle cx="156" cy="26" r="4" fill={accent} />
            <circle cx="170" cy="36" r="4" fill={fillB} stroke={stroke} strokeWidth="1.2" />
            <circle cx="184" cy="24" r="4" fill="var(--p1-main)" />
            <circle cx="220" cy="32" r="12" fill={fillA} stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="220" y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>VEC</text>
          </g>
        );

      case 10: // CoALA 4 Types of Agent Memory — 2x2 quadrants around core
        return (
          <g>
            <rect x="24" y="8" width="96" height="21" rx="6" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <text x="72" y="21.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>WORKING</text>
            <rect x="160" y="8" width="96" height="21" rx="6" fill={fillA} stroke={stroke} strokeWidth="1.6" />
            <text x="208" y="21.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>SEMANTIC</text>
            <rect x="24" y="35" width="96" height="21" rx="6" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
            <text x="72" y="48.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>PROCEDURAL</text>
            <rect x="160" y="35" width="96" height="21" rx="6" fill={fillC} stroke={stroke} strokeWidth="1.6" />
            <text x="208" y="48.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>EPISODIC</text>
            <circle cx="140" cy="32" r="13" fill={surface} stroke={stroke} strokeWidth="2" />
            <text x="140" y="35" textAnchor="middle" fontSize="7" fontWeight="800" fill={accent} fontFamily={mono}>CoALA</text>
          </g>
        );

      case 11: // ADK vs RAG Stack — Action + Knowledge -> Hybrid
        return (
          <g>
            <rect x="20" y="12" width="70" height="40" rx="8" fill={fillB} stroke={stroke} strokeWidth="1.7" />
            <text x="55" y="30" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>ADK</text>
            <text x="55" y="42" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={inkOnSticker} fontFamily={mono}>ACTION</text>
            <rect x="104" y="12" width="70" height="40" rx="8" fill={fillSky} stroke={stroke} strokeWidth="1.7" />
            <text x="139" y="30" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={ink} fontFamily={mono}>RAG</text>
            <text x="139" y="42" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={ink} fontFamily={mono}>KNOWLEDGE</text>
            <path d="M 178 32 L 192 32" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <rect x="196" y="12" width="66" height="40" rx="8" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <text x="229" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>HYBRID</text>
          </g>
        );

      case 12: // Skills vs MCP vs RAG vs Memory — 4 lanes -> Context Router
        return (
          <g>
            {['SKILL', 'MCP', 'RAG', 'MEM'].map((lbl, i) => {
              const x = 16 + i * 64;
              const bg = i === 0 ? fillB : i === 1 ? fillA : i === 2 ? fillSky : fillC;
              const txt = i === 0 ? inkOnSticker : ink;
              return (
                <g key={lbl}>
                  <rect x={x} y="10" width="54" height="22" rx="6" fill={bg} stroke={stroke} strokeWidth="1.6" />
                  <text x={x + 27} y="24" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={txt} fontFamily={mono}>{lbl}</text>
                  <line x1={x + 27} y1="32" x2="140" y2="46" stroke={accent} strokeWidth="1.5" />
                </g>
              );
            })}
            <rect x="86" y="44" width="108" height="14" rx="5" fill={surface} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="54" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>CONTEXT ROUTER</text>
          </g>
        );

      case 13: // MCP vs API (USB-C Standard) — Universal plug -> 3 primitives
        return (
          <g>
            <rect x="18" y="18" width="60" height="28" rx="7" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <text x="48" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>AGENT</text>
            <line x1="78" y1="32" x2="106" y2="32" stroke={stroke} strokeWidth="2.4" />
            <rect x="106" y="18" width="58" height="28" rx="14" fill={fillB} stroke={stroke} strokeWidth="1.8" />
            <text x="135" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>USB-C</text>
            <path d="M 164 32 L 194 14 M 164 32 L 194 32 M 164 32 L 194 50" stroke={accent} strokeWidth="1.8" />
            <rect x="196" y="6" width="66" height="14" rx="4" fill={surface} stroke={stroke} strokeWidth="1.4" />
            <text x="229" y="16" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>TOOLS</text>
            <rect x="196" y="25" width="66" height="14" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.4" />
            <text x="229" y="35" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>RESOURCES</text>
            <rect x="196" y="44" width="66" height="14" rx="4" fill={fillC} stroke={stroke} strokeWidth="1.4" />
            <text x="229" y="54" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>PROMPTS</text>
          </g>
        );

      case 14: // AI Agent Skills (skill.md) — 3-tier progressive disclosure stack
        return (
          <g>
            <rect x="34" y="7" width="212" height="14" rx="4" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="17" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>1. YAML FRONT MATTER</text>
            <rect x="26" y="25" width="228" height="14" rx="4" fill={fillA} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>2. SKILL.MD INSTRUCTIONS</text>
            <rect x="18" y="43" width="244" height="14" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="53" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>3. SCRIPTS &amp; REFERENCE FILES</text>
          </g>
        );

      case 15: // MCP vs Skills — Live Data Bridge + Procedural Playbook
        return (
          <g>
            <rect x="20" y="10" width="96" height="44" rx="8" fill={fillSky} stroke={stroke} strokeWidth="1.7" />
            <text x="68" y="27" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={ink} fontFamily={mono}>MCP</text>
            <text x="68" y="41" textAnchor="middle" fontSize="7" fontWeight="700" fill={ink} fontFamily={mono}>LIVE TOOLS</text>
            <circle cx="140" cy="32" r="11" fill={fillB} stroke={stroke} strokeWidth="1.7" />
            <text x="140" y="35.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>+</text>
            <rect x="164" y="10" width="96" height="44" rx="8" fill={fillA} stroke={stroke} strokeWidth="1.7" />
            <text x="212" y="27" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={ink} fontFamily={mono}>SKILLS</text>
            <text x="212" y="41" textAnchor="middle" fontSize="7" fontWeight="700" fill={ink} fontFamily={mono}>HOW-TO DOC</text>
          </g>
        );

      case 16: // CLI vs MCP Token Tax — Compact CLI bar vs 55K MCP schema bar
        return (
          <g>
            <rect x="20" y="10" width="240" height="44" rx="8" fill={surface} stroke={stroke} strokeWidth="1.7" />
            <text x="32" y="26" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>CLI &gt;_</text>
            <rect x="86" y="17" width="28" height="11" rx="4" fill="var(--note-lime)" stroke={stroke} strokeWidth="1.3" />
            <text x="122" y="26" fontSize="7" fontWeight="800" fill="var(--p1-ink)" fontFamily={mono}>~0 TOK</text>
            <text x="32" y="44" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>MCP</text>
            <rect x="86" y="35" width="128" height="11" rx="4" fill={fillA} stroke={stroke} strokeWidth="1.3" />
            <text x="222" y="44" fontSize="7" fontWeight="800" fill={accent} fontFamily={mono}>55K</text>
          </g>
        );

      case 17: // Agentic Storage & Safety — File writes guarded by Sandbox shield
        return (
          <g>
            <rect x="20" y="16" width="56" height="32" rx="7" fill={fillA} stroke={stroke} strokeWidth="1.7" />
            <text x="48" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>AGENT</text>
            <line x1="76" y1="32" x2="108" y2="32" stroke={accent} strokeWidth="2" strokeDasharray="4 3" />
            <path d="M 140 10 L 166 18 L 166 35 C 166 46 154 53 140 56 C 126 53 114 46 114 35 L 114 18 Z" fill={fillB} stroke={stroke} strokeWidth="1.8" />
            <text x="140" y="36" textAnchor="middle" fontSize="7" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>SAFE</text>
            <line x1="168" y1="32" x2="196" y2="32" stroke={accent} strokeWidth="2" />
            <rect x="198" y="14" width="62" height="36" rx="6" fill={fillSky} stroke={stroke} strokeWidth="1.7" />
            <text x="229" y="31" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>DISK v2</text>
            <line x1="208" y1="40" x2="250" y2="40" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          </g>
        );

      case 18: // A2A Protocol — Two Agent Cards exchanging SSE stream
        return (
          <g>
            <rect x="20" y="10" width="76" height="44" rx="8" fill={fillA} stroke={stroke} strokeWidth="1.8" />
            <text x="58" y="26" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>AGENT A</text>
            <rect x="30" y="33" width="56" height="13" rx="3" fill={surface} stroke={stroke} strokeWidth="1.2" />
            <text x="58" y="42" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={ink} fontFamily={mono}>card.json</text>
            <path d="M 102 24 L 178 24" stroke={accent} strokeWidth="2" strokeLinecap="round" />
            <path d="M 178 40 L 102 40" stroke={stroke} strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" />
            <text x="140" y="19" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={accent} fontFamily={mono}>A2A / SSE</text>
            <rect x="184" y="10" width="76" height="44" rx="8" fill={fillB} stroke={stroke} strokeWidth="1.8" />
            <text x="222" y="26" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>AGENT B</text>
            <rect x="194" y="33" width="56" height="13" rx="3" fill={surface} stroke={stroke} strokeWidth="1.2" />
            <text x="222" y="42" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={ink} fontFamily={mono}>card.json</text>
          </g>
        );

      case 19: // AI Model vs Agentic Harness — Inner Brain wrapped in Harness frame
        return (
          <g>
            <rect x="24" y="6" width="232" height="52" rx="12" fill={fillA} stroke={stroke} strokeWidth="1.8" strokeDasharray="5 3" />
            <text x="38" y="19" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>AGENTIC HARNESS</text>
            <rect x="36" y="27" width="52" height="22" rx="5" fill={fillSky} stroke={stroke} strokeWidth="1.4" />
            <text x="62" y="41" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>TOOLS</text>
            <rect x="104" y="18" width="72" height="32" rx="9" fill={fillB} stroke={stroke} strokeWidth="1.8" />
            <text x="140" y="37" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>LLM CORE</text>
            <rect x="192" y="27" width="52" height="22" rx="5" fill={fillC} stroke={stroke} strokeWidth="1.4" />
            <text x="218" y="41" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>VERIFY</text>
          </g>
        );

      case 20: // ADK Autonomous Agents — Observe-Decide-Act loop + Kill Switch
        return (
          <g>
            <path d="M 48 32 C 48 12, 184 12, 184 32 C 184 52, 48 52, 48 32 Z" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="5 3" />
            <rect x="22" y="22" width="54" height="20" rx="6" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
            <text x="49" y="35" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>OBSERVE</text>
            <rect x="89" y="10" width="54" height="19" rx="6" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <text x="116" y="22.5" textAnchor="middle" fontSize="7" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>DECIDE</text>
            <rect x="156" y="22" width="44" height="20" rx="6" fill={fillA} stroke={stroke} strokeWidth="1.6" />
            <text x="178" y="35" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>ACT</text>
            <rect x="214" y="16" width="46" height="32" rx="8" fill="var(--slab-blush-bg)" stroke="var(--color-error)" strokeWidth="1.8" />
            <text x="237" y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="var(--color-error-ink)" fontFamily={mono}>STOP</text>
          </g>
        );

      case 21: // OpenClaw Hub & Spoke + ReAct Loop
        return (
          <g>
            {[[42, 16], [42, 48], [238, 16], [238, 48]].map(([cx, cy], i) => (
              <g key={i}>
                <line x1="140" y1="32" x2={cx} y2={cy} stroke={accent} strokeWidth="1.8" strokeDasharray="4 3" />
                <rect x={cx - 24} y={cy - 9} width="48" height="18" rx="5" fill={i % 2 === 0 ? fillSky : surface} stroke={stroke} strokeWidth="1.5" />
                <text x={cx} y={cy + 3} textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>
                  {['CLI', 'CHAT', 'SOUL', 'BOX'][i]}
                </text>
              </g>
            ))}
            <rect x="102" y="15" width="76" height="34" rx="10" fill={fillB} stroke={stroke} strokeWidth="1.9" />
            <text x="140" y="30" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>GATEWAY</text>
            <text x="140" y="41" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={inkOnSticker} fontFamily={mono}>ReAct</text>
          </g>
        );

      case 22: // A2A + MCP Together — Horizontal A2A + Vertical MCP
        return (
          <g>
            <rect x="34" y="8" width="74" height="20" rx="6" fill={fillA} stroke={stroke} strokeWidth="1.7" />
            <text x="71" y="21" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>AGENT 1</text>
            <line x1="108" y1="18" x2="172" y2="18" stroke={accent} strokeWidth="2.2" />
            <text x="140" y="14" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={accent} fontFamily={mono}>A2A ↔</text>
            <rect x="172" y="8" width="74" height="20" rx="6" fill={fillB} stroke={stroke} strokeWidth="1.7" />
            <text x="209" y="21" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>AGENT 2</text>
            <line x1="71" y1="28" x2="71" y2="42" stroke={stroke} strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="209" y1="28" x2="209" y2="42" stroke={stroke} strokeWidth="1.8" strokeDasharray="3 2" />
            <rect x="34" y="42" width="74" height="15" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.5" />
            <text x="71" y="52" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>MCP TOOLS</text>
            <rect x="172" y="42" width="74" height="15" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.5" />
            <text x="209" y="52" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>MCP DATA</text>
          </g>
        );

      case 23: // Team of AI Agents — Supervisor + 4 specialist roles
        return (
          <g>
            <rect x="96" y="6" width="88" height="19" rx="6" fill={fillB} stroke={stroke} strokeWidth="1.7" />
            <text x="140" y="18.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>SUPERVISOR</text>
            {['PLAN', 'DOER', 'TOOL', 'CRITIC'].map((role, i) => {
              const cx = 42 + i * 65;
              return (
                <g key={role}>
                  <line x1="140" y1="25" x2={cx} y2="39" stroke={accent} strokeWidth="1.5" />
                  <rect x={cx - 26} y="39" width="52" height="18" rx="5" fill={i % 2 === 0 ? fillA : fillSky} stroke={stroke} strokeWidth="1.5" />
                  <text x={cx} y="51" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>{role}</text>
                </g>
              );
            })}
          </g>
        );

      case 24: // Hierarchical AI Agents — 3-tier org pyramid
        return (
          <g>
            <rect x="108" y="6" width="64" height="14" rx="4" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="16" textAnchor="middle" fontSize="7" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>TIER 1</text>
            <line x1="140" y1="20" x2="88" y2="26" stroke={stroke} strokeWidth="1.4" />
            <line x1="140" y1="20" x2="192" y2="26" stroke={stroke} strokeWidth="1.4" />
            <rect x="54" y="26" width="68" height="13" rx="4" fill={fillA} stroke={stroke} strokeWidth="1.5" />
            <text x="88" y="35.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>LEAD A</text>
            <rect x="158" y="26" width="68" height="13" rx="4" fill={fillA} stroke={stroke} strokeWidth="1.5" />
            <text x="192" y="35.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fill={ink} fontFamily={mono}>LEAD B</text>
            {[44, 108, 172, 236].map((cx) => (
              <rect key={cx} x={cx - 22} y="45" width="44" height="12" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.4" />
            ))}
          </g>
        );

      case 25: // Spec-Driven Development vs Vibe Coding — Spec -> Gate ✓ -> Code
        return (
          <g>
            <rect x="18" y="14" width="66" height="36" rx="7" fill={fillB} stroke={stroke} strokeWidth="1.7" />
            <text x="51" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>SPEC.MD</text>
            <line x1="84" y1="32" x2="106" y2="32" stroke={accent} strokeWidth="2" />
            <rect x="108" y="14" width="64" height="36" rx="7" fill="var(--slab-lime-bg)" stroke="var(--p1-main)" strokeWidth="1.7" />
            <text x="140" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill="var(--p1-ink)" fontFamily={mono}>GATE ✓</text>
            <line x1="172" y1="32" x2="194" y2="32" stroke={accent} strokeWidth="2" />
            <rect x="196" y="14" width="66" height="36" rx="7" fill={fillA} stroke={stroke} strokeWidth="1.7" />
            <text x="229" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={ink} fontFamily={mono}>CODE</text>
          </g>
        );

      case 26: // 5 Concepts Coding with AI Agents — 5-pillar conductor bar
        return (
          <g>
            {['SPEC', 'LOOP', 'KV', 'BOX', 'CI'].map((lbl, i) => {
              const x = 18 + i * 50;
              return (
                <g key={lbl}>
                  <rect x={x} y="14" width="44" height="36" rx="7" fill={i === 0 ? fillB : i % 2 === 1 ? fillA : fillSky} stroke={stroke} strokeWidth="1.6" />
                  <text x={x + 22} y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={i === 0 ? inkOnSticker : ink} fontFamily={mono}>{lbl}</text>
                </g>
              );
            })}
          </g>
        );

      case 27: // Legacy Code Modernization — Iceberg (30% / 70%) + X-Ray -> Modern
        return (
          <g>
            <line x1="18" y1="27" x2="148" y2="27" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" />
            <polygon points="82,8 106,27 58,27" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
            <polygon points="54,27 110,27 126,56 38,56" fill={fillA} stroke={stroke} strokeWidth="1.6" />
            <text x="82" y="45" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>70% LEGACY</text>
            <path d="M 142 32 L 176 32" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            <rect x="180" y="14" width="80" height="36" rx="8" fill={fillB} stroke={stroke} strokeWidth="1.8" />
            <text x="220" y="35" textAnchor="middle" fontSize="8" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>MODERN ✓</text>
          </g>
        );

      case 28: // Human-in-the-Loop (HITL) — HITL -> HOTL -> HOOTL maturity
        return (
          <g>
            {['HITL', 'HOTL', 'HOOTL'].map((stage, i) => {
              const x = 18 + i * 86;
              const bg = i === 0 ? fillB : i === 1 ? fillA : fillSky;
              return (
                <g key={stage}>
                  <rect x={x} y="14" width="72" height="36" rx="8" fill={bg} stroke={stroke} strokeWidth="1.7" />
                  <circle cx={x + 16} cy="32" r="6" fill={surface} stroke={stroke} strokeWidth="1.4" />
                  <text x={x + 46} y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={i === 0 ? inkOnSticker : ink} fontFamily={mono}>{stage}</text>
                  {i < 2 && <line x1={x + 74} y1="32" x2={x + 84} y2="32" stroke={accent} strokeWidth="2" />}
                </g>
              );
            })}
          </g>
        );

      case 29: // Enterprise AI MaaS — Air-gapped Gateway + vLLM + K8s GPU
        return (
          <g>
            <rect x="18" y="6" width="244" height="52" rx="10" fill={surface} stroke={stroke} strokeWidth="1.8" strokeDasharray="5 3" />
            <rect x="30" y="13" width="66" height="38" rx="7" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <text x="63" y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>GATEWAY</text>
            <rect x="108" y="13" width="64" height="38" rx="7" fill={fillA} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>vLLM</text>
            <rect x="184" y="13" width="66" height="38" rx="7" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
            <text x="217" y="35" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={ink} fontFamily={mono}>K8s GPU</text>
          </g>
        );

      case 30: // AI Infrastructure & MLOps — Accelerators + 100GbE + Tiered Storage
      default:
        return (
          <g>
            <rect x="20" y="8" width="240" height="14" rx="4" fill={fillB} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="18" textAnchor="middle" fontSize="7.5" fontWeight="800" fill={inkOnSticker} fontFamily={mono}>MLOps &amp; GOVERNANCE</text>
            <rect x="20" y="26" width="114" height="14" rx="4" fill={fillA} stroke={stroke} strokeWidth="1.6" />
            <text x="77" y="36" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>GPU / NPU / ASIC</text>
            <rect x="146" y="26" width="114" height="14" rx="4" fill={fillSky} stroke={stroke} strokeWidth="1.6" />
            <text x="203" y="36" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>100GbE+ FABRIC</text>
            <rect x="20" y="44" width="240" height="13" rx="4" fill={fillC} stroke={stroke} strokeWidth="1.6" />
            <text x="140" y="53.5" textAnchor="middle" fontSize="7" fontWeight="800" fill={ink} fontFamily={mono}>HOT · WARM · COLD STORAGE</text>
          </g>
        );
    }
  }

  return (
    <svg
      viewBox="0 0 280 64"
      className="ai-card-thumb-svg"
      role="img"
      aria-label={`Visual schematic for AI Course ${courseNumber}`}
    >
      {renderCourseArt()}
    </svg>
  );
}
