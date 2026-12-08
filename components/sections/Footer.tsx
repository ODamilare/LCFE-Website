import Link from "next/link";
import Container from "../ui/Container";
import { Logo } from "./Header";
import { nav, offices } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-white/80">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">Nigeria's regulated commodities exchange, connecting producers, processors and investors to transparent, efficient markets.</p>
          <form className="mt-6 flex max-w-sm" aria-label="Weekly bulletin signup">
            <label htmlFor="email" className="sr-only">Email address</label>
            <input id="email" type="email" placeholder="Email for the Weekly Bulletin" className="w-full rounded-l-sm border-0 px-3 py-2.5 text-sm text-ink" />
            <button type="button" className="rounded-r-sm bg-harvest px-4 text-sm font-semibold text-ink">Subscribe</button>
          </form>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-sans text-sm font-semibold text-white">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm">{nav.map((n) => <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>)}</ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="font-sans text-sm font-semibold text-white">Support</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contact us</Link></li>
            <li><Link href="/trading#faq" className="hover:text-white">Trading FAQs</Link></li>
            <li><Link href="/membership" className="hover:text-white">Member services</Link></li>
          </ul>
        </div>
        <div className="space-y-5 text-sm md:col-span-4">
          <h3 className="font-sans text-sm font-semibold text-white">Offices</h3>
          {offices.map((o) => (
            <address key={o.city} className="not-italic leading-relaxed"><span className="font-medium text-white">{o.city}</span><br />{o.address}<br />{o.phone} · {o.email}</address>
          ))}
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Lagos Commodities &amp; Futures Exchange. Licensed and regulated by the SEC.</p>
          <p className="flex gap-5"><Link href="/contact#policies">Privacy Policy</Link><Link href="/contact#policies">Terms of Use</Link><Link href="/contact#policies">Accessibility</Link></p>
        </Container>
      </div>
    </footer>
  );
}
