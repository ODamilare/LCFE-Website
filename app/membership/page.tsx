import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { memberCategories, memberServices, memberSteps } from "@/lib/data";

export const metadata: Metadata = { title: "Membership" };

export default function Membership() {
  return (
    <>
      <PageHero crumb="Membership" title="Join the exchange" intro="Membership categories, eligibility and the application route, set out in one place for prospective and existing members.">
        <Button href="#apply" variant="light">Start an application</Button>
      </PageHero>
      <section className="py-16">
        <Container>
          <SectionHeading title="Membership categories" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {memberCategories.map((m) => (
              <article key={m.name} className="rounded-sm border border-mist p-7">
                <h3 className="text-2xl font-semibold text-forest-950">{m.name}</h3>
                <p className="mt-2 leading-relaxed text-slate2">{m.body}</p>
                <p className="mt-4 border-t border-mist pt-4 text-sm"><span className="font-semibold">Eligibility: </span>{m.eligibility}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section id="apply" className="bg-paper py-16">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="How to apply" />
            <ol className="mt-8 space-y-5">
              {memberSteps.map((s, i) => <li key={s} className="flex gap-4"><span className="font-display text-2xl font-semibold text-harvest">{i + 1}</span><span className="pt-1 font-medium">{s}</span></li>)}
            </ol>
          </div>
          <div>
            <SectionHeading title="Member services" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">{memberServices.map((s) => <li key={s} className="rounded-sm border border-mist bg-white p-4 text-sm font-medium">{s}</li>)}</ul>
          </div>
        </Container>
      </section>
      <section className="py-16">
        <Container>
          <SectionHeading title="Announcements" />
          <ul className="mt-6 divide-y divide-mist border-y border-mist">
            {["Updated fee schedule effective next quarter", "Annual member compliance returns due", "New warehouse accreditation standards published"].map((a, i) => (
              <li key={a} className="flex justify-between gap-4 py-4"><span className="font-medium">{a}</span><span className="text-sm text-slate2">{["28 Nov", "20 Nov", "11 Nov"][i]} 2026</span></li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
