import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CommodityCard from "@/components/sections/CommodityCard";
import CtaBand from "@/components/sections/CtaBand";
import { commodities } from "@/lib/data";

export const metadata: Metadata = { title: "Products" };

export default function Products() {
  const groups = Array.from(new Set(commodities.map((c) => c.category)));
  return (
    <>
      <PageHero crumb="Products" title="Commodities with clear specifications" intro="Every listed commodity has defined grades, contract sizes and delivery terms, so participants know exactly what they trade." />
      {groups.map((g, i) => (
        <section key={g} className={`py-16 ${i % 2 ? "bg-paper" : ""}`}>
          <Container>
            <SectionHeading title={g} />
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{commodities.filter((c) => c.category === g).map((c) => <CommodityCard key={c.slug} c={c} />)}</div>
          </Container>
        </section>
      ))}
      <CtaBand title="Ready to trade a commodity?" body="Follow the trading guide to onboard, deposit and settle." cta="Open the trading guide" href="/trading" />
    </>
  );
}
