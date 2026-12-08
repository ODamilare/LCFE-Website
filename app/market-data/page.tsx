import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import PriceTable from "@/components/sections/PriceTable";
import NewsCard from "@/components/sections/NewsCard";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";
import { commodities, news, ngn } from "@/lib/data";

export const metadata: Metadata = { title: "Market Data Centre" };

export default function MarketData() {
  const sorted = [...commodities].sort((a, b) => b.change - a.change);
  return (
    <>
      <PageHero crumb="Market data" title="Market Data Centre" intro="Prices, trends and reports for every listed commodity, in one place. Prices shown are indicative sample data." />
      <section className="py-16">
        <Container>
          <SectionHeading title="Today's prices" intro="Select a commodity for its specification, contract terms and history." />
          <div className="mt-8"><PriceTable rows={commodities} /></div>
        </Container>
      </section>
      <section className="bg-paper py-16">
        <Container className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Top gainers</h2>
            <ul className="mt-5 divide-y divide-mist rounded-sm border border-mist bg-white">
              {sorted.slice(0, 3).map((c) => <li key={c.slug} className="flex items-center justify-between p-4"><span className="font-medium">{c.name}</span><span className="flex items-center gap-4"><span className="tabular-nums text-slate2">{ngn(c.price)}</span><Change value={c.change} /></span></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Top decliners</h2>
            <ul className="mt-5 divide-y divide-mist rounded-sm border border-mist bg-white">
              {sorted.slice(-3).reverse().map((c) => <li key={c.slug} className="flex items-center justify-between p-4"><span className="font-medium">{c.name}</span><span className="flex items-center gap-4"><span className="tabular-nums text-slate2">{ngn(c.price)}</span><Change value={c.change} /></span></li>)}
            </ul>
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeading title="Price trends" intro="Eight-week movement for each commodity." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {commodities.map((c) => (
              <div key={c.slug} className="rounded-sm border border-mist p-5">
                <p className="font-semibold">{c.name}</p>
                <div className="mt-3"><Sparkline data={c.series} up={c.change >= 0} w={200} h={56} /></div>
                <p className="mt-2 text-sm text-slate2">{ngn(c.series[0])} to {ngn(c.price)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-paper py-16">
        <Container>
          <SectionHeading title="Market reports" />
          <div className="mt-8 grid gap-5 md:grid-cols-3">{news.filter((n) => n.category === "Market analysis" || n.category === "Industry research" || n.category === "Exchange announcements").map((n) => <NewsCard key={n.slug} item={n} />)}</div>
        </Container>
      </section>
    </>
  );
}
