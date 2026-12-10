/**
 * Decorative hero strip: an illustrative pulse travels into a small network and comes out as a single result.
 * Not data. Hidden from assistive tech; the hero text carries the meaning.
 */
const H = 180, P = 300, N = 240;
const g = (t: number, mu: number, s: number) => Math.exp(-((t - mu) ** 2) / (2 * s * s));

function beatPath(periods: number) {
  const pts: string[] = [];
  for (let i = 0; i <= N * periods; i++) {
    const x = (i / N) * P;
    const t = (i % N) / N;
    const v = g(t, 0.3, 0.05) + 0.38 * g(t, 0.55, 0.08) - 0.12 * g(t, 0.44, 0.03);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${(H / 2 + 34 - v * 92).toFixed(1)}`);
  }
  return pts.join(" ");
}
const PATH = beatPath(4);

const layers = [
  { x: 720, ys: [40, 90, 140] },
  { x: 860, ys: [25, 70, 110, 155] },
  { x: 1000, ys: [55, 125] },
  { x: 1120, ys: [90] },
];

export function SignalNet() {
  const edges: { x1: number; y1: number; x2: number; y2: number; k: number }[] = [];
  let k = 0;
  for (const y of layers[0]!.ys) edges.push({ x1: 610, y1: H / 2, x2: layers[0]!.x, y2: y, k: k++ });
  for (let l = 0; l < layers.length - 1; l++)
    for (const y1 of layers[l]!.ys) for (const y2 of layers[l + 1]!.ys) edges.push({ x1: layers[l]!.x, y1, x2: layers[l + 1]!.x, y2, k: k++ });
  return (
    <svg viewBox={`0 0 1200 ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden className="block h-auto w-full">
      <defs>
        <clipPath id="sig-clip"><rect x="0" y="0" width="610" height={H} /></clipPath>
        <linearGradient id="sig-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="var(--art-b)" stopOpacity="0" />
          <stop offset=".35" stopColor="var(--art-b)" stopOpacity="1" />
          <stop offset="1" stopColor="var(--art-a)" stopOpacity="1" />
        </linearGradient>
      </defs>
      {[45, 90, 135].map((y) => <line key={y} x1="0" x2="610" y1={y} y2={y} stroke="rgba(185,198,234,.12)" />)}
      <g clipPath="url(#sig-clip)">
        <g className="sig-scroll" style={{ ["--d" as string]: `${P * 2}px` }}>
          <path d={PATH} fill="none" stroke="url(#sig-fade)" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </g>
      {edges.map((e) => (
        <line key={e.k} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} className="sig-edge" stroke="var(--art-b)" strokeOpacity=".5" strokeWidth="1.25" style={{ animationDelay: `${-(e.k % 7) * 0.2}s` }} />
      ))}
      <circle cx="610" cy={H / 2} r="7" fill="var(--art-b)" />
      {layers.map((l, li) =>
        l.ys.map((y, i) => (
          <circle key={`${li}-${i}`} cx={l.x} cy={y} r={li === layers.length - 1 ? 14 : 8} className="sig-node"
            fill={li === layers.length - 1 ? "var(--art-a)" : "var(--art-node)"} stroke={li === layers.length - 1 ? "var(--band-ink)" : "var(--art-b)"} strokeWidth="2"
            style={{ animationDelay: `${(li * 0.35 + i * 0.15).toFixed(2)}s` }} />
        )),
      )}
    </svg>
  );
}
