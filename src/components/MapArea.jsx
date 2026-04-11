import React, { useState } from 'react';
import { Activity, Network, Zap } from 'lucide-react';
import { useShipSimulation, DESTINATION_LAT_LNG } from '../hooks/useShipSimulation';
import clsx from 'clsx';

// ─── World Map: Equirectangular Projection ───────────────────────────────────
// ViewBox: 1000 x 500
// x = (lng + 180) / 360 * 1000
// y = (90 - lat) / 180 * 500
const W = 1000;
const H = 500;

const project = (lat, lng) => ({
  x: ((lng + 180) / 360) * W,
  y: ((90 - lat) / 180) * H,
});

const coordsToPath = (coords) => {
  const pts = coords.map(([lat, lng]) => {
    const { x, y } = project(lat, lng);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return `M ${pts.join(' L ')} Z`;
};

// Simplified continent outlines (lat, lng pairs)
const LAND = [
  {
    id: 'north_america',
    coords: [
      [77, -91], [72, -63], [62, -60], [50, -55], [43, -66], [43, -70],
      [40, -74], [35, -75], [25, -80], [24, -82], [10, -84], [8, -77],
      [9, -80], [15, -92], [23, -90], [30, -93], [30, -97],
      [32, -117], [23, -110], [25, -109], [30, -110],
      [45, -125], [55, -133], [64, -142], [70, -158], [77, -130],
    ],
  },
  {
    id: 'south_america',
    coords: [
      [12, -72], [10, -62], [7, -60], [0, -50], [-5, -35], [-15, -40],
      [-25, -48], [-35, -58], [-55, -68], [-40, -70], [-28, -52],
      [-15, -75], [0, -80], [8, -80],
    ],
  },
  {
    id: 'europe',
    coords: [
      [71, 20], [71, 32], [60, 42], [45, 35], [37, 37], [35, 30],
      [37, 14], [44, 8], [48, 0], [55, -8], [60, -5], [65, 14],
    ],
  },
  {
    id: 'africa',
    coords: [
      [38, -2], [38, 37], [22, 50], [12, 50], [0, 42], [-8, 38],
      [-20, 35], [-35, 27], [-35, 18], [-20, 12], [0, 8], [15, -2],
    ],
  },
  {
    id: 'asia',
    coords: [
      [75, 20], [75, 60], [75, 140], [65, 167], [55, 142], [45, 140],
      [35, 130], [25, 122], [22, 114], [5, 105], [1, 104], [8, 99],
      [22, 92], [22, 80], [10, 78], [8, 77], [22, 60], [27, 58],
      [35, 58], [38, 55], [42, 52], [40, 42], [45, 42], [60, 42], [71, 32],
    ],
  },
  {
    id: 'australia',
    coords: [
      [-15, 130], [-12, 136], [-15, 142], [-20, 150], [-35, 151],
      [-38, 146], [-38, 140], [-35, 137], [-32, 125], [-22, 114], [-15, 127],
    ],
  },
  {
    id: 'greenland',
    coords: [[83, -13], [83, -65], [76, -73], [70, -24]],
  },
];

// Lat/lng grid lines
const LAT_LINES = [-60, -30, 0, 30, 60];
const LNG_LINES = [-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150];

const getRiskColor = (score) => {
  if (score >= 70) return '#e11d48';
  if (score >= 40) return '#f59e0b';
  return '#0ea5e9';
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function MapArea({ shipments = [], isChaosMode, onSelectShipment }) {
  const [hoveredId, setHoveredId] = useState(null);
  const animatedPositions = useShipSimulation(shipments);

  return (
    <div className="relative flex-1 bg-[#04080f] overflow-hidden rounded-tl-2xl border-t border-l border-card-border/50 z-0">

      {/* SVG World Map */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
        style={{ display: 'block' }}
      >
        {/* Ocean */}
        <rect width={W} height={H} fill="#04080f" />

        {/* Lat/lng grid lines */}
        {LAT_LINES.map((lat) => {
          const y = ((90 - lat) / 180) * H;
          return (
            <line
              key={`lat-${lat}`}
              x1={0} y1={y} x2={W} y2={y}
              stroke={lat === 0 ? '#0ea5e922' : '#ffffff07'}
              strokeWidth={lat === 0 ? 1 : 0.5}
            />
          );
        })}
        {LNG_LINES.map((lng) => {
          const x = ((lng + 180) / 360) * W;
          return (
            <line
              key={`lng-${lng}`}
              x1={x} y1={0} x2={x} y2={H}
              stroke="#ffffff07"
              strokeWidth={0.5}
            />
          );
        })}

        {/* Continents */}
        {LAND.map(({ id, coords }) => (
          <path
            key={id}
            d={coordsToPath(coords)}
            fill={isChaosMode ? '#180810' : '#0b1a2e'}
            stroke={isChaosMode ? '#e11d4840' : '#0ea5e940'}
            strokeWidth={0.8}
          />
        ))}

        {/* Dashed route lines: current position → destination */}
        {shipments.map((s) => {
          const pos = animatedPositions[s.id];
          const destCoords = DESTINATION_LAT_LNG[s.destination];
          if (!pos || !destCoords) return null;
          const from = project(pos.lat, pos.lng);
          const to = project(destCoords[0], destCoords[1]);
          const color = getRiskColor(s.riskScore);
          return (
            <line
              key={`route-${s.id}`}
              x1={from.x} y1={from.y} x2={to.x} y2={to.y}
              stroke={color}
              strokeWidth={0.6}
              strokeOpacity={0.25}
              strokeDasharray="6 4"
            />
          );
        })}

        {/* Destination port markers */}
        {shipments.map((s) => {
          const dest = DESTINATION_LAT_LNG[s.destination];
          if (!dest) return null;
          const { x, y } = project(dest[0], dest[1]);
          const color = getRiskColor(s.riskScore);
          return (
            <g key={`dest-${s.id}`}>
              <circle cx={x} cy={y} r={4} fill="none" stroke={color} strokeWidth={0.8} strokeOpacity={0.4} />
              <circle cx={x} cy={y} r={1.5} fill={color} fillOpacity={0.7} />
            </g>
          );
        })}

        {/* Ship markers (animated via transform) */}
        {shipments.map((s) => {
          const pos = animatedPositions[s.id];
          if (!pos) return null;
          const { x, y } = project(pos.lat, pos.lng);
          const color = getRiskColor(s.riskScore);
          const isHovered = hoveredId === s.id;

          return (
            <g
              key={`ship-${s.id}`}
              style={{
                transform: `translate(${x}px, ${y}px)`,
                transition: 'transform 1.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
              }}
              onMouseEnter={() => setHoveredId(s.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelectShipment?.(s)}
            >
              {/* Pulsing alert ring for high-risk */}
              {s.riskScore >= 70 && (
                <circle cx={0} cy={0} r={10} fill="none" stroke={color} strokeWidth={1}>
                  <animate attributeName="r" values="6;18;6" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="stroke-opacity" values="0.7;0;0.7" dur="2s" repeatCount="indefinite" />
                </circle>
              )}

              {/* Ship dot */}
              <circle
                cx={0} cy={0}
                r={isHovered ? 7 : 5}
                fill={color}
                fillOpacity={0.95}
                style={{
                  filter: `drop-shadow(0 0 5px ${color})`,
                  transition: 'r 0.2s ease',
                }}
              />

              {/* Tooltip on hover */}
              {isHovered && (
                <g>
                  <rect
                    x={10} y={-14}
                    width={68} height={22}
                    rx={4}
                    fill="#020617"
                    stroke={color}
                    strokeWidth={0.8}
                  />
                  <text
                    x={44} y={-1}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill={color}
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {s.id}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* "No data" message */}
        {shipments.length === 0 && (
          <text
            x={W / 2} y={H / 2}
            textAnchor="middle"
            fontSize="14"
            fill="#334155"
            fontFamily="system-ui"
          >
            Waiting for Firestore data...
          </text>
        )}
      </svg>

      {/* Chaos mode overlay */}
      {isChaosMode && (
        <div className="absolute inset-0 bg-danger/5 pointer-events-none animate-pulse" />
      )}

      {/* Floating stats */}
      <div className="absolute bottom-6 left-6 flex gap-3 z-10 pointer-events-none">
        <FloatingStat icon={Network} label="Active Routes" value={shipments.length.toString()} highlight="text-primary" />
        <FloatingStat icon={Activity} label="AI Node" value="ONLINE" highlight="text-warning" />
        <FloatingStat icon={Zap} label="At Risk" value={`${shipments.filter(s => s.riskScore >= 70).length} ships`} highlight="text-danger" />
      </div>
    </div>
  );
}

function FloatingStat({ icon: Icon, label, value, highlight }) {
  return (
    <div className="glass-panel px-4 py-2.5 rounded-xl border border-card-border shadow-lg flex items-center gap-3">
      <div className={clsx('p-1.5 rounded-lg bg-background/50', highlight)}>
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-[9px] text-text-muted uppercase tracking-widest font-bold mb-0.5">{label}</p>
        <p className="text-sm font-bold text-white tracking-wider">{value}</p>
      </div>
    </div>
  );
}
