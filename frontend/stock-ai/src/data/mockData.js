// Illustrative NEPSE data (demo only — not real market data)

export const ticker = [
  { label: "NEPSE", change: "+1.68%", up: true },
  { label: "SENSITIVE", change: "+0.76%", up: true },
  { label: "FLOAT", change: "+0.92%", up: true },
  { label: "NABIL", change: "+1.26%", up: true },
  { label: "UPPER", change: "-1.12%", up: false },
  { label: "SENSITIVE", change: "10.00 NPT", neutral: true },
];

export const stats = [
  { label: "NEPSE INDEX", value: "2,678.42", delta: "▲ 28.54 (+1.08%)", up: true },
  { label: "SENSITIVE", value: "472.18", delta: "▲ 3.64 (+0.78%)", up: true },
  { label: "TURNOVER", value: "NPR 7.82B", delta: "Value traded" },
  { label: "SHARES TRADED", value: "18.35M", delta: "Share volume" },
  { label: "TRANSACTIONS", value: "86,412", delta: "Executed trades" },
  { label: "MARKET BREADTH", value: "168 / 67", delta: "Advances / declines", up: true },
];

export const chartRanges = ["1D", "1W", "1M", "3M", "6M", "1Y", "ALL"];
export const chartTimes = ["11:00", "12:30", "14:00", "15:00", "15:30"];

// deterministic pseudo-series so the chart looks the same each reload
export function buildSeries(range) {
  const n = { "1D": 48, "1W": 35, "1M": 30, "3M": 60, "6M": 90, "1Y": 120, ALL: 150 }[range] || 48;
  const out = [];
  let v = 2650;
  for (let i = 0; i < n; i++) {
    const wave = Math.sin(i / 3.2) * 4 + Math.cos(i / 1.7) * 2.5;
    v += 0.7 + wave * 0.35;
    out.push(Math.round(v * 100) / 100);
  }
  return out;
}

export const gainersLosers = [
  { symbol: "SHIVM", change: "+2.87%", up: true },
  { symbol: "NABIL", change: "+1.26%", up: true },
  { symbol: "UPPER", change: "-1.12%", up: false },
  { symbol: "NRIC", change: "-0.48%", up: false },
];

export const breadth = { advances: 168, declines: 67, unchanged: 11 };

export const heatmap = [
  { symbol: "NABIL", change: "+1.26%", up: true, area: "a" },
  { symbol: "UPPER", change: "-1.12%", up: false, area: "b" },
  { symbol: "NICA", change: "+0.63%", up: true, area: "c" },
  { symbol: "SHIVM", change: "+2.87%", up: true, area: "d" },
  { symbol: "NRIC", change: "-0.48%", up: false, area: "e" },
  { symbol: "HDCL", change: "+0.95%", up: true, area: "f" },
];

export const sectors = [
  { name: "Commercial banking", change: "+1.42%", up: true, cap: "NPR 680B" },
  { name: "Hydropower", change: "+0.38%", up: true, cap: "NPR 395B" },
  { name: "Finance", change: "-0.61%", up: false, cap: "NPR 72B" },
  { name: "Insurance", change: "+0.55%", up: true, cap: "NPR 440B" },
];

export const news = [
  { title: "Market closes higher as bank stocks lead gains", meta: "Market update · 15:18 NPT · Sample editorial" },
  { title: "Nabil Bank publishes quarterly results", meta: "Company announcement · Sample editorial" },
];

export const ipos = [
  { title: "Himal Solar Energy", meta: "Upcoming IPO · Illustrative offering" },
  { title: "Valley Renewables", meta: "Open IPO · Retail tranche · Sample" },
];

export const trending = [
  { symbol: "NABIL", price: "532.40", change: "+1.26%", up: true, volume: "184,220" },
  { symbol: "UPPER", price: "212.20", change: "-1.12%", up: false, volume: "1,216,400" },
  { symbol: "NICA", price: "418.20", change: "+0.63%", up: true, volume: "156,325" },
  { symbol: "SHIVM", price: "624.80", change: "+2.87%", up: true, volume: "320,100" },
];

