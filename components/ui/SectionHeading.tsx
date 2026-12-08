export default function SectionHeading({ title, intro, light = false }: { title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className={`text-3xl sm:text-4xl font-semibold leading-tight ${light ? "text-white" : "text-forest-950"}`}>{title}</h2>
      {intro && <p className={`mt-3 text-base leading-relaxed ${light ? "text-white/75" : "text-slate2"}`}>{intro}</p>}
    </div>
  );
}
