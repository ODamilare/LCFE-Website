import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";
import CommodityCard from "@/components/sections/CommodityCard";
import CtaBand from "@/components/sections/CtaBand";
import { commodities, ngn } from "@/lib/data";

export function generateStaticParams() { return commodities.map((c) => ({ slug: c.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = commodities.find((x) => x.slug === params.slug);
  return { title: c ? c.name : "Product" };
}

export default function CommodityPage({ params }: { params: { slug: string } }) {
  const c = commodities.find((x) => x.slug === params.slug);
  if (!c) notFound();
  const related = commodities.filter((x) => x.category === c.category && x.slug !== c.slug).concat(commodities.filter((x) => x.category !== c.category)).slice(0, 3);
  return (
    <>
      <PageHero crumb={`Products / ${c.name}`} title={c.name} intro={c.summary}>
        <div className="flex flex-wrap items-center gap-8">
          <div><p className="text-sm text-white/60">Indicative price</p><p className="font-display text-4xl font-semibold">{ngn(c.price)} <span className="text-base font-normal text-white/60">/ MT</span></p></div>
          <div className="rounded-sm bg-white px-4 py-2"><Change value={c.change} /></div>
          <div className="rounded-sm bg-white px-4 py-3"><Sparkline data={c.series} up={c.change >= 0} w={160} h={40} /></div>
        </div>
      </PageHero>
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Quality grades" intro="Independent graders test every deposit against these specifications." />
            <dl className="mt-6 divide-y divide-mist border-y border-mist">
              {c.grades.map((g) => <div key={g.grade} className="grid gap-1 py-4 sm:grid-cols-3"><dt className="font-semibold">{g.grade}</dt><dd className="text-slate2 sm:col-span-2">{g.spec}</dd></div>)}
            </dl>
          </div>
          <div>
            <SectionHeading title="Contract specification" />
            <dl className="mt-6 divide-y divide-mist border-y border-mist">
              {c.contract.concat([{ label: "Symbol", value: c.symbol }, { label: "Main origin", value: c.origin }, { label: "Harvest season", value: c.season }]).map((r) => (
                <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-3"><dt className="font-semibold">{r.label}</dt><dd className="text-slate2 sm:col-span-2">{r.value}</dd></div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
      <section className="bg-paper py-16">
        <Container>
          <SectionHeading title="Other commodities" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((r) => <CommodityCard key={r.slug} c={r} />)}</div>
        </Container>
      </section>
      <CtaBand title={`Trade ${c.name.toLowerCase()} on LCFE`} body="Choose an accredited DMF and open your trading account." cta="How to trade" href="/trading" />
    </>
  );
}