export const screenerStocks = [
  { symbol: "NABIL", price: 532.4, change: 1.26, volume: 164220, cap: "NPR 144.0B", pe: 19.7, eps: 27.02 },
  { symbol: "UPPER", price: 212.3, change: -1.12, volume: 1210400, cap: "NPR 44.9B", pe: 32.4, eps: 6.55 },
  { symbol: "NICA", price: 418.2, change: 0.63, volume: 105125, cap: "NPR 62.4B", pe: 21.9, eps: 19.1 },
  { symbol: "SHIVM", price: 624.8, change: 2.87, volume: 320100, cap: "NPR 31.5B", pe: 28.4, eps: 22.0 },
  { symbol: "HDCL", price: 612.5, change: 0.95, volume: 45300, cap: "NPR 27.8B", pe: 24.1, eps: 25.4 },
  { symbol: "NRIC", price: 1012.0, change: -0.48, volume: 72640, cap: "NPR 51.2B", pe: 30.2, eps: 33.5 },
];

// ---------- Prediction page (demo model output) ----------
const BASE_PRICE = { NABIL: 532.4, UPPER: 212.3, NICA: 418.2, SHIVM: 624.8, HDCL: 612.5, NRIC: 1012 };
export const predictionSymbols = Object.keys(BASE_PRICE);

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// NEPSE trades Sun–Thu, so skip Friday (5) and Saturday (6)
function tradingDays(anchor, count, dir) {
  const out = [];
  const d = new Date(anchor);
  while (out.length < count) {
    d.setUTCDate(d.getUTCDate() + dir);
    const w = d.getUTCDay();
    if (w !== 5 && w !== 6) out.push(d.toISOString().slice(0, 10));
  }
  return dir < 0 ? out.reverse() : out;
}

const r2d = (n) => Math.round(n * 100) / 100;

// Fake model output. Replace this function with a fetch() to your friend's API later.
export function buildPrediction(symbol, historyDays = 60, forecastDays = 7) {
  const base = BASE_PRICE[symbol] ?? 500;
  const rnd = seeded([...symbol].reduce((a, c) => a + c.charCodeAt(0), 7));
  const anchor = "2026-12-08";

  let price = base * 0.93;
  const history = tradingDays(anchor, historyDays, -1).map((date) => {
    price += (rnd() - 0.45) * base * 0.012 + base * 0.0011;
    const actual = r2d(price);
    const predicted = r2d(actual + (rnd() - 0.5) * base * 0.01);
    return { date, actual, predicted };
  });

  const last = history[history.length - 1].actual;
  let p = last;
  const forecast = tradingDays(anchor, forecastDays, 1).map((date, i) => {
    p += base * 0.0035 + (rnd() - 0.5) * base * 0.006;
    const band = base * 0.012 * (1 + (i + 1) * 0.15);
    return { date, predicted: r2d(p), low: r2d(p - band), high: r2d(p + band) };
  });

  const n = history.length;
  const errs = history.map((h) => h.predicted - h.actual);
  const mae = errs.reduce((a, e) => a + Math.abs(e), 0) / n;
  const rmse = Math.sqrt(errs.reduce((a, e) => a + e * e, 0) / n);
  const mean = history.reduce((a, h) => a + h.actual, 0) / n;
  const ssTot = history.reduce((a, h) => a + (h.actual - mean) ** 2, 0);
  const ssRes = errs.reduce((a, e) => a + e * e, 0);
  const r2 = 1 - ssRes / ssTot;

  return {
    symbol,
    lastClose: last,
    history,
    forecast,
    metrics: { mae: r2d(mae), rmse: r2d(rmse), r2: Math.round(r2 * 1000) / 1000 },
  };
}

// ---------- Stock details (demo profile data) ----------
export const stockProfiles = {
  NABIL: { sector: "Commercial banking", bookValue: 218.4, dividend: 4.2 },
  UPPER: { sector: "Hydropower", bookValue: 112.6, dividend: 0 },
  NICA: { sector: "Commercial banking", bookValue: 196.8, dividend: 3.6 },
  SHIVM: { sector: "Manufacturing", bookValue: 205.3, dividend: 2.1 },
  HDCL: { sector: "Finance", bookValue: 178.9, dividend: 2.8 },
  NRIC: { sector: "Insurance", bookValue: 241.7, dividend: 3.1 },
};

