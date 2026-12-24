export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
    imageAlt: string;
    imagePosition?: "top" | "center" | "bottom";
  repoUrl: string;
  liveUrl?: string;
};

export const projects: Project[] = [
    {
    title: "Stock Market Scanner",
    description:
      "Real-time momentum scanner for U.S. stocks. A live news stream and an always-on scan of about 10,000 stocks check price, gain, relative volume, float, and fresh news, then send Telegram alerts within seconds, including early-mover alerts scored on all five criteria. Multiple data sources with fallback and 76 automated tests.",
    tech: ["Node.js", "Express", "React", "WebSockets", "Alpaca API", "Telegram API"],
    image: "/projects/stock-scanner.jpg",
    imageAlt: "Stock Market Scanner showing live momentum results filtered by price, gain, relative volume, float, and news",
    repoUrl: "https://github.com/mnoorzai21/stock-scanner",
    liveUrl: "https://mnoorzai21.github.io/stock-scanner/",
  },
  {
    title: "TradeLens",
    description:
      "Full-stack trading journal for day traders. Log trades and see what actually makes money: exact-decimal P/L, win rate, expectancy, R-multiples, and max drawdown, with a read-only demo account to try.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Better Auth"],
    image: "/projects/tradelens.jpg",
    imageAlt: "TradeLens dashboard showing performance stats, results by setup, and the cost of each trading mistake",
    repoUrl: "https://github.com/mnoorzai21/tradelens",
    liveUrl: "https://tradelens-mnoorzai.vercel.app",
  },
    {
    title: "Day Trading Dashboard",
    description:
      "Real-time dashboard for small-cap momentum trading. Scans about 5,800 U.S. stocks every 30 seconds for the 5 Pillars setup, streams live quotes, charts, Level 2 and Time & Sales from the Schwab Trader API, tags breaking news by catalyst, and alerts on new setups. The live demo runs on simulated data, no keys needed.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "WebSockets", "Schwab API"],
    image: "/projects/day-trading-dashboard.jpg",
    imageAlt: "Day Trading Dashboard in demo mode showing a watchlist, a chart with key levels, the 5 Pillars scanner, Level 2, Time & Sales and news",
    repoUrl: "https://github.com/mnoorzai21/day-trading-dashboard",
    liveUrl: "https://day-trading-dashboard-three.vercel.app/",
  },
  {
    title: "Book Search",
    description:
      "Full-stack reading-list app built on the Google Books API. Users can search for books, sign up, and save a personal reading list.",
    tech: ["React", "Apollo GraphQL", "Express", "MongoDB Atlas", "JWT Auth"],
    image: "/projects/book-search.jpg",
    imageAlt: "Book Search showing results for 'How to Day Trade for a Living' with book covers and descriptions",
    repoUrl: "https://github.com/mnoorzai21/book-searchjet-mnn",
    liveUrl: "https://mnoorzai21.github.io/book-searchjet-mnn/",
  },
  {
    title: "Weather Dashboard",
    description:
      "Search any city for current conditions and a five-day forecast, with search history saved between visits.",
    tech: ["JavaScript", "Express", "OpenWeatherMap API"],
    image: "/projects/weather-dashboard.jpg",
    imageAlt: "Screenshot of the Weather Dashboard showing a five-day forecast",
    imagePosition: "center",
    repoUrl: "https://github.com/mnoorzai21/weather-dashboard-mnn",
    liveUrl: "https://mnoorzai21.github.io/weather-dashboard-mnn/",
  },
];