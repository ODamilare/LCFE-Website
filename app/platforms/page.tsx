import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import PlatformCard from "@/components/sections/PlatformCard";
import CtaBand from "@/components/sections/CtaBand";
import { platforms } from "@/lib/data";

export const metadata: Metadata = { title: "Digital Platforms" };

const faq = [
  { q: "How do I get access to the Trading Platform?", a: "Access is issued through your broker after onboarding. Contact your broker or our support desk to activate credentials." },
  { q: "Are the Market Data Centre and Market+ Show free?", a: "Yes. Both are open to the public. Downloadable reports may require a free registration." },
  { q: "Which devices are supported?", a: "All platforms work on current desktop and mobile browsers." },
];

export default function Platforms() {
  return (
    <>
      <PageHero crumb="Platforms" title="Digital platforms" intro="Each platform has a clear purpose, a defined audience and a direct route to access." />
      <section className="py-16">
        <Container>
          <SectionHeading title="Choose a platform" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">{platforms.map((p) => <PlatformCard key={p.name} p={p} />)}</div>
        </Container>
      </section>
      <section className="bg-paper py-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading title="Platform FAQs" /></div>
          <div className="lg:col-span-8"><Accordion items={faq} /></div>
        </Container>
      </section>
      <CtaBand title="Need help choosing?" body="Our support team can match you to the right platform and access route." cta="Contact support" href="/contact" />
    </>
  );
}