// ---------- Trading signals (demo model output) ----------
export const signals = [
  { symbol: "SHIVM", signal: "BUY", confidence: 82, target: 655.0 },
  { symbol: "NABIL", signal: "BUY", confidence: 74, target: 548.0 },
  { symbol: "HDCL", signal: "BUY", confidence: 68, target: 631.0 },
  { symbol: "UPPER", signal: "SELL", confidence: 71, target: 203.5 },
  { symbol: "NICA", signal: "HOLD", confidence: 61, target: 421.5 },
  { symbol: "NRIC", signal: "HOLD", confidence: 57, target: 1008.0 },
];

// ---------- Media (sample editorial content) ----------
export const mediaCategories = ["All", "Market update", "Analysis", "Company news", "IPO & FPO"];

export const mediaArticles = [
  {
    id: 1,
    featured: true,
    title: "Market closes higher as bank stocks lead gains",
    category: "Market update",
    date: "2026-12-08",
    readMins: 3,
    summary: "A sample market wrap: banking shares pulled the index up while hydropower stayed mixed.",
    body: [
      "In this sample session, the NEPSE index finished higher, helped mainly by commercial banks. Trading volume stayed close to the recent average.",
      "Hydropower stocks were mixed, with a few large names slipping while smaller ones gained. Breadth stayed positive, with more advancing than declining stocks.",
      "This article is sample editorial content written for the demo. It is not a real market report.",
    ],
  },
  {
    id: 2,
    title: "Nabil Bank publishes quarterly results",
    category: "Company news",
    date: "2026-12-07",
    readMins: 2,
    summary: "A sample company announcement covering earnings per share and net profit trend.",
    body: [
      "This sample announcement shows how a quarterly result could be summarised: profit, EPS and a short comparison with the previous quarter.",
      "Readers can open the Stock details page to see how the share price has moved around the announcement.",
    ],
  },
  {
    id: 3,
    title: "How to read RSI before you buy",
    category: "Analysis",
    date: "2026-12-06",
    readMins: 4,
    summary: "RSI measures how fast a price has moved. Learn what overbought and oversold levels mean.",
    body: [
      "The Relative Strength Index (RSI) is a number between 0 and 100. Readings above 70 are usually called overbought, and readings below 30 are called oversold.",
      "RSI alone does not tell you to buy or sell. It works better together with trend indicators such as moving averages.",
      "You can see RSI on the Technical analysis page for any sample stock.",
    ],
  },
  {
    id: 4,
    title: "Hydropower stocks: what to watch this month",
    category: "Analysis",
    date: "2026-12-05",
    readMins: 5,
    summary: "Sample analysis of volume, liquidity and valuation in the hydropower sector.",
    body: [
      "Hydropower is one of the most actively traded sectors. This sample piece looks at volume, price swings and how valuations compare with banks.",
      "As always, check the company's financial report before making any decision.",
    ],
  },
  {
    id: 5,
    title: "Himal Solar Energy opens IPO for retail investors",
    category: "IPO & FPO",
    date: "2026-12-04",
    readMins: 3,
    summary: "A sample IPO notice: offer size, price per share and how to apply.",
    body: [
      "This sample notice shows what an IPO announcement page could include: the offer size, the price per unit and the application window.",
      "All names and numbers here are illustrative.",
    ],
  },
  {
    id: 6,
    title: "Valley Renewables IPO: key dates",
    category: "IPO & FPO",
    date: "2026-12-03",
    readMins: 2,
    summary: "A sample timeline of the opening date, closing date and allotment.",
    body: [
      "Investors should note the opening and closing dates and keep enough balance in their account before applying.",
      "This is sample editorial content for the demo.",
    ],
  },
  {
    id: 7,
    title: "Why trading volume matters",
    category: "Analysis",
    date: "2026-12-02",
    readMins: 3,
    summary: "A price move on high volume says more than the same move on low volume.",
    body: [
      "Volume shows how many shares changed hands. A rise on strong volume is usually more reliable than a rise on thin volume.",
      "Use the Stock screener to sort stocks by volume.",
    ],
  },
  {
    id: 8,
    title: "Insurance sector holds steady",
    category: "Market update",
    date: "2026-12-01",
    readMins: 2,
    summary: "A sample sector note: insurance stocks moved within a narrow range.",
    body: [
      "Insurance shares traded in a narrow band in this sample week, with small gains in a few large names.",
      "This article is sample editorial content.",
    ],
  },
];

