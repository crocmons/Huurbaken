// Original skyline artwork, generated deterministically (same output on server and client).
// Lit windows twinkle; one rooftop carries the Huurbaken "beacon".
const W = 1440;
const H = 260;

function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
}
const pick = <T,>(r: () => number, a: T[]) => a[Math.floor(r() * a.length)];

type Building = { x: number; w: number; top: number; roof: string; tone: string };

function layer(seed: number, heights: number[], tones: string[], widths: number[]): Building[] {
  const r = rng(seed);
  const out: Building[] = [];
  let x = -20;
  while (x < W) {
    const w = pick(r, widths);
    const top = H - pick(r, heights);
    const roof = pick(r, ["step", "bell", "tri", "flat", "flat"]);
    let d: string;
    if (roof === "tri") d = `M${x} ${top}L${x + w / 2} ${top - 34}L${x + w} ${top}`;
    else if (roof === "step")
      d = `M${x} ${top}V${top - 14}H${x + w * 0.22}V${top - 28}H${x + w * 0.42}V${top - 42}H${x + w * 0.58}V${top - 28}H${x + w * 0.78}V${top - 14}H${x + w}V${top}`;
    else if (roof === "bell")
      d = `M${x} ${top}C${x} ${top - 24} ${x + w * 0.4} ${top - 14} ${x + w / 2} ${top - 40}C${x + w * 0.6} ${top - 14} ${x + w} ${top - 24} ${x + w} ${top}`;
    else d = `M${x} ${top}V${top - 8}H${x + w}V${top}`;
    out.push({ x, w, top, roof: d, tone: pick(r, tones) });
    x += w + pick(r, [0, 0, 6]);
  }
  return out;
}

const back = layer(3, [120, 150, 180, 200], ["#1c4a63", "#215069", "#1a445c"], [90, 110, 130]);
const front = layer(11, [90, 120, 140, 160, 180], ["#14344a", "#173a52", "#112f44", "#183c52"], [70, 84, 96, 110]);

const windows = (() => {
  const r = rng(29);
  const list: { x: number; y: number; lit: boolean; delay: number }[] = [];
  for (const b of front) {
    const cols = Math.max(2, Math.floor(b.w / 28));
    const rows = Math.max(2, Math.floor((H - b.top) / 44));
    for (let i = 0; i < rows; i++)
      for (let k = 0; k < cols; k++)
        list.push({ x: b.x + 10 + k * ((b.w - 20) / cols), y: b.top + 18 + i * 40, lit: r() < 0.2, delay: r() * 6 });
  }
  return list;
})();

export function Skyline({ className }: { className?: string }) {
  const beacon = front[Math.floor(front.length * 0.72)];
  const bx = beacon.x + beacon.w / 2;
  const by = beacon.top - 46;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      {back.map((b, i) => (
        <path key={`b${i}`} d={`${b.roof}V${H}H${b.x}Z`} fill={b.tone} opacity="0.55" />
      ))}
      {front.map((b, i) => (
        <path key={`f${i}`} d={`${b.roof}V${H}H${b.x}Z`} fill={b.tone} />
      ))}
      {windows.map((w, i) =>
        w.lit ? (
          <rect key={i} x={w.x} y={w.y} width="12" height="20" rx="2" fill="#F4A62A" className="animate-twinkle" style={{ animationDelay: `${w.delay.toFixed(2)}s` }} />
        ) : (
          <rect key={i} x={w.x} y={w.y} width="12" height="20" rx="2" fill="#0b2133" opacity="0.6" />
        ),
      )}
      <g>
        <circle cx={bx} cy={by} r="9" fill="#F4A62A" opacity="0.25" className="animate-ring" style={{ transformOrigin: `${bx}px ${by}px` }} />
        <circle cx={bx} cy={by} r="5" fill="#FFC565" />
        <path d={`M${bx} ${by - 12}v-8M${bx - 11} ${by - 8}l-5-5M${bx + 11} ${by - 8}l5-5`} stroke="#F4A62A" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
