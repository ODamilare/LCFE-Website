
import Image from "next/image";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import PriceTicker from "@/components/sections/PriceTicker";
import PriceTable from "@/components/sections/PriceTable";
import StatBand from "@/components/sections/StatBand";
import CommodityCard from "@/components/sections/CommodityCard";
import NewsCard from "@/components/sections/NewsCard";
import PlatformCard from "@/components/sections/PlatformCard";
import CtaBand from "@/components/sections/CtaBand";

import { commodities, news, platforms, steps } from "@/lib/data";

export default function Home() {
  return (
    <>
      <PriceTicker />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-forest-950 text-white">
        {/* Decorative background */}
       
{/* Animated trading background */}
<div
  className="pointer-events-none absolute inset-0 overflow-hidden"
  aria-hidden="true"
>
  {/* Trading grid */}
  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:55px_55px]" />

  {/* Background glow */}
  <div className="absolute -right-20 top-0 h-[600px] w-[600px] rounded-full bg-harvest/10 blur-[130px]" />

  {/* Market chart */}
  <div className="absolute -right-16 top-10 h-[520px] w-[750px] opacity-30 lg:right-0 lg:top-0">
    <svg
      viewBox="0 0 750 520"
      fill="none"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E3A82B" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E3A82B" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E3A82B" stopOpacity="0" />
          <stop offset="50%" stopColor="#E3A82B" />
          <stop offset="100%" stopColor="#E3A82B" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Horizontal chart guides */}
      {[100, 170, 240, 310, 380, 450].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="750"
          y2={y}
          stroke="white"
          strokeOpacity="0.13"
          strokeDasharray="4 7"
        />
      ))}

      {/* Candlesticks */}
      {[
        [65, 330, 65, 40, 35],
        [115, 290, 85, 50, 30],
        [165, 315, 65, 35, 50],
        [215, 245, 95, 60, 35],
        [265, 270, 80, 40, 45],
        [315, 220, 110, 65, 35],
        [365, 245, 85, 40, 45],
        [415, 175, 100, 55, 35],
        [465, 200, 80, 40, 45],
        [515, 140, 110, 60, 35],
        [565, 165, 85, 40, 45],
        [615, 105, 110, 65, 35],
      ].map(([x, y, wick, body, offset], i) => (
        <g key={i} opacity="0.8">
          <line
            x1={x}
            y1={y - wick / 2}
            x2={x}
            y2={y + wick / 2}
            stroke={i % 3 === 0 ? "#E3A82B" : "#63C9A1"}
            strokeWidth="2"
          />
          <rect
            x={x - 7}
            y={y - offset / 2}
            width="14"
            height={body}
            rx="1"
            fill={i % 3 === 0 ? "#E3A82B" : "#63C9A1"}
            opacity="0.8"
          />
        </g>
      ))}

      {/* Trend area */}
      <path
        d="M0 390 C80 360 100 400 170 320 S270 340 330 260 S430 300 490 210 S600 240 750 90 V520 H0 Z"
        fill="url(#chartGradient)"
      />

      {/* Animated trend line */}
      <path
        className="market-line"
        d="M0 390 C80 360 100 400 170 320 S270 340 330 260 S430 300 490 210 S600 240 750 90"
        stroke="url(#lineGradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Chart highlight points */}
      {[
        [170, 320],
        [330, 260],
        [490, 210],
        [750, 90],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle
            cx={cx}
            cy={cy}
            r="5"
            fill="#E3A82B"
          />
          <circle
            cx={cx}
            cy={cy}
            r="12"
            stroke="#E3A82B"
            strokeOpacity="0.5"
            className="market-pulse"
          />
        </g>
      ))}
    </svg>
  </div>

  {/* Floating commodity labels */}
  <div className="market-float absolute right-[8%] top-[18%] hidden rounded-md border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-md md:block">
    <p className="text-[10px] uppercase tracking-widest text-white/45">
      Cocoa futures
    </p>
    <p className="mt-1 font-mono text-lg font-semibold text-harvest">
      COCOA
    </p>
    <p className="text-[10px] text-emerald-300">
      Market activity
    </p>
  </div>



  {/* Small decorative data points */}
  <div className="absolute right-[12%] top-[52%] h-2 w-2 rounded-full bg-harvest shadow-[0_0_18px_5px_rgba(227,168,43,0.4)]" />
  <div className="absolute right-[35%] top-[28%] h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_15px_4px_rgba(52,211,153,0.4)]" />