// ---------- Admin dashboard (sample status data) ----------
export const adminModels = [
  { name: "LSTM price model", version: "v1.2", trained: "2026-12-01", metric: "RMSE 8.4", status: "Live" },
  { name: "ARIMA baseline", version: "v0.9", trained: "2026-11-20", metric: "RMSE 11.2", status: "Standby" },
  { name: "Signal classifier", version: "v1.0", trained: "2026-11-28", metric: "Accuracy 63%", status: "Live" },
];

export const adminFeeds = [
  { name: "NEPSE daily prices", lastSync: "2026-12-08 15:30", status: "OK" },
  { name: "Company announcements", lastSync: "2026-12-08 12:10", status: "OK" },
  { name: "IPO calendar", lastSync: "2026-12-05 09:00", status: "Delayed" },
];

export const adminActivity = [
  { time: "15:32", text: "Daily price import completed" },
  { time: "15:35", text: "Trading signals regenerated" },
  { time: "12:10", text: "Company announcements synced" },
  { time: "09:00", text: "Prediction cache cleared" },
  { time: "08:45", text: "Admin signed in (sample entry)" },
];

// ---------- Fundamentals (sample ratios) ----------
export const fundamentalsExtra = {
  NABIL: { roe: 17.8, margin: 34.2 },
  UPPER: { roe: 8.4, margin: 41.0 },
  NICA: { roe: 15.6, margin: 31.5 },
  SHIVM: { roe: 13.2, margin: 12.4 },
  HDCL: { roe: 14.8, margin: 29.0 },
  NRIC: { roe: 12.1, margin: 22.6 },
};

// ---------- IPO / FPO (sample offers) ----------
export const ipoOffers = [
  {
    id: 1, name: "Valley Renewables", type: "IPO", sector: "Hydropower", status: "Open",
    units: 1200000, price: 100, minUnits: 10, maxUnits: 100,
    opens: "2026-12-06", closes: "2026-12-10",
    note: "Sample offer for retail investors.",
  },
  {
    id: 2, name: "Everest Sample Hydro", type: "FPO", sector: "Hydropower", status: "Open",
    units: 800000, price: 140, minUnits: 10, maxUnits: 200,
    opens: "2026-12-07", closes: "2026-12-11",
    note: "Sample further public offering for existing shareholders and the public.",
  },
  {
    id: 3, name: "Himal Solar Energy", type: "IPO", sector: "Renewable energy", status: "Upcoming",
    units: 1500000, price: 100, minUnits: 10, maxUnits: 100,
    opens: "2026-12-15", closes: "2026-12-19",
    note: "Sample upcoming offer. Dates may change.",
  },
  {
    id: 4, name: "Lumbini Sample Insurance", type: "IPO", sector: "Insurance", status: "Closed",
    units: 900000, price: 100, minUnits: 10, maxUnits: 100,
    opens: "2026-11-20", closes: "2026-11-24",
    note: "Sample closed offer. Allotment completed.",
  },
  {
    id: 5, name: "Annapurna Sample Finance", type: "FPO", sector: "Finance", status: "Closed",
    units: 600000, price: 180, minUnits: 10, maxUnits: 150,
    opens: "2026-11-06", closes: "2026-11-10",
    note: "Sample closed offer.",
  },
];

