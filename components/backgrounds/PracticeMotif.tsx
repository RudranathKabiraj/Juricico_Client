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

export function PracticeMotif({
  motif,
  className,
}: {
  motif: "lines" | "paths" | "network" | "grid";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 150"
      aria-hidden
      className={cn("text-gold", className)}
    >
      {MOTIFS[motif]}
    </svg>
  );
}
