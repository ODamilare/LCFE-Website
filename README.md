# LCFE Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS.

```bash
npm install
npm run dev    # http://localhost:3000
npm run build
```

- `app/` one folder per page (home, market-data, products and products/[slug], trading, membership, insights, platforms, contact)
- `components/ui/` primitives (Button, Container, PageHero, Accordion, Sparkline, Change)
- `components/sections/` reusable blocks (Header, Footer, PriceTable, CommodityCard, TradingTabs, NewsCard, PlatformCard, CtaBand)
- `lib/data.ts` all content. Prices, news and contact details are sample data; swap in live feeds and real copy.