// ---------- Heatmap / sectors / brokers (sample data) ----------
// cap = market cap in NPR billion
export const heatmapStocks = [
  { symbol: "NABIL", sector: "Commercial banking", cap: 144.0, change: 1.26 },
  { symbol: "NICA", sector: "Commercial banking", cap: 62.4, change: 0.63 },
  { symbol: "SBL", sector: "Commercial banking", cap: 58.0, change: 0.92 },
  { symbol: "GBIME", sector: "Commercial banking", cap: 52.5, change: -0.35 },
  { symbol: "NMB", sector: "Commercial banking", cap: 44.0, change: 0.48 },
  { symbol: "UPPER", sector: "Hydropower", cap: 44.9, change: -1.12 },
  { symbol: "BPCL", sector: "Hydropower", cap: 24.0, change: 1.45 },
  { symbol: "CHCL", sector: "Hydropower", cap: 21.0, change: 0.74 },
  { symbol: "AKPL", sector: "Hydropower", cap: 18.5, change: -0.52 },
  { symbol: "HDCL", sector: "Finance", cap: 27.8, change: 0.95 },
  { symbol: "GFCL", sector: "Finance", cap: 12.4, change: -0.61 },
  { symbol: "PROFL", sector: "Finance", cap: 8.1, change: 0.2 },
  { symbol: "NRIC", sector: "Insurance", cap: 51.2, change: -0.48 },
  { symbol: "NLIC", sector: "Insurance", cap: 38.6, change: 0.88 },
  { symbol: "SICL", sector: "Insurance", cap: 14.2, change: -0.15 },
  { symbol: "SHIVM", sector: "Manufacturing", cap: 31.5, change: 2.87 },
  { symbol: "HDL", sector: "Manufacturing", cap: 16.8, change: 1.1 },
  { symbol: "OHL", sector: "Hotels & tourism", cap: 9.4, change: -0.8 },
  { symbol: "TRH", sector: "Hotels & tourism", cap: 7.2, change: 0.35 },
];

// cap in NPR billion, turnover in NPR million
export const sectorStats = [
  { name: "Commercial banking", change1d: 1.42, change1m: 3.8, cap: 680, turnover: 2140, pe: 18.6, count: 20 },
  { name: "Hydropower", change1d: 0.38, change1m: -1.2, cap: 395, turnover: 1860, pe: 31.4, count: 60 },
  { name: "Finance", change1d: -0.61, change1m: 0.9, cap: 72, turnover: 310, pe: 22.8, count: 17 },
  { name: "Insurance", change1d: 0.55, change1m: 2.1, cap: 440, turnover: 920, pe: 27.5, count: 14 },
  { name: "Manufacturing", change1d: 1.2, change1m: 4.4, cap: 118, turnover: 480, pe: 24.9, count: 12 },
  { name: "Hotels & tourism", change1d: -0.2, change1m: -0.6, cap: 48, turnover: 150, pe: 29.7, count: 6 },
];

// volumes in thousand shares
export const brokerData = [
  { no: 58, buy: 1820, sell: 1410 },
  { no: 34, buy: 1560, sell: 1720 },
  { no: 45, buy: 1380, sell: 1190 },
  { no: 11, buy: 1250, sell: 1330 },
  { no: 28, buy: 1120, sell: 940 },
  { no: 49, buy: 980, sell: 1250 },
  { no: 52, buy: 870, sell: 790 },
  { no: 64, buy: 760, sell: 830 },
  { no: 86, buy: 690, sell: 610 },
  { no: 42, buy: 540, sell: 700 },
];

// ---------- Education (sample content) ----------
export const lessonCategories = ["All", "Basics", "Fundamental", "Technical", "Platform"];

