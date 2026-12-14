import { Tool } from "@modelcontextprotocol/sdk/types.js";

/**
 * Lician MCP tool definitions — all read-only market data.
 */
export const TOOLS: Tool[] = [
  // Stock Prices
  {
    name: "get_stock_price",
    title: "Stock Price",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get the current stock price, daily change, volume, and market cap for a ticker symbol. Use this when users ask about current stock prices or want to know how a stock is performing today.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol (e.g., AAPL, MSFT, GOOGL)",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_historical_prices",
    title: "Historical Prices",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get historical daily price data (OHLCV) for a stock over a date range. Use this for price history, charts, or trend analysis.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        start_date: {
          type: "string",
          description: "Start date in YYYY-MM-DD format",
        },
        end_date: {
          type: "string",
          description: "End date in YYYY-MM-DD format",
        },
        limit: {
          type: "number",
          description: "Number of data points to return (default: 30)",
        },
      },
      required: ["ticker"],
    },
  },

  // Financial Statements
  {
    name: "get_income_statement",
    title: "Income Statement",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get income statement data including revenue, gross profit, operating income, net income, and EPS. Use this when users ask about a company's revenue, profits, earnings, or profitability.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        period: {
          type: "string",
          enum: ["quarterly", "annual"],
          description: "Reporting period type (default: quarterly)",
        },
        limit: {
          type: "number",
          description: "Number of periods to return (default: 4)",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_balance_sheet",
    title: "Balance Sheet",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get balance sheet data including total assets, liabilities, shareholders equity, cash, and debt. Use this when users ask about a company's financial position, assets, debt, or equity.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        period: {
          type: "string",
          enum: ["quarterly", "annual"],
          description: "Reporting period type (default: quarterly)",
        },
        limit: {
          type: "number",
          description: "Number of periods to return (default: 4)",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_cash_flow",
    title: "Cash Flow",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get cash flow statement data including operating, investing, and financing cash flows, plus free cash flow. Use this when users ask about cash generation, capital expenditures, or dividends.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        period: {
          type: "string",
          enum: ["quarterly", "annual"],
          description: "Reporting period type (default: quarterly)",
        },
        limit: {
          type: "number",
          description: "Number of periods to return (default: 4)",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_financial_metrics",
    title: "Financial Metrics",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get key financial ratios and metrics including P/E ratio, P/B ratio, ROE, ROA, debt-to-equity, margins, and dividend yield. Use this when users ask about valuation, profitability ratios, or financial health.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
      },
      required: ["ticker"],
    },
  },

  // Insider Trading
  {
    name: "get_insider_trades",
    title: "Insider Trades",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get SEC Form 4 insider trading activity showing buys and sells by executives and directors. Use this when users ask about insider trading, whether insiders are buying or selling, or executive stock transactions.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description:
            "Stock ticker symbol (optional - returns all recent trades if omitted)",
        },
        limit: {
          type: "number",
          description: "Number of trades to return (default: 50)",
        },
        transaction_type: {
          type: "string",
          enum: ["P-Purchase", "S-Sale", "A-Award", "M-Exercise"],
          description: "Filter by transaction type",
        },
      },
      required: [],
    },
  },

  // Institutional Holdings
  {
    name: "get_institutional_holders",
    title: "Institutional Holders",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get 13F institutional ownership data showing which funds and institutions hold a stock. Use this when users ask about institutional ownership, who owns a stock, or hedge fund holdings.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        limit: {
          type: "number",
          description: "Number of holders to return (default: 20)",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_investor_portfolio",
    title: "Investor Portfolio",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get all stock holdings for a specific institutional investor from their 13F filing. Use this when users ask about what stocks a specific fund or investor owns.",
    inputSchema: {
      type: "object" as const,
      properties: {
        investor: {
          type: "string",
          description:
            "Investor name (e.g., 'Berkshire Hathaway', 'Vanguard', 'BlackRock')",
        },
        limit: {
          type: "number",
          description: "Number of holdings to return (default: 50)",
        },
      },
      required: ["investor"],
    },
  },

  // Analyst Data
  {
    name: "get_analyst_ratings",
    title: "Analyst Ratings",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get analyst buy/hold/sell ratings and price targets for a stock. Use this when users ask about analyst opinions, price targets, or whether analysts recommend buying a stock.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_quant_grades",
    title: "Quant Grades",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get Lician Quant Grades for a stock: sector-relative A+..F grades for valuation, growth, profitability, momentum and EPS revisions, and a 1.00-5.00 quant rating (Strong Sell..Strong Buy) with sector and peer count. Use this when users ask whether a stock is cheap, high quality or rated well by quant factors. ETFs get no grades.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_analyst_estimates",
    title: "Analyst Estimates",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get analyst EPS and revenue estimates for upcoming quarters. Use this when users ask about earnings expectations, revenue forecasts, or analyst estimates.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        limit: {
          type: "number",
          description: "Number of quarters to return (default: 4)",
        },
      },
      required: ["ticker"],
    },
  },

  // Company Info
  {
    name: "get_company_info",
    title: "Company Info",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get company profile information including sector, industry, description, CEO, employees, and headquarters. Use this when users ask about what a company does or want general company information.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
      },
      required: ["ticker"],
    },
  },

  // News & Filings
  {
    name: "get_stock_news",
    title: "Stock News",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get recent news articles about a stock or the market. Use this when users ask about news, headlines, or recent developments for a stock.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol (optional - returns market news if omitted)",
        },
        limit: {
          type: "number",
          description: "Number of articles to return (default: 20)",
        },
      },
      required: [],
    },
  },
  {
    name: "get_sec_filings",
    title: "SEC Filings",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get SEC filings for a company including 10-K annual reports, 10-Q quarterly reports, and 8-K current reports. Use this when users ask about SEC filings or regulatory documents.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        type: {
          type: "string",
          enum: ["10-K", "10-Q", "8-K", "4", "13F"],
          description: "Filter by filing type",
        },
        limit: {
          type: "number",
          description: "Number of filings to return (default: 20)",
        },
      },
      required: ["ticker"],
    },
  },

  // Crypto
  {
    name: "get_crypto_prices",
    title: "Crypto Prices",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get current cryptocurrency prices including Bitcoin, Ethereum, and other major cryptos. Use this when users ask about crypto prices or cryptocurrency data.",
    inputSchema: {
      type: "object" as const,
      properties: {
        symbol: {
          type: "string",
          description: "Crypto symbol (e.g., BTC, ETH) - optional, returns all if omitted",
        },
      },
      required: [],
    },
  },

  // Macro
  {
    name: "get_interest_rates",
    title: "Interest Rates",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get current Treasury yields and interest rate data including fed funds rate and yields across maturities. Use this when users ask about interest rates, Treasury yields, or the yield curve.",
    inputSchema: {
      type: "object" as const,
      properties: {},
      required: [],
    },
  },

  // Company events hub (earnings calls, releases)
  {
    name: "list_company_events",
    title: "Company Events",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "List recent company events (earnings calls, releases) for a ticker from the Lician event hub.",
    inputSchema: {
      type: "object" as const,
      properties: {
        ticker: {
          type: "string",
          description: "Stock ticker symbol",
        },
        limit: {
          type: "number",
          description: "Max events to return (default: 20)",
        },
      },
      required: ["ticker"],
    },
  },
  {
    name: "get_company_event",
    title: "Company Event",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get one company event by id including documents, insights, and transcript preview.",
    inputSchema: {
      type: "object" as const,
      properties: {
        event_id: {
          type: "number",
          description: "company_events.id",
        },
      },
      required: ["event_id"],
    },
  },
  {
    name: "get_event_transcript",
    title: "Event Transcript",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get transcript segments for a company event (speaker turns or release paragraphs).",
    inputSchema: {
      type: "object" as const,
      properties: {
        event_id: {
          type: "number",
          description: "company_events.id",
        },
        limit: {
          type: "number",
          description: "Max segments (default: 100)",
        },
      },
      required: ["event_id"],
    },
  },
  {
    name: "get_event_insights",
    title: "Event Insights",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Get what-they-said / what-changed / why-it-matters insights for a company event.",
    inputSchema: {
      type: "object" as const,
      properties: {
        event_id: {
          type: "number",
          description: "company_events.id",
        },
      },
      required: ["event_id"],
    },
  },
  {
    name: "search_event_transcripts",
    title: "Search Event Transcripts",
    annotations: {
      readOnlyHint: true,
      openWorldHint: true,
      destructiveHint: false,
    },
    description:
      "Search company event transcript segments and insight headlines. Returns ticker, event_id, snippet, seq.",
    inputSchema: {
      type: "object" as const,
      properties: {
        q: {
          type: "string",
          description: "Search query (e.g. revenue, AI accelerators)",
        },
        ticker: {
          type: "string",
          description: "Optional ticker filter",
        },
        limit: {
          type: "number",
          description: "Max hits (default: 20)",
        },
      },
      required: ["q"],
    },
  },
];
