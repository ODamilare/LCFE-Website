// Prices, volumes and news are illustrative sample data. Replace with live feeds from the LCFE market-data API.

export type Commodity = {
  slug: string; name: string; category: "Cash crops" | "Grains" | "Oilseeds & legumes" | "Spices";
  symbol: string; price: number; change: number; unit: string; series: number[];
  summary: string; grades: { grade: string; spec: string }[];
  contract: { label: string; value: string }[]; origin: string; season: string;
};

export const commodities: Commodity[] = [
  { slug: "sesame", name: "Sesame Seed", category: "Oilseeds & legumes", symbol: "SSM", price: 2150000, change: 1.8, unit: "₦ / MT",
    series: [2010, 2030, 2020, 2060, 2090, 2080, 2120, 2150].map((n) => n * 1000),
    summary: "Nigeria's leading export oilseed, graded on purity, oil content and moisture for confectionery and crushing markets.",
    grades: [{ grade: "Grade A", spec: "Purity 99%+, moisture ≤ 6%, free fatty acid ≤ 1.5%" }, { grade: "Grade B", spec: "Purity 98%+, moisture ≤ 7%, free fatty acid ≤ 2.5%" }],
    contract: [{ label: "Contract size", value: "30 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Jigawa, Benue, Nasarawa, Kogi", season: "October – January" },
  { slug: "cocoa", name: "Cocoa Beans", category: "Cash crops", symbol: "CCA", price: 8450000, change: -0.9, unit: "₦ / MT",
    series: [8700, 8650, 8580, 8610, 8520, 8490, 8470, 8450].map((n) => n * 1000),
    summary: "Fermented and dried cocoa beans for the global chocolate and cocoa-butter value chain.",
    grades: [{ grade: "Grade 1", spec: "Moisture ≤ 7.5%, defective beans ≤ 3%, fully fermented" }, { grade: "Grade 2", spec: "Moisture ≤ 7.5%, defective beans ≤ 5%" }],
    contract: [{ label: "Contract size", value: "10 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Ondo, Cross River, Ogun, Osun", season: "October – March (main crop)" },
  { slug: "cashew", name: "Raw Cashew Nuts", category: "Cash crops", symbol: "CSH", price: 1180000, change: 0.6, unit: "₦ / MT",
    series: [1140, 1150, 1145, 1160, 1170, 1165, 1175, 1180].map((n) => n * 1000),
    summary: "Raw in-shell cashew supplying domestic and international kernel processors.",
    grades: [{ grade: "Grade A", spec: "Nut count ≤ 180/kg, outturn ≥ 48 lbs/80 kg bag" }, { grade: "Grade B", spec: "Nut count ≤ 200/kg, outturn ≥ 44 lbs/80 kg bag" }],
    contract: [{ label: "Contract size", value: "20 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Kogi, Enugu, Oyo, Kwara", season: "February – May" },
  { slug: "ginger", name: "Dried Ginger", category: "Spices", symbol: "GNG", price: 1640000, change: 2.4, unit: "₦ / MT",
    series: [1520, 1540, 1560, 1550, 1590, 1610, 1620, 1640].map((n) => n * 1000),
    summary: "Split and dried ginger rhizomes for spice, beverage and pharmaceutical use.",
    grades: [{ grade: "Split – Grade 1", spec: "Moisture ≤ 10%, foreign matter ≤ 1%" }, { grade: "Split – Grade 2", spec: "Moisture ≤ 11%, foreign matter ≤ 2%" }],
    contract: [{ label: "Contract size", value: "20 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Kaduna, Nasarawa, Gombe", season: "December – March" },
  { slug: "soybean", name: "Soybeans", category: "Oilseeds & legumes", symbol: "SYB", price: 780000, change: -0.4, unit: "₦ / MT",
    series: [800, 795, 790, 792, 786, 784, 782, 780].map((n) => n * 1000),
    summary: "Whole soybeans for feed, edible-oil crushing and food processing.",
    grades: [{ grade: "Grade 1", spec: "Moisture ≤ 13%, foreign matter ≤ 2%, damaged ≤ 3%" }, { grade: "Grade 2", spec: "Moisture ≤ 13%, foreign matter ≤ 3%, damaged ≤ 5%" }],
    contract: [{ label: "Contract size", value: "30 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Benue, Kaduna, Niger", season: "October – December" },
  { slug: "maize", name: "Maize (White)", category: "Grains", symbol: "MZW", price: 560000, change: 1.1, unit: "₦ / MT",
    series: [530, 535, 540, 538, 548, 552, 556, 560].map((n) => n * 1000),
    summary: "Staple grain for milling, brewing and poultry-feed manufacturers.",
    grades: [{ grade: "Grade 1", spec: "Moisture ≤ 13%, aflatoxin ≤ 10 ppb, broken ≤ 2%" }, { grade: "Grade 2", spec: "Moisture ≤ 14%, aflatoxin ≤ 20 ppb, broken ≤ 4%" }],
    contract: [{ label: "Contract size", value: "50 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Kaduna, Niger, Kano, Plateau", season: "September – November" },
  { slug: "paddy-rice", name: "Paddy Rice", category: "Grains", symbol: "PDR", price: 690000, change: 0.3, unit: "₦ / MT",
    series: [675, 678, 680, 684, 682, 686, 688, 690].map((n) => n * 1000),
    summary: "Unmilled rice for domestic millers supplying Nigeria's growing local-rice market.",
    grades: [{ grade: "Grade 1", spec: "Moisture ≤ 14%, purity ≥ 96%, immature grain ≤ 3%" }, { grade: "Grade 2", spec: "Moisture ≤ 14%, purity ≥ 94%, immature grain ≤ 5%" }],
    contract: [{ label: "Contract size", value: "30 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Kebbi, Ebonyi, Niger, Kano", season: "October – December" },
  { slug: "sorghum", name: "Sorghum", category: "Grains", symbol: "SRG", price: 520000, change: -1.2, unit: "₦ / MT",
    series: [545, 540, 538, 536, 530, 528, 524, 520].map((n) => n * 1000),
    summary: "Drought-tolerant grain used in brewing, milling and animal feed.",
    grades: [{ grade: "Grade 1", spec: "Moisture ≤ 13%, foreign matter ≤ 2%, damaged ≤ 3%" }, { grade: "Grade 2", spec: "Moisture ≤ 14%, foreign matter ≤ 3%, damaged ≤ 5%" }],
    contract: [{ label: "Contract size", value: "50 MT" }, { label: "Trading unit", value: "Kilogram" }, { label: "Delivery", value: "Accredited warehouse" }, { label: "Settlement", value: "T+2" }],
    origin: "Kano, Kaduna, Borno, Yobe", season: "October – January" },
];

export const stats = [
  { value: "8", label: "Commodities listed" },
  { value: "36", label: "States with accredited warehouses" },
  { value: "T+2", label: "Standard settlement cycle" },
  { value: "SEC", label: "Licensed and regulated" },
];

export const steps = {
  sell: [
    { title: "Select an accredited DMF", body: "Choose a Depository Member Firm (DMF) licensed to receive, grade and store your commodity." },
    { title: "Apply for onboarding", body: "Submit identification and business documents through your chosen DMF." },
    { title: "Open a trading account", body: "Your DMF opens a trading account linked to the exchange's central depository." },
    { title: "Deposit commodities in a warehouse", body: "Goods are weighed, sampled and graded. You receive an electronic warehouse receipt." },
    { title: "Give a selling mandate", body: "Instruct your broker with your quantity, grade and price terms." },
    { title: "Trade and settle", body: "The broker executes on the platform and proceeds are paid to your account on T+2." },
  ],
  buy: [
    { title: "Select an accredited DMF", body: "Choose a DMF to open and manage your buyer account." },
    { title: "Open a trading account", body: "Complete KYC and receive your trading credentials." },
    { title: "Give a buying mandate and fund your account", body: "State commodity, grade, quantity and limit price, then fund your account." },
    { title: "Broker executes the purchase", body: "Your broker places the order and confirms the match on the trading platform." },
    { title: "Payment is settled", body: "Funds move to the seller and ownership of the warehouse receipt transfers to you." },
    { title: "Take delivery or resell", body: "Collect the goods from the warehouse or trade the receipt again on the exchange." },
  ],
};

export const faqs = [
  { q: "Who can trade on the exchange?", a: "Individuals, farmer groups, aggregators, processors and institutions can trade through a licensed broker once onboarded by an accredited DMF." },
  { q: "What is an electronic warehouse receipt?", a: "A digital title document issued when commodities are deposited and graded in an accredited warehouse. It can be traded, pledged or redeemed for delivery." },
  { q: "How long does settlement take?", a: "Standard settlement is T+2: payment and transfer of the warehouse receipt complete two business days after the trade." },
  { q: "What does it cost to trade?", a: "Fees cover broker commission, warehouse storage, grading and exchange levies. The current schedule is published in the Members area." },
  { q: "How are quality grades verified?", a: "Independent graders sample every deposit against the published commodity specifications before a receipt is issued." },
];

export const memberCategories = [
  { name: "Brokers & dealers", body: "SEC-registered firms that execute buy and sell orders for clients.", eligibility: "SEC registration, minimum capital, compliance officer" },
  { name: "Depository Member Firms", body: "Accredited custodians that onboard clients, operate warehouses and issue receipts.", eligibility: "Accreditation, warehouse certification, insurance cover" },
  { name: "Clearing & settlement banks", body: "Banks that hold margin and settle trades through the exchange.", eligibility: "CBN licence, settlement account with the exchange" },
  { name: "Trading participants", body: "Producers, processors, exporters and institutional investors trading through members.", eligibility: "Valid KYC, nominated broker and DMF" },
];

export const memberSteps = ["Confirm your category and eligibility", "Submit the application and supporting documents", "Due diligence and regulatory review", "Sign the membership agreement", "Technical onboarding and go-live"];

export const memberServices = ["Rulebook and trading procedures", "Fee schedule and circulars", "Member announcements", "Training and certification", "Market surveillance notices", "Support desk"];

export const news = [
  { slug: "n1", category: "Exchange announcements", date: "28 Nov 2026", title: "Exchange extends trading hours for agricultural contracts", excerpt: "Trading sessions now run later in the day to accommodate more brokers and regional participants." },
  { slug: "n2", category: "Market analysis", date: "24 Nov 2026", title: "Sesame prices firm as export demand builds ahead of year-end", excerpt: "Higher offtake from processors is lifting prices across Grade A lots in northern warehouses." },
  { slug: "n3", category: "Regulatory updates", date: "19 Nov 2026", title: "SEC issues updated guidance on commodities market participants", excerpt: "The circular clarifies onboarding and reporting duties for brokers and depository member firms." },
  { slug: "n4", category: "Industry research", date: "12 Nov 2026", title: "Warehouse receipts and access to finance for smallholders", excerpt: "How receipt-backed lending is reducing post-harvest losses and improving farmer incomes." },
  { slug: "n5", category: "Partnerships", date: "05 Nov 2026", title: "LCFE and development partners expand warehouse network", excerpt: "New accredited facilities extend exchange access to more producing regions." },
  { slug: "n6", category: "Events", date: "30 Oct 2026", title: "Annual commodities conference opens registration", excerpt: "Policy makers, traders and processors gather to discuss the next phase of market development." },
];

export const bulletins = [
  { edition: "Edition 47", date: "28 Nov 2026", note: "Harvest outlook, sesame and cocoa movers" },
  { edition: "Edition 46", date: "21 Nov 2026", note: "Warehouse receipts and finance" },
  { edition: "Edition 45", date: "14 Nov 2026", note: "Grain price review and regulatory notes" },
  { edition: "Edition 44", date: "07 Nov 2026", note: "Ginger and cashew supply watch" },
];

export const platforms = [
  { name: "Trading Platform", audience: "Brokers and dealers", body: "Electronic order matching with real-time price feeds, order books and trade confirmations.",
    features: ["Live order book", "Order types and limits", "Trade confirmations"], access: "Requires a broker account and issued credentials" },
  { name: "Market Data Centre", audience: "Traders, analysts and researchers", body: "Live and historical prices, trend charts and downloadable reports for every listed commodity.",
    features: ["Live prices", "Historical series", "Report downloads"], access: "Open to the public" },
  { name: "Market+ Show", audience: "Investors and the public", body: "Video episodes that explain market movements, commodity fundamentals and trading practice.",
    features: ["Weekly episodes", "Expert interviews", "Explainer series"], access: "Open to the public" },
  { name: "Warehouse Receipt System", audience: "DMFs, depositors and lenders", body: "Issue, transfer and track electronic warehouse receipts across accredited facilities.",
    features: ["Receipt issuance", "Ownership transfer", "Collateral tracking"], access: "Requires DMF or depositor onboarding" },
];

export const offices = [
  { city: "Lagos (Head Office)", address: "Plot 1, Commodities Close, Victoria Island, Lagos", phone: "+234 (0) 000 000 0000", email: "info@lcfe.example" },
  { city: "Abuja", address: "Central Business District, Abuja", phone: "+234 (0) 000 000 0001", email: "abuja@lcfe.example" },
];

export const nav = [
  { label: "Market data", href: "/market-data" },
  { label: "Products", href: "/products" },
  { label: "Trading", href: "/trading" },
  { label: "Membership", href: "/membership" },
  { label: "Insights", href: "/insights" },
  { label: "Platforms", href: "/platforms" },
];

export const ngn = (n: number) => "₦" + n.toLocaleString("en-NG");
