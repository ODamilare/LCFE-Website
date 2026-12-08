"use client";
import { useState } from "react";
import { steps } from "@/lib/data";

export default function TradingTabs() {
  const [tab, setTab] = useState<"sell" | "buy">("sell");
  const list = steps[tab];
  return (
    <div>
      <div role="tablist" aria-label="Trading journey" className="inline-flex rounded-sm border border-forest-800 p-1">
        {(["sell", "buy"] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`rounded-sm px-6 py-2.5 text-sm font-semibold transition-colors ${tab === t ? "bg-forest-800 text-white" : "text-forest-800 hover:bg-mist"}`}>
            {t === "sell" ? "I want to sell" : "I want to buy"}
          </button>
        ))}
      </div>
      <ol role="tabpanel" className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <li key={s.title} className="relative border-t-2 border-forest-800 pt-5">
            <span className="font-display text-3xl font-semibold text-harvest">{i + 1}</span>
            <h3 className="mt-2 text-xl font-semibold text-forest-950">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate2">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
