import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsCard from "@/components/sections/NewsCard";
import { bulletins, news } from "@/lib/data";

export const metadata: Metadata = { title: "News & Insights" };

export default function Insights() {
  const cats = Array.from(new Set(news.map((n) => n.category)));
  return (
    <>
      <PageHero crumb="Insights" title="News, research and the Weekly Bulletin" intro="Exchange announcements, market analysis, regulatory updates and industry research." />
      <section className="py-16">
        <Container>
          <div className="mb-8 flex flex-wrap gap-2" aria-label="Categories">{cats.map((c) => <span key={c} className="rounded-full border border-mist px-4 py-1.5 text-sm text-forest-800">{c}</span>)}</div>
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2"><NewsCard item={news[0]} featured /></div>
            <NewsCard item={news[1]} />
            {news.slice(2).map((n) => <NewsCard key={n.slug} item={n} />)}
          </div>
        </Container>
      </section>
      <section id="bulletin" className="bg-paper py-16">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading title="Weekly Bulletin" intro="A weekly summary of price movements, market highlights and exchange notices, delivered every Friday." />
            <form className="mt-6 flex max-w-md" aria-label="Subscribe">
              <label htmlFor="b-email" className="sr-only">Email address</label>
              <input id="b-email" type="email" placeholder="you@company.com" className="w-full rounded-l-sm border border-mist px-3 py-3 text-sm" />
              <button type="button" className="rounded-r-sm bg-forest-800 px-5 text-sm font-semibold text-white">Subscribe</button>
            </form>
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-xl font-semibold">Previous editions</h3>
            <ul className="mt-4 divide-y divide-mist border-y border-mist bg-white">
              {bulletins.map((b) => <li key={b.edition} className="flex flex-wrap justify-between gap-2 p-4"><span><span className="font-semibold">{b.edition}</span> <span className="text-slate2">· {b.note}</span></span><span className="text-sm text-slate2">{b.date}</span></li>)}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
