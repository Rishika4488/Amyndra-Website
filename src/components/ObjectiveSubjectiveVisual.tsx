import {useState} from 'react';
import {motion} from 'motion/react';

/**
 * Interactive monochrome diagram illustrating Amyndra Labs' core thesis:
 * "Intelligence before computation is where the objective comes into play —
 *  safety and alignment as an objective–subjective play."
 */
export function ObjectiveSubjectiveVisual() {
  const [balance, setBalance] = useState(50);

  // 0 = Pure Objective, 50 = Coherent Play (Alignment), 100 = Pure Subjective
  const alignmentScore = Math.round(100 - Math.abs(balance - 50) * 1.6);
  const modeLabel =
    balance < 32
      ? 'Purely Objective · Rigid Rules Without Awareness'
      : balance > 68
        ? 'Purely Subjective · Unanchored Drift & Ego'
        : 'Coherent Play · Safety & Alignment Emerge';

  // Visual overlap geometry: spheres overlap maximally at balance === 50
  const offset = Math.abs(balance - 50) * 0.9;
  const leftCx = 195 - offset;
  const rightCx = 285 + offset;
  const isAligned = balance >= 35 && balance <= 65;

  return (
    <div className="border border-white/15 bg-[#060606]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-white/60">Objective ↔ Subjective Play</span>
        <span className="text-white tabular-nums">Coherence · {alignmentScore}%</span>
      </div>

      <div className="relative h-[230px] w-full bg-black sm:h-[250px]">
        <svg
          viewBox="0 0 480 230"
          className="h-full w-full"
          aria-label="Interactive objective and subjective play diagram"
        >
          {/* Reference axis */}
          <line
            x1="40"
            y1="110"
            x2="440"
            y2="110"
            stroke="rgba(255,255,255,0.1)"
            strokeDasharray="3 5"
          />

          {/* Objective Pole: Physics, Wave-State, Measurable Law */}
          <motion.g animate={{x: leftCx - 195}} transition={{type: 'spring', stiffness: 260, damping: 28}}>
            <circle
              cx="195"
              cy="110"
              r="70"
              fill="rgba(255,255,255,0.03)"
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <circle
              cx="195"
              cy="110"
              r="48"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeDasharray="3 4"
            />
            <text
              x="166"
              y="106"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              OBJECTIVE
            </text>
            <text
              x="166"
              y="122"
              textAnchor="middle"
              fill="rgba(255,255,255,0.48)"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              WAVE · LAW
            </text>
          </motion.g>

          {/* Subjective Pole: Observer, Attention, Agency */}
          <motion.g animate={{x: rightCx - 285}} transition={{type: 'spring', stiffness: 260, damping: 28}}>
            <circle
              cx="285"
              cy="110"
              r="70"
              fill="rgba(255,255,255,0.03)"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1.4"
              strokeDasharray="5 3"
            />
            <circle
              cx="285"
              cy="110"
              r="48"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
            />
            <text
              x="314"
              y="106"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              SUBJECTIVE
            </text>
            <text
              x="314"
              y="122"
              textAnchor="middle"
              fill="rgba(255,255,255,0.48)"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              MIND · AGENT
            </text>
          </motion.g>

          {/* Center intersection node where Safety & Alignment emerge */}
          <motion.g animate={{opacity: isAligned ? 1 : 0.28}} transition={{duration: 0.2}}>
            <circle cx="240" cy="110" r={isAligned ? 18 : 10} fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="240" cy="110" r="3.5" fill="#FFFFFF" />
            <text
              x="240"
              y="26"
              textAnchor="middle"
              fill={isAligned ? '#FFFFFF' : 'rgba(255,255,255,0.45)'}
              fontSize="9.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isAligned ? 'ALIGNMENT · INTERSECTION OF PLAY' : 'FRAGMENTED POLES'}
            </text>
          </motion.g>

          <text
            x="240"
            y="212"
            textAnchor="middle"
            fill="rgba(255,255,255,0.58)"
            fontSize="9.5"
            fontFamily="IBM Plex Mono, monospace"
          >
            {modeLabel.toUpperCase()}
          </text>
        </svg>
      </div>

      {/* Tactile monochrome balance slider */}
      <div className="border-t border-white/12 px-5 py-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
          <span>Pure Objective</span>
          <span className="text-white/80">Slide to Explore the Play</span>
          <span>Pure Subjective</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={balance}
          aria-label="Adjust objective and subjective balance"
          onChange={(e) => setBalance(Number(e.target.value))}
          className="lab-slider mt-3 w-full"
        />
      </div>
    </div>
  );
}
