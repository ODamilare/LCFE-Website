export default function Sparkline({ data, up, w = 96, h = 32 }: { data: number[]; up: boolean; w?: number; h?: number }) {
  const min = Math.min(...data), max = Math.max(...data), r = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - 3 - ((v - min) / r) * (h - 6)}`).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={up ? "Price trending up" : "Price trending down"}>
      <polyline points={pts} fill="none" stroke={up ? "#1B8250" : "#B42318"} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
