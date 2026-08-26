import { cn } from "@/lib/utils";

const MOTIFS = {
  lines: (
    <g stroke="currentColor" strokeWidth="1">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={i}
          x1={-40 + i * 30}
          y1={140}
          x2={60 + i * 30}
          y2={0}
          className="origin-center transition-transform duration-[1200ms] ease-[var(--ease-precise)] group-hover:translate-x-2"
          opacity={0.25 + i * 0.12}
        />
      ))}
      <circle cx="90" cy="70" r="34" opacity="0.5" />
      <circle cx="90" cy="70" r="52" opacity="0.22" />
    </g>
  ),
  paths: (
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <path d="M10 130 L50 130 L50 96 L90 96 L90 62 L130 62 L130 28 L170 28" opacity="0.85" />
      <path d="M10 150 L70 150 L70 116 L110 116 L110 82 L150 82 L150 48 L190 48" opacity="0.4" />
      {[
        [50, 130],
        [90, 96],
        [130, 62],
        [170, 28],
      ].map(([x, y], i) => (
        <rect
          key={i}
          x={x - 3.5}
          y={y - 3.5}
          width="7"
          height="7"
          transform={`rotate(45 ${x} ${y})`}
          className="fill-current stroke-none"
          opacity={0.9 - i * 0.15}
        />
      ))}
    </g>
  ),
  network: (
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <circle cx="100" cy="75" r="16" opacity="0.9" />
      <circle cx="100" cy="75" r="42" opacity="0.25" strokeDasharray="2 6" />
      {[
        [100, 12],
        [163, 56],
        [139, 129],
        [61, 129],
        [37, 56],
      ].map(([x, y], i) => (
        <g key={i}>
          <line x1="100" y1="75" x2={x} y2={y} opacity="0.35" />
          <circle cx={x} cy={y} r="4" className="fill-current stroke-none" opacity="0.8" />
        </g>
      ))}
    </g>
  ),
  grid: (
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={20 + c * 36}
            y={18 + r * 36}
            width="26"
            height="26"
            opacity={(r + c) % 2 === 0 ? 0.55 : 0.14}
            className="transition-opacity duration-700 group-hover:opacity-100"
            style={{ transitionDelay: `${((r * 5 + c) % 8) * 45}ms` }}
          />
        ))
      )}
    </g>
  ),
} as const;

