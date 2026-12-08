import { commodities, ngn } from "@/lib/data";
import Change from "../ui/Change";

export default function PriceTicker() {
  const items = [...commodities, ...commodities];
  return (
    <div className="overflow-hidden border-b border-mist bg-paper" aria-label="Indicative commodity prices">
      <div className="flex w-max animate-ticker gap-10 py-3 pl-10 text-sm">
        {items.map((c, i) => (
          <span key={i} className="flex items-center gap-3 whitespace-nowrap">
            <span className="font-semibold text-forest-950">{c.symbol}</span>
            <span className="tabular-nums text-slate2">{ngn(c.price)}</span>
            <Change value={c.change} />
          </span>
        ))}
      </div>
    </div>
  );
}
