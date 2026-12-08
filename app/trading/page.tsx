import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import TradingTabs from "@/components/sections/TradingTabs";
import CtaBand from "@/components/sections/CtaBand";
import { faqs } from "@/lib/data";

export const metadata: Metadata = { title: "Trading Guide" };

const docs = [
  { t: "Commodity deposits", b: "Goods are received, weighed, sampled and graded at an accredited warehouse before any receipt is issued." },
  { t: "Warehouse receipts", b: "An electronic receipt records quantity, grade and ownership. It can be traded, pledged or redeemed." },
  { t: "Documentation", b: "Identification, business registration and mandate forms are completed through your DMF." },
  { t: "Settlement", b: "Payment and receipt transfer complete on T+2 through the exchange's clearing process." },
];

export default function Trading() {
  return (
    <>
      <PageHero crumb="Trading" title="Interactive trading guide" intro="Choose whether you are selling or buying and follow each step from onboarding to settlement." />
      <section className="py-16"><Container><TradingTabs /></Container></section>
      <section className="bg-paper py-16">
        <Container>
          <SectionHeading title="Documents, deposits and settlement" intro="What to prepare before your first trade." />
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {docs.map((d) => <div key={d.t} className="rounded-sm border border-mist bg-white p-6"><h3 className="text-xl font-semibold text-forest-950">{d.t}</h3><p className="mt-2 text-sm leading-relaxed text-slate2">{d.b}</p></div>)}
          </div>
        </Container>
      </section>
      <section id="faq" className="py-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading title="Frequently asked questions" intro="Can't find an answer? Our support desk can help." /></div>
          <div className="lg:col-span-8"><Accordion items={faqs} /></div>
        </Container>
      </section>
      <CtaBand title="Start with an accredited DMF" body="Your DMF handles onboarding, your account and your first deposit." cta="Find a member" href="/membership" second={{ label: "Contact support", href: "/contact" }} />
    </>
  );
}
