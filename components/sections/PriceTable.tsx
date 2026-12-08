import Link from "next/link";
import { Commodity, ngn } from "@/lib/data";
import Change from "../ui/Change";
import Sparkline from "../ui/Sparkline";

export default function PriceTable({ rows, compact = false }: { rows: Commodity[]; compact?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-sm border border-mist bg-white">
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">Indicative commodity prices</caption>
        <thead className="bg-paper text-slate2">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">Commodity</th>
            <th scope="col" className="px-5 py-3 font-medium">Symbol</th>
            <th scope="col" className="px-5 py-3 text-right font-medium">Price ({rows[0]?.unit})</th>
            <th scope="col" className="px-5 py-3 font-medium">Change</th>
            {!compact && <th scope="col" className="px-5 py-3 font-medium">Contract</th>}
            <th scope="col" className="px-5 py-3 font-medium">8-week trend</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-mist">
          {rows.map((c) => (
            <tr key={c.slug} className="hover:bg-paper">
              <td className="px-5 py-4"><Link href={`/products/${c.slug}`} className="font-semibold text-forest-800 hover:underline">{c.name}</Link></td>
              <td className="px-5 py-4 text-slate2">{c.symbol}</td>
              <td className="px-5 py-4 text-right font-semibold tabular-nums">{ngn(c.price)}</td>
              <td className="px-5 py-4"><Change value={c.change} /></td>
              {!compact && <td className="px-5 py-4 text-slate2">{c.contract[0].value}</td>}
              <td className="px-5 py-4"><Sparkline data={c.series} up={c.change >= 0} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
