import Button from "../ui/Button";
import { platforms } from "@/lib/data";

export default function PlatformCard({ p }: { p: (typeof platforms)[number] }) {
  return (
    <article className="flex flex-col rounded-sm border border-mist bg-white p-7">
      <h3 className="text-2xl font-semibold text-forest-950">{p.name}</h3>
      <p className="mt-1 text-sm text-forest-700">For {p.audience.toLowerCase()}</p>
      <p className="mt-4 leading-relaxed text-slate2">{p.body}</p>
      <ul className="mt-5 space-y-2 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-forest-600" aria-hidden>✓</span>{f}</li>)}</ul>
      <p className="mt-5 border-t border-mist pt-4 text-sm text-slate2">Access: {p.access}</p>
      <div className="mt-5"><Button href="/contact" variant="secondary">Request access</Button></div>
    </article>
  );
}