// 20 Unique, thematic geometric line drawings mapped to each practice index
const MOTIFS_BY_INDEX: Record<string, React.ReactNode> = {
  "01": ( // Corporate & Commercial - Concentric Circles + Horizontal Axis
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx="100" cy="75" r={20 + i * 16} opacity={0.15 + i * 0.15} />
      ))}
      <line x1="20" y1="75" x2="180" y2="75" opacity="0.3" strokeDasharray="3 3" />
      <circle cx="100" cy="75" r="5" className="fill-current stroke-none animate-pulse" />
    </g>
  ),
  "02": ( // Commercial Contracts - Flowing steps with connector nodes
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <path d="M20 120 L60 120 L60 90 L100 90 L100 60 L140 60 L140 30 L180 30" opacity="0.75" />
      <path d="M20 130 L70 130 L70 100 L110 100 L110 70 L150 70 L150 40 L180 40" opacity="0.25" />
      {[[60,120], [100,90], [140,60]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" className="fill-current stroke-none" opacity="0.9" />
      ))}
    </g>
  ),
  "03": ( // Litigation - Radial branching web
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <circle cx="100" cy="75" r="12" className="fill-current stroke-none" opacity="0.8" />
      <circle cx="100" cy="75" r="45" strokeDasharray="3 3" opacity="0.2" />
      {[30, 90, 150, 210, 270, 330].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 12 * Math.cos(rad);
        const y1 = 75 + 12 * Math.sin(rad);
        const x2 = 100 + 55 * Math.cos(rad);
        const y2 = 75 + 55 * Math.sin(rad);
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} opacity="0.4" />
            <circle cx={x2} cy={y2} r="4" className="fill-current stroke-none" opacity="0.9" />
          </g>
        );
      })}
    </g>
  ),
  "04": ( // Arbitration & ADR - Rectangular block matrix
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3, 4].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={30 + c * 32}
            y={28 + r * 32}
            width="20"
            height="20"
            opacity={(r + c) % 2 === 0 ? 0.6 : 0.15}
            className="transition-all duration-500 group-hover:opacity-85"
          />
        ))
      )}
    </g>
  ),
  "05": ( // Debt Recovery - Vertical bar columns
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const height = 25 + (i % 3) * 20 + i * 4;
        return (
          <rect
            key={i}
            x={32 + i * 18}
            y={115 - height}
            width="10"
            height={height}
            opacity={0.15 + i * 0.08}
            className="transition-all duration-700 group-hover:fill-current"
          />
        );
      })}
      <line x1="20" y1="115" x2="180" y2="115" opacity="0.6" />
    </g>
  ),
  "06": ( // Compliance - Clock alignment gear wheels
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <circle cx="100" cy="75" r="45" opacity="0.4" />
      <circle cx="100" cy="75" r="30" opacity="0.2" strokeDasharray="4 8" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 40 * Math.cos(rad);
        const y1 = 75 + 40 * Math.sin(rad);
        const x2 = 100 + 50 * Math.cos(rad);
        const y2 = 75 + 50 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} opacity="0.5" />;
      })}
      <circle cx="100" cy="75" r="8" className="fill-current stroke-none" opacity="0.8" />
    </g>
  ),
  "07": ( // Intellectual Property - Venn-style interlocking rings
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <circle cx="82" cy="75" r="32" opacity="0.45" />
      <circle cx="118" cy="75" r="32" opacity="0.45" />
      <circle cx="100" cy="55" r="32" opacity="0.25" />
      <circle cx="100" cy="75" r="4.5" className="fill-current stroke-none" opacity="0.8" />
    </g>
  ),
  "08": ( // Employment & Labour - Wave chevrons
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M 30 ${35 + i * 20} L 100 ${50 + i * 20} L 170 ${35 + i * 20}`}
          opacity={0.15 + i * 0.15}
          className="transition-transform duration-700 group-hover:translate-y-[-5px]"
        />
      ))}
    </g>
  ),
  "09": ( // Real Estate - Isometric blueprint grids
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <polygon points="100,20 160,50 100,80 40,50" opacity="0.5" />
      <polygon points="100,50 160,80 100,110 40,80" opacity="0.3" />
      <polygon points="100,80 160,110 100,140 40,110" opacity="0.15" />
      <line x1="100" y1="20" x2="100" y2="140" opacity="0.35" />
      <line x1="40" y1="50" x2="40" y2="110" opacity="0.2" />
      <line x1="160" y1="50" x2="160" y2="110" opacity="0.2" />
    </g>
  ),
  "10": ( // Banking & Finance - Interlinked nodes matrix
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {[
        [50, 40], [100, 30], [150, 40],
        [40, 75], [100, 75], [160, 75],
        [50, 110], [100, 120], [150, 110]
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" className="fill-current stroke-none" opacity="0.8" />
      ))}
      <line x1="50" y1="40" x2="100" y2="75" opacity="0.3" />
      <line x1="150" y1="40" x2="100" y2="75" opacity="0.3" />
      <line x1="100" y1="30" x2="100" y2="75" opacity="0.4" />
      <line x1="40" y1="75" x2="100" y2="75" opacity="0.3" />
      <line x1="160" y1="75" x2="100" y2="75" opacity="0.3" />
      <line x1="50" y1="110" x2="100" y2="75" opacity="0.3" />
      <line x1="150" y1="110" x2="100" y2="75" opacity="0.3" />
      <line x1="100" y1="120" x2="100" y2="75" opacity="0.4" />
    </g>
  ),
  "11": ( // Insolvency & Bankruptcy - Broken split rectangle grid
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <rect x="30" y="25" width="140" height="100" opacity="0.5" />
      <line x1="30" y1="25" x2="170" y2="125" opacity="0.8" strokeWidth="1.5" />
      <line x1="60" y1="25" x2="60" y2="125" opacity="0.25" strokeDasharray="3 3" />
      <line x1="100" y1="25" x2="100" y2="125" opacity="0.25" strokeDasharray="3 3" />
      <line x1="140" y1="25" x2="140" y2="125" opacity="0.25" strokeDasharray="3 3" />
    </g>
  ),
  "12": ( // Cyber & Tech - Hexagonal security mesh
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <polygon points="100,30 130,47 130,83 100,100 70,83 70,47" opacity="0.6" />
      <polygon points="130,47 160,30 190,47 190,83 160,100 130,83" opacity="0.25" />
      <polygon points="70,47 40,30 10,47 10,83 40,100 70,83" opacity="0.25" />
      <polygon points="100,100 130,117 130,147 100,147 70,147 70,117" opacity="0.25" />
      <circle cx="100" cy="65" r="4.5" className="fill-current stroke-none animate-pulse" opacity="0.8" />
    </g>
  ),
  "13": ( // Consumer Laws - Product package under a protective shield/arc
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <polygon points="100,55 125,67 100,79 75,67" opacity="0.6" />
      <polygon points="75,67 100,79 100,105 75,93" opacity="0.4" />
      <polygon points="125,67 100,79 100,105 125,93" opacity="0.3" />
      <path d="M 50 82 A 56 56 0 0 1 150 82" opacity="0.7" strokeWidth="1.5" />
      <circle cx="100" cy="26" r="3" className="fill-current stroke-none animate-pulse" opacity="0.8" />
    </g>
  ),
  "14": ( // Regulatory & Licensing - Radiating Star Seal badge
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <circle cx="100" cy="75" r="38" opacity="0.7" />
      <circle cx="100" cy="75" r="32" opacity="0.2" strokeDasharray="3 3" />
      {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 38 * Math.cos(rad);
        const y1 = 75 + 38 * Math.sin(rad);
        const x2 = 100 + 44 * Math.cos(rad);
        const y2 = 75 + 44 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} opacity="0.4" />;
      })}
      <circle cx="100" cy="75" r="14" opacity="0.3" />
    </g>
  ),
  "15": ( // Corporate Due Diligence - Concentric nested diamond squares
    <g stroke="currentColor" strokeWidth="1" fill="none">
      {[1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={100 - i * 16}
          y={75 - i * 16}
          width={i * 32}
          height={i * 32}
          transform={`rotate(45 100 75)`}
          opacity={0.12 + i * 0.16}
        />
      ))}
    </g>
  ),
  "16": ( // Legal Notices - Intersecting waves
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <path d="M 20 50 Q 60 120 100 75 T 180 100" opacity="0.6" />
      <path d="M 20 100 Q 60 30 100 75 T 180 50" opacity="0.4" />
      <path d="M 20 75 Q 80 130 100 75 T 180 75" opacity="0.2" strokeDasharray="3 3" />
    </g>
  ),
  "17": ( // Government & Regulatory - Temple facade
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <polygon points="35,42 165,42 100,20" opacity="0.6" className="fill-current" />
      <rect x="40" y="42" width="120" height="8" opacity="0.8" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={48 + i * 22} y="50" width="10" height="60" opacity="0.45" />
      ))}
      <rect x="35" y="110" width="130" height="12" opacity="0.7" />
    </g>
  ),
  "18": ( // Family & Personal - Interlocking double loops
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <path d="M 60 75 C 60 45, 95 45, 100 75 C 105 105, 140 105, 140 75 C 140 45, 105 45, 100 75 C 95 105, 60 105, 60 75 Z" opacity="0.5" />
      <path d="M 70 75 C 70 52, 95 52, 100 75 C 105 98, 130 98, 130 75 C 130 52, 105 52, 100 75 C 95 98, 70 98, 70 75 Z" opacity="0.2" strokeDasharray="2 2" />
      <circle cx="100" cy="75" r="4.5" className="fill-current stroke-none" opacity="0.8" />
    </g>
  ),
  "19": ( // Criminal Law - Detailed scales of justice
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <line x1="100" y1="20" x2="100" y2="130" opacity="0.8" strokeWidth="2" />
      <line x1="40" y1="40" x2="160" y2="40" opacity="0.9" strokeWidth="3" />
      <line x1="40" y1="40" x2="15" y2="100" opacity="0.4" />
      <line x1="40" y1="40" x2="65" y2="100" opacity="0.4" />
      <path d="M 10 100 Q 40 120 70 100 Z" opacity="0.5" className="fill-current" />
      <line x1="160" y1="40" x2="135" y2="100" opacity="0.4" />
      <line x1="160" y1="40" x2="185" y2="100" opacity="0.4" />
      <path d="M 130 100 Q 160 120 190 100 Z" opacity="0.5" className="fill-current" />
      <rect x="75" y="125" width="50" height="5" opacity="0.7" />
    </g>
  ),
  "20": ( // Advisory & General - Fountain pen nib
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <path d="M 100 25 L 125 90 L 115 125 L 85 125 L 75 90 Z" opacity="0.6" />
      <line x1="100" y1="25" x2="100" y2="75" opacity="0.8" />
      <circle cx="100" cy="75" r="4.5" className="fill-current stroke-none" opacity="0.9" />
      <line x1="85" y1="125" x2="115" y2="125" opacity="0.8" strokeWidth="2" />
    </g>
  ),
};

export function PracticeMotif({
  motif,
  index,
  className,
}: {
  motif?: "lines" | "paths" | "network" | "grid";
  index?: string;
  className?: string;
}) {
  const visualNode = index && MOTIFS_BY_INDEX[index] 
    ? MOTIFS_BY_INDEX[index] 
    : motif && MOTIFS[motif] 
    ? MOTIFS[motif] 
    : null;

  return (
    <svg
      viewBox="0 0 200 150"
      aria-hidden
      className={cn("text-gold", className)}
    >
      {visualNode}
    </svg>
  );
}