</div>

        <Container className="relative grid items-center gap-14 py-20 lg:grid-cols-12 lg:py-28">

          {/* Hero content */}
          <div className="lg:col-span-6">
            <div className="mb-7 flex items-center gap-3">
         

              <div className="h-8 w-px bg-white/20" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-harvest">
                Nigeria's Commodity Exchange
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Africa's commodity markets,
              <span className="text-harvest"> trading with confidence.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              A regulated exchange connecting producers, processors and
              investors through transparent pricing, secure settlement
              and direct access to Nigeria's agricultural value chain.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/trading" variant="light">
                Start trading
              </Button>

              <Button href="/market-data" variant="ghost">
                Explore market data
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-3 border-t border-white/15 pt-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-harvest/40 text-harvest">
                ✓
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Regulated market infrastructure
                </p>
                <p className="mt-1 text-xs text-white/50">
                  Licensed and regulated by the Securities and Exchange Commission (SEC)
                </p>
              </div>
            </div>
          </div>

          {/* Market watch */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="absolute -inset-3 rounded-lg bg-harvest/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white text-ink shadow-2xl">

                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-harvest">
                      Exchange overview
                    </p>
                    <h2 className="mt-1 text-lg font-semibold text-forest-950">
                      Market watch
                    </h2>
                  </div>

                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    Indicative prices
                  </span>
                </div>

                <div className="px-5 py-4 sm:px-6">
                  <PriceTable rows={commodities.slice(0, 5)} compact />
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
                  <span className="text-xs text-slate2">
                    Explore commodity price movements
                  </span>

                  <a
                    href="/market-data"
                    className="text-xs font-bold text-forest-900 transition hover:text-harvest"
                  >
                    Full market data →
                  </a>
                </div>
              </div>
            </div>
          </div>

        </Container>
      </section>

      {/* STATISTICS */}
      <StatBand />

      {/* COMMODITIES */}
      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              title="Commodities on the exchange"
              intro="Discover listed agricultural commodities with published grade specifications, contract terms and price history."
            />

            <Button href="/products" variant="secondary">
              Explore all products
            </Button>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {commodities.slice(0, 4).map((c) => (
              <CommodityCard key={c.slug} c={c} />
            ))}
          </div>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">

          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-harvest">
              The trading process
            </span>

            <div className="mt-4">
              <SectionHeading
                title="From farm gate to settlement in six steps"
                intro="A transparent process connecting sellers and buyers through accredited market participants, warehousing and secure settlement."
              />
            </div>

            <div className="mt-9">
              <Button href="/trading">
                Explore trading guide
              </Button>
            </div>
          </div>

          <ol className="grid gap-7 sm:grid-cols-2 lg:col-span-7">
            {steps.sell.map((s, i) => (
              <li
                key={s.title}
                className="group border-t-2 border-forest-900 pt-5 transition-colors hover:border-harvest"
              >
                <span className="font-display text-4xl font-semibold text-harvest/80">
                  0{i + 1}
                </span>

                <p className="mt-3 font-semibold text-forest-950">
                  {s.title}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* PLATFORMS */}
      <section className="bg-forest-950 py-20 text-white lg:py-28">
        <Container>
          <SectionHeading
            light
            title="Digital platforms built for every participant"
            intro="Access connected digital tools designed to support trading, market intelligence and informed participation."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {platforms.slice(0, 2).map((p) => (
              <div key={p.name} className="text-ink">
                <PlatformCard p={p} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* MARKET INTELLIGENCE */}
      <section className="bg-paper py-20 lg:py-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              title="Market intelligence"
              intro="Stay informed with announcements, analysis, research and developments across the commodity market."
            />

            <Button href="/insights" variant="secondary">
              View all insights
            </Button>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.slice(0, 3).map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </div>
        </Container>
      </section>

      {/* CALL TO ACTION */}
      <CtaBand
        title="Join Nigeria's regulated commodities market"
        body="Become a broker, depository member or trading participant and connect with buyers and sellers nationwide."
        cta="Become a member"
        href="/membership#apply"
        second={{ label: "Talk to us", href: "/contact" }}
      />
    </>
  );
}
