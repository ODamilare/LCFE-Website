export default function Change({ value }: { value: number }) {
  const up = value >= 0;
  return (
    <span className={`inline-flex items-center gap-1 font-semibold tabular-nums ${up ? "text-forest-600" : "text-[#B42318]"}`}>
      <span aria-hidden>{up ? "▲" : "▼"}</span>
      {Math.abs(value).toFixed(1)}%
      <span className="sr-only">{up ? "up" : "down"}</span>
    </span>
  );
}
