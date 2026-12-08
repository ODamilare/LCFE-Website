import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { offices } from "@/lib/data";

export const metadata: Metadata = { title: "Contact & Support" };

const field = "mt-1 w-full rounded-sm border border-mist px-3 py-2.5 text-sm";

export default function Contact() {
  return (
    <>
      <PageHero crumb="Contact" title="Contact and support" intro="Reach the right team quickly for trading, membership, data or general enquiries." />
      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <form className="space-y-5 lg:col-span-7" aria-label="Contact form">
            <SectionHeading title="Send us a message" />
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">Full name<input className={field} /></label>
              <label className="text-sm font-medium">Email<input type="email" className={field} /></label>
            </div>
            <label className="block text-sm font-medium">Topic
              <select className={field}><option>Trading support</option><option>Membership</option><option>Market data</option><option>Media</option><option>Other</option></select>
            </label>
            <label className="block text-sm font-medium">Message<textarea rows={6} className={field} /></label>
            <button type="button" className="rounded-sm bg-forest-800 px-6 py-3 text-sm font-semibold text-white hover:bg-forest-900">Send message</button>
          </form>
          <aside className="space-y-8 lg:col-span-5">
            {offices.map((o) => (
              <address key={o.city} className="rounded-sm border border-mist p-6 not-italic leading-relaxed">
                <h3 className="text-xl font-semibold">{o.city}</h3>{o.address}<br />{o.phone}<br />{o.email}
              </address>
            ))}
            <div id="policies" className="rounded-sm bg-paper p-6 text-sm leading-relaxed">
              <h3 className="text-xl font-semibold">Policies and disclosures</h3>
              <p className="mt-2 text-slate2">The Lagos Commodities &amp; Futures Exchange is licensed and regulated by the Securities and Exchange Commission. Privacy Policy, Terms of Use and our accessibility statement are published here.</p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
