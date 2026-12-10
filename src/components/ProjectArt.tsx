/** Decorative, generated artwork for a project card. One ink family, one motif per field. Not data. */
type Kind = "signal" | "vision" | "quantum" | "industrial" | "llm" | "backend";

export function artKind(cluster: string): Kind {
  const c = cluster.toLowerCase();
  if (c.includes("signal")) return "signal";
  if (c.includes("vision")) return "vision";
  if (c.includes("quantum")) return "quantum";
  if (c.includes("industrial") || c.includes("twin")) return "industrial";
  if (c.includes("llm") || c.includes("generative")) return "llm";
  return "backend";
}

function rng(seedText: string) {
  let s = 7;
  for (const ch of seedText) s = (s * 31 + ch.charCodeAt(0)) % 2147483647;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const W = 400, H = 170;
const A = "var(--art-a)", B = "var(--art-b)", D = "color-mix(in srgb, var(--band-muted) 25%, transparent)";

export function ProjectArt({ cluster, seed }: { cluster: string; seed: string }) {
  const r = rng(seed);
  const kind = artKind(cluster);
  let body: React.ReactNode = null;

  if (kind === "signal") {
    body = [0, 1, 2, 3, 4].map((row) => {
      const y0 = 25 + row * 30, amp = 6 + r() * 18, f = 0.03 + r() * 0.05, ph = r() * 6;
      let d = "";
      for (let x = 0; x <= W; x += 4) d += `${x ? "L" : "M"}${x} ${(y0 + Math.sin(x * f + ph) * amp * Math.exp(-(((x - 200) / 140) ** 2))).toFixed(1)}`;
      return <path key={row} d={d} fill="none" stroke={row === 2 ? A : row % 2 ? B : D} strokeWidth={row === 2 ? 3 : 1.5} />;
    });
  } else if (kind === "vision") {
    body = (
      <>
        {Array.from({ length: 10 }, (_, i) => <line key={i} x1={i * 44} x2={i * 44} y1="0" y2={H} stroke={D} />)}
        {Array.from({ length: 4 }, (_, i) => <line key={`h${i}`} x1="0" x2={W} y1={i * 44 + 10} y2={i * 44 + 10} stroke={D} />)}
        {[0, 1, 2].map((i) => {
          const w = 70 + r() * 70, h = 50 + r() * 60, x = 30 + i * 120 + r() * 20, y = 15 + r() * (H - h - 30);
          return <g key={i}><rect x={x} y={y} width={w} height={h} rx="4" fill="none" stroke={i === 1 ? A : B} strokeWidth={i === 1 ? 3 : 2} /><rect x={x} y={y - 10} width={w * 0.45} height="10" fill={i === 1 ? A : B} /></g>;
        })}
      </>
    );
  } else if (kind === "quantum") {
    body = (
      <g transform={`translate(${W / 2} ${H / 2})`}>
        {[0, 60, 120].map((a, i) => <ellipse key={a} rx="150" ry="38" fill="none" stroke={i === 0 ? A : B} strokeWidth={i === 0 ? 2.5 : 1.5} transform={`rotate(${a + r() * 10})`} />)}
        <circle r="16" fill={A} />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i * 1.05) * (60 + r() * 80)} cy={Math.sin(i * 1.05) * 30} r="4" fill={B} />)}
      </g>
    );
  } else if (kind === "industrial") {
    const teeth = (cx: number, cy: number, R: number, n: number, c: string) => {
      let d = "";
      for (let i = 0; i < n * 2; i++) {
        const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? R : R + 9;
        d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
      }
      return <g><path d={d + "Z"} fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round" /><circle cx={cx} cy={cy} r={R * 0.35} fill="none" stroke={c} strokeWidth="2" /></g>;
    };
    body = (
      <>
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 36} x2={i * 36 - 60} y1="0" y2={H} stroke={D} />)}
        {teeth(150, 92, 50, 12, A)}
        {teeth(250, 62, 32, 9, B)}
        {teeth(300, 130, 22, 7, B)}
      </>
    );
  } else if (kind === "llm") {
    body = Array.from({ length: 5 }, (_, row) => {
      let x = 20;
      const out: React.ReactNode[] = [];
      while (x < W - 30) {
        const w = 18 + r() * 52;
        out.push(<rect key={`${row}-${x}`} x={x} y={18 + row * 28} width={w} height="16" rx="8" fill={r() < 0.12 ? A : row % 2 ? B : D} opacity={row % 2 ? 0.7 : 1} />);
        x += w + 8;
      }
      return out;
    });
  } else {
    body = Array.from({ length: 4 }, (_, i) => (
      <g key={i} transform={`translate(${70 + i * 80} ${40 + (i % 2) * 30})`}>
        <ellipse cx="30" cy="0" rx="30" ry="9" fill="none" stroke={i === 1 ? A : B} strokeWidth="2" />
        <path d="M0 0 V60 A30 9 0 0 0 60 60 V0" fill="none" stroke={i === 1 ? A : B} strokeWidth="2" />
        <path d="M0 30 A30 9 0 0 0 60 30" fill="none" stroke={D} strokeWidth="2" />
      </g>
    ));
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden className="block h-full w-full">
      {body}
    </svg>
  );
}
