"use client"; // keeps the generated paths out of the server payload

/** Original line-engraved Kerala hills, clouds, palms and paddy fields. Colour follows `currentColor`; pass `ground` = section background. */
const W = 1600, H = 520;
const f = (n: number) => n.toFixed(1);

type Hill = { base: number; amp: number; freq: number; phase: number; lines: number; gap: number; op: number };
const HILLS: Hill[] = [
  { base: 190, amp: 62, freq: 2.1, phase: 0.6, lines: 8, gap: 9, op: 0.45 },
  { base: 240, amp: 54, freq: 2.9, phase: 2.5, lines: 9, gap: 9, op: 0.65 },
  { base: 305, amp: 40, freq: 2.3, phase: 4.6, lines: 9, gap: 9, op: 0.85 },
];

const ridge = (h: Hill, x: number, k: number) => {
  const t = (x / W) * Math.PI * h.freq + h.phase;
  const shape = Math.sin(t) + 0.32 * Math.sin(t * 2.3 + 1.1) + 0.1 * Math.sin(t * 5.1);
  return h.base + k * h.gap - h.amp * shape * (1 - k * 0.055);
};
const curve = (y: (x: number) => number, x0 = -20, x1 = W + 20, step = 54) => {
  let d = `M${f(x0)} ${f(y(x0))}`;
  for (let x = x0; x < x1; x += step) d += `Q${f(x + step / 4)} ${f(y(x + step / 4))} ${f(x + step / 2)} ${f(y(x + step / 2))}T${f(x + step)} ${f(y(x + step))}`;
  return d;
};

/** Cloud: bumpy top edge with a few flat engraved strokes below. */
const cloud = (x: number, y: number, s: number) => [
  `M${x} ${y}q${8 * s} ${-26 * s} ${36 * s} ${-20 * s}q${14 * s} ${-34 * s} ${52 * s} ${-18 * s}q${32 * s} ${-14 * s} ${42 * s} ${16 * s}q${30 * s} ${-2 * s} ${34 * s} ${22 * s}`,
  ...[0, 1, 2, 3].map((i) => `M${f(x - 14 * s + i * 16 * s)} ${f(y + i * 6 * s)}h${f((190 - i * 38) * s)}`),
];

const palm = (x: number, y: number, h: number, lean: number) => {
  const tx = x + lean, ty = y - h, r = h * 0.36;
  const fronds = [[-1, 0.3], [-0.95, -0.2], [-0.55, -0.6], [0.05, -0.75], [0.6, -0.58], [1, -0.15], [0.95, 0.36]];
  return [
    `M${x} ${y}Q${f(x + lean * 0.2)} ${f(y - h * 0.6)} ${f(tx)} ${f(ty)}`,
    `M${x + 4} ${y}Q${f(x + 4 + lean * 0.2)} ${f(y - h * 0.6)} ${f(tx + 1.5)} ${f(ty)}`,
    ...fronds.map(([a, b]) => `M${f(tx)} ${f(ty)}Q${f(tx + a * r * 0.6)} ${f(ty + b * r - r * 0.3)} ${f(tx + a * r)} ${f(ty + b * r + r * 0.22)}`),
  ];
};

const FIELD_TOP = 392;
const fieldEdge = (x: number) => FIELD_TOP + 7 * Math.sin(x / 210);
const bunds = [0, 16, 40, 74].map((dy, i) => curve((x) => fieldEdge(x) + dy + i * 5 * Math.sin(x / (260 + i * 40) + i), -20, W + 20, 108));
const rows = Array.from({ length: 33 }, (_, i) => {
  const u = (i - 16) / 16;
  const x0 = 800 + u * 830;
  return `M${f(x0)} ${f(fieldEdge(x0) + 1)}Q${f(800 + u * 1150)} 440 ${f(800 + u * 2100)} ${H}`;
});

const clouds = [cloud(520, 100, 1), cloud(860, 62, 0.8), cloud(1230, 104, 1.15)].flat();
const palms = [palm(236, 402, 128, 20), palm(284, 398, 96, -14), palm(1352, 398, 140, -26), palm(1406, 400, 104, 16)].flat();

export default function Landscape({ ground, draw = "scroll", className = "" }: { ground: string; draw?: "scroll" | "load" | "scrub"; className?: string }) {
  let i = 0;
  const line = (d: string, sw = 1.1) => <path key={d.slice(0, 40) + i} d={d} pathLength={1} strokeWidth={sw} style={{ "--i": i++ } as React.CSSProperties} />;
  return (
    <svg className={`engrave block w-full ${className}`} data-draw={draw} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true" focusable="false">
      <g opacity={0.5}>{clouds.map((d) => line(d))}</g>
      {HILLS.map((h, n) => (
        <g key={n} opacity={h.op}>
          <path d={`${curve((x) => ridge(h, x, 0))}V${H}H-20Z`} fill={ground} stroke="none" />
          {Array.from({ length: h.lines }, (_, k) => line(curve((x) => ridge(h, x, k)), k ? 0.9 : 1.6))}
        </g>
      ))}
      <path d={`${curve(fieldEdge, -20, W + 20, 108)}V${H}H-20Z`} fill={ground} stroke="none" />
      <g opacity={0.8}>{rows.map((d) => line(d, 0.9))}{bunds.map((d) => line(d, 1.5))}</g>
      <g>{palms.map((d) => line(d, 1.5))}</g>
    </svg>
  );
}
