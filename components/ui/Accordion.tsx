"use client";
import { useState } from "react";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-mist border-y border-mist">
      {items.map((it, i) => (
        <div key={it.q}>
          <button
            className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium text-forest-950"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            {it.q}
            <span className={`text-2xl text-forest-700 transition-transform ${open === i ? "rotate-45" : ""}`} aria-hidden>+</span>
          </button>
          {open === i && <p className="pb-6 pr-10 leading-relaxed text-slate2">{it.a}</p>}
        </div>
      ))}
    </div>
  );
}
