import Container from "../ui/Container";
import { stats } from "@/lib/data";

export default function StatBand() {
  return (
    <section className="border-b border-mist bg-white">
      <Container className="grid grid-cols-2 divide-mist py-10 lg:grid-cols-4 lg:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-4 lg:px-8">
            <p className="font-display text-4xl font-semibold text-forest-800">{s.value}</p>
            <p className="mt-1 text-sm text-slate2">{s.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