export const lessons = [
  {
    id: "what-is-nepse", title: "What is NEPSE and how does it work?",
    category: "Basics", level: "Beginner", mins: 4,
    summary: "The market, the index and what happens when you place an order.",
    body: [
      "NEPSE, the Nepal Stock Exchange, is the market where shares of listed companies are bought and sold. Prices move as buyers and sellers agree on trades during the trading session.",
      "The NEPSE index tracks the overall direction of the market. When the index rises, most listed stocks are rising in value. When it falls, most are falling.",
      "To trade you need a DEMAT account and a broker. Every trade is matched on price and then settled after a short delay.",
    ],
  },
  {
    id: "price-charts", title: "Reading a price chart",
    category: "Technical", level: "Beginner", mins: 5,
    summary: "Trend, highs, lows and why volume matters.",
    body: [
      "A price chart plots a stock's closing price over time. The line shows the trend, and the highs and lows show how much the price swings.",
      "Volume tells you how many shares changed hands. A move with high volume is usually more meaningful than the same move with low volume.",
      "Open the Stock details page to explore the price history of a sample stock.",
    ],
  },
  {
    id: "rsi-sma", title: "RSI and moving averages explained",
    category: "Technical", level: "Intermediate", mins: 6,
    summary: "Two of the most common indicators, and how to read them together.",
    body: [
      "A simple moving average (SMA) is the average closing price over a number of days. A short SMA, such as 20 days, reacts quickly. A long SMA, such as 50 days, shows the bigger trend. When the short one crosses above the long one, traders often read it as a bullish sign.",
      "The Relative Strength Index (RSI) moves between 0 and 100. Above 70 is usually called overbought, and below 30 is called oversold.",
      "No single indicator is reliable on its own. Check several together, as the Technical analysis page does.",
    ],
  },
  {
    id: "pe-eps", title: "P/E, EPS and book value",
    category: "Fundamental", level: "Beginner", mins: 5,
    summary: "The basic numbers used to judge whether a share is expensive or cheap.",
    body: [
      "Earnings per share (EPS) is the company's profit divided by its number of shares. The price-to-earnings ratio (P/E) is the share price divided by EPS. It tells you how many rupees you pay for each rupee of yearly profit.",
      "Book value per share is the company's net worth divided by its shares. The P/B ratio compares the price with that value.",
      "A low P/E is not always a bargain. Compare a stock with others in the same sector, as the Fundamentals page does.",
    ],
  },
  {
    id: "ipo-guide", title: "How an IPO works",
    category: "Basics", level: "Beginner", mins: 4,
    summary: "From the opening notice to the allotment result.",
    body: [
      "An initial public offering (IPO) is when a company sells its shares to the public for the first time. A further public offering (FPO) is when a company that is already listed sells more shares.",
      "You apply during the opening window, within the minimum and maximum units. After the issue closes, shares are allotted and any remaining money is released.",
      "Read the official notice before applying. The IPO / FPO page shows sample offers.",
    ],
  },
  {
    id: "risk", title: "Managing risk and position size",
    category: "Basics", level: "Intermediate", mins: 5,
    summary: "How to avoid putting too much into a single stock.",
    body: [
      "Never invest money that you cannot afford to lose. Prices can fall as quickly as they rise.",
      "Spread your money across several stocks and sectors so one bad result does not hurt your whole portfolio. Decide in advance how much you are willing to lose on a single trade.",
      "Track your holdings on the Portfolio page to see how your money is spread.",
    ],
  },
  {
    id: "using-platform", title: "Using NEPSE PRO: screener, signals and prediction",
    category: "Platform", level: "Beginner", mins: 3,
    summary: "A quick tour of the main tools.",
    body: [
      "Use the Stock screener to find stocks by price, volume and valuation. Open a stock to see its details, fundamentals and technical indicators.",
      "The Price prediction and Trading signals pages show model estimates. These are estimates only, and the data in this demo is sample data.",
      "Save stocks you like to your Watchlist so you can come back to them quickly.",
    ],
  },
];

export const glossary = [
  { term: "EPS", meaning: "Earnings per share: a company's profit divided by its number of shares." },
  { term: "P/E ratio", meaning: "Share price divided by EPS. How much you pay for each rupee of yearly profit." },
  { term: "P/B ratio", meaning: "Share price divided by book value per share." },
  { term: "Book value", meaning: "A company's net worth divided by its number of shares." },
  { term: "Market cap", meaning: "Share price multiplied by the number of shares in the market." },
  { term: "Dividend", meaning: "A part of the profit paid to shareholders, as cash or extra shares." },
  { term: "Bonus share", meaning: "Extra shares given to existing shareholders instead of cash." },
  { term: "Right share", meaning: "A chance for existing shareholders to buy new shares before the public." },
  { term: "Book closure", meaning: "The date the company fixes to decide who is eligible for a dividend or right share." },
  { term: "IPO", meaning: "Initial public offering: a company sells shares to the public for the first time." },
  { term: "FPO", meaning: "Further public offering: a listed company sells more shares to the public." },
  { term: "SMA", meaning: "Simple moving average: the average closing price over a set number of days." },
  { term: "RSI", meaning: "Relative Strength Index: a 0 to 100 measure of how fast a price has moved." },
  { term: "MACD", meaning: "An indicator that compares two moving averages to show changes in momentum." },
  { term: "Volume", meaning: "The number of shares traded in a period." },
  { term: "Turnover", meaning: "The total value, in rupees, of the shares traded in a period." },
  { term: "Support and resistance", meaning: "Price levels where a stock has often stopped falling or stopped rising." },
];