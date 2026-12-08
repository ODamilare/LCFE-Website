import Link from "next/link";
import { Commodity, ngn } from "@/lib/data";
import Change from "../ui/Change";
import Sparkline from "../ui/Sparkline";

export default function CommodityCard({ c }: { c: Commodity }) {
  return (
    <Link href={`/products/${c.slug}`} className="group flex flex-col justify-between rounded-sm border border-mist bg-white p-6 transition-colors hover:border-forest-700">
      <div>
        <p className="text-sm text-slate2">{c.category}</p>
        <h3 className="mt-1 text-2xl font-semibold text-forest-950">{c.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate2">{c.summary}</p>
      </div>
      <div className="mt-6 flex items-end justify-between border-t border-mist pt-4">
        <div>
          <p className="font-semibold tabular-nums">{ngn(c.price)} <span className="text-xs font-normal text-slate2">/ MT</span></p>
          <Change value={c.change} />
        </div>
        <Sparkline data={c.series} up={c.change >= 0} />
      </div>
    </Link>
  );
}
