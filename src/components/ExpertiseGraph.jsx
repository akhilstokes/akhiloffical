import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

// Outer-ring nodes (always computed on a balanced circle for perfect equal spacing)
const OUTER_NODES = [
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'cyber', label: 'Cybersecurity' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'iot', label: 'IoT' },
  { id: 'devops', label: 'DevOps' },
  { id: 'networks', label: 'Computer Networks' },
];

// Orbit radius for perfectly circular distribution
const OUTER_RADIUS = 180;

function outerNodePosition(index, total) {
  const angleStep = (Math.PI * 2) / total;
  const angle = index * angleStep;
  return {
    x: Math.cos(angle) * OUTER_RADIUS,
    y: Math.sin(angle) * OUTER_RADIUS,
  };
}



const EDGES = [
  ['hub', 'fullstack'],
  ['hub', 'cyber'],
  ['hub', 'ai'],
  ['hub', 'iot'],
  ['hub', 'devops'],
  ['hub', 'networks'],
];


export default function ExpertiseGraph() {
  const [activeId, setActiveId] = useState(null);

  const outerPositions = useMemo(() => {
    const total = OUTER_NODES.length;
    return new Map(
      OUTER_NODES.map((n, idx) => {
        const p = outerNodePosition(idx, total);
        return [n.id, { x: p.x, y: p.y }];
      })
    );
  }, []);

  const points = useMemo(() => {
    const map = new Map();
    map.set('hub', { x: 0, y: 0 });
    for (const n of OUTER_NODES) {
      map.set(n.id, outerPositions.get(n.id));
    }
    return map;
  }, [outerPositions]);


  return (
    <div className="expertise-graph-wrap">
      <motion.div
        className="expertise-graph"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="expertise-glass" aria-hidden="true" />

        <svg className="expertise-svg" viewBox="-300 -300 600 600" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.05" />
              <stop offset="0.25" stopColor="#00d4ff" stopOpacity="0.65" />
              <stop offset="0.7" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="1" stopColor="#00d4ff" stopOpacity="0.05" />
            </linearGradient>

            <radialGradient id="hubGlow" cx="50%" cy="40%" r="60%">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="0.22" stopColor="#00d4ff" stopOpacity="0.45" />
              <stop offset="0.7" stopColor="#00d4ff" stopOpacity="0.12" />
              <stop offset="1" stopColor="#00d4ff" stopOpacity="0.02" />
            </radialGradient>

            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                result="glow"
              />
              <feBlend in="SourceGraphic" in2="glow" mode="screen" />
            </filter>

            <filter id="packetGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feBlend in="SourceGraphic" in2="blur" mode="screen" />
            </filter>
          </defs>

          {/* Hub ring pulses */}
          <g className="expertise-hubrings" filter="url(#softGlow)">
            <circle cx="0" cy="0" r="86" className="hub-ring hub-ring--1" />
            <circle cx="0" cy="0" r="56" className="hub-ring hub-ring--2" />
          </g>

          {/* Animated edges */}
          <g className="expertise-edges" aria-hidden="true">
            {EDGES.map(([from, to], idx) => {
              const a = points.get(from);
              const b = points.get(to);
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const cx = mx - dy * 0.18;
              const cy = my + dx * 0.18;

              const d = `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;

              const isOn =
                activeId === null
                  ? true
                  : to === activeId || from === activeId || from === 'hub' || to === 'hub';

              return (
                <g key={`${from}-${to}-${idx}`} className={activeId ? (isOn ? 'edge edge--hot' : 'edge') : 'edge'}>
                  <path className="edge-path" d={d} stroke="url(#edgeGrad)" strokeWidth="1.2" fill="none" />
                  <path className="edge-spark" d={d} stroke="#00d4ff" strokeOpacity={isOn ? 0.65 : 0.22} fill="none" />
                </g>
              );
            })}
          </g>

          {/* Hub node */}
          <g className="expertise-hub" transform="translate(0 0)" filter="url(#softGlow)">
            <circle cx="0" cy="0" r="42" className="hub-core" />
            <circle cx="0" cy="0" r="72" className="hub-glow" />
            <circle cx="0" cy="0" r="42" className="hub-core hub-core--ring" />

            {/* Data packets orbiting */}
            <g className="packet-layer" filter="url(#packetGlow)">
              {Array.from({ length: 9 }).map((_, i) => (
                <circle
                  key={i}
                  className="packet"
                  r={i % 2 === 0 ? 3.2 : 2.6}
                  cx={0}
                  cy={0}
                  style={{
                    '--p-i': i,
                  }}
                />
              ))}
            </g>

            <g>

              {/* Dark semi-transparent background behind center text for readability */}
              <rect x="-110" y="-2" width="220" height="26" rx="8" fill="rgba(0,0,0,0.45)" />
              <text x="0" y="8" textAnchor="middle" className="hub-label hub-label--core">
                CORE EXPERTISE
              </text>
            </g>

          </g>


          {/* Nodes */}
          {OUTER_NODES.map((n) => {

            const isActive = activeId === n.id;
            const pos = outerPositions.get(n.id);
            return (
              <g
                key={n.id}
                className={isActive ? 'expertise-node node--active' : 'expertise-node'}
                transform={`translate(${pos.x} ${pos.y})`}
                onMouseEnter={() => setActiveId(n.id)}
                onMouseLeave={() => setActiveId(null)}
              >

                <circle className="node-glass" cx="0" cy="0" r="26" />
                <circle className="node-pulse" cx="0" cy="0" r="26" />
                <circle className="node-core" cx="0" cy="0" r="16" />

                <text x="0" y="50" textAnchor="middle" className="node-label">
                  {n.label}
                </text>
              </g>
            );
          })}

          {/* Subtle particles inside svg */}
          <g className="expertise-inner-particles" aria-hidden="true">
            {Array.from({ length: 18 }).map((_, i) => {
              const x = -270 + ((i * 37) % 540);
              const y = -270 + ((i * 53) % 540);
              return <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.9 : 1.3} className="inner-particle" />;
            })}
          </g>
        </svg>

        <div className="expertise-particles" aria-hidden="true">
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="expertise-particle"
              style={{
                left: `${10 + (i * 17) % 80}%`,
                top: `${8 + (i * 31) % 84}%`,
                '--delay': `${(i % 10) * 0.22}s`,
                '--dur': `${2.8 + (i % 7) * 0.45}s`,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

