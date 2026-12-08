import { news } from "@/lib/data";

export default function NewsCard({ item, featured = false }: { item: (typeof news)[number]; featured?: boolean }) {
  return (
    <article className={`flex flex-col rounded-sm border border-mist bg-white p-6 ${featured ? "lg:p-8" : ""}`}>
      <p className="text-sm text-forest-700">{item.category} · <span className="text-slate2">{item.date}</span></p>
      <h3 className={`mt-3 font-semibold text-forest-950 ${featured ? "text-3xl" : "text-xl"}`}>{item.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate2">{item.excerpt}</p>
      <span className="mt-5 text-sm font-semibold text-forest-800">Read article</span>
    </article>
  );
}
