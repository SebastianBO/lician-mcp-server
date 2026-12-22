# Lician MCP server

[![Lician MCP server](https://glama.ai/mcp/servers/SebastianBO/lician-mcp-server/badges/score.svg)](https://glama.ai/mcp/servers/SebastianBO/lician-mcp-server)

Read-only US stock research data for AI assistants, over the [Model Context Protocol](https://modelcontextprotocol.io):
SEC financial statements and filings, what changed between filings, insider trades (Form 4), 13F holdings, earnings
verified against SEC filings and the stock's reaction, FINRA short interest and short volume, Lician Quant grades and
screener, and earnings call transcripts, guidance and management track records.

Every answer comes from [Lician](https://lician.com)'s own tables, built from public filings and market data, and
carries its source. Lician makes no predictions and gives no investment advice.

- Remote server (recommended): **`https://lician.com/mcp`**: streamable HTTP, 47 tools, sign in with a Lician account
- npm package (stdio): **`@lician/mcp-server`**: runs on your machine and calls the [Lician API](https://lician.com/developers) with an API key
- Page with install buttons, example transcripts and live coverage figures: [lician.com/mcp](https://lician.com/mcp)
- Registry name: `io.github.SebastianBO/financial-data`

## Install

### Remote server (sign in, no key to copy)

Add `https://lician.com/mcp` as a remote MCP server. The client opens the Lician sign-in (OAuth 2.1) the first time a
tool is called. Listing the tools needs no account; data calls use prepaid credits ($5 for 5,000 requests, no expiry) or a monthly plan.

| Client | How |
|---|---|
| Claude (claude.ai, Claude Desktop) | Customize → Connectors → Add custom connector → paste `https://lician.com/mcp`, then sign in to Lician |
| ChatGPT | Plugins → + → Add custom MCP server → paste `https://lician.com/mcp`, choose OAuth, sign in (Business, Enterprise and Edu workspaces; check your plan for others) |
| Claude Code | `claude mcp add --transport http lician https://lician.com/mcp`, then `/mcp` and sign in |
| Cursor | One-click install on [lician.com/mcp](https://lician.com/mcp), or add `{"mcpServers": {"lician": {"url": "https://lician.com/mcp"}}}` to `.cursor/mcp.json` |
| VS Code (Copilot agent mode) | `code --add-mcp '{"name":"lician","type":"http","url":"https://lician.com/mcp"}'` |
| Gemini CLI | `gemini mcp add --transport http lician https://lician.com/mcp` |

Prefer a key? Send it with the remote server instead of signing in: header `X-API-Key: lc_…` (or
`Authorization: Bearer lc_…`). Example for clients that take headers:

```json
{
  "mcpServers": {
    "lician": {
      "url": "https://lician.com/mcp",
      "headers": { "X-API-Key": "lc_your_key" }
    }
  }
}
```

`https://lician.com/api/mcp` is the same server under its older address.

### npm package (stdio)

Needs Node.js 18 or later and a Lician API key ([create one](https://lician.com/developers/signup); data calls use prepaid credits or a monthly plan).

```json
{
  "mcpServers": {
    "lician": {
      "command": "npx",
      "args": ["-y", "@lician/mcp-server"],
      "env": { "LICIAN_API_KEY": "lc_your_key" }
    }
  }
}
```

Put this in Claude Desktop's `claude_desktop_config.json`, Cursor's `.cursor/mcp.json`, or any client that starts
stdio servers. From a shell: `LICIAN_API_KEY=lc_your_key npx -y @lician/mcp-server`.

## Auth

`initialize`, `tools/list` and `ping` are public. `tools/call` needs one of:

- **OAuth 2.1** (remote server): sign in with a Lician account. The client discovers the authorization server from
  `https://lician.com/.well-known/oauth-protected-resource/mcp` (RFC 9728) after a `401` with a `WWW-Authenticate`
  challenge; dynamic client registration and PKCE are supported. Scopes: `email`, `profile`. The token is tied to
  your account's API key, so that key's plan and daily limit apply.
- **API key** (remote server or npm package): `X-API-Key: lc_…`, `Authorization: Bearer lc_…`, or `?api_key=lc_…` on
  the remote URL. The npm package reads `LICIAN_API_KEY`.

## Limits

| Plan | Requests |
|---|---|
| Prepaid | $5 for 5,000 requests, one credit per request, no expiry. A key with no credits answers `credits_required`. |
| Basic | 10,000 a day, full depth |
| Pro | 100,000 a day, full depth |
| Commercial | 500,000 a day, full depth, with display and redistribution rights under the [data licence](https://lician.com/data-licence) |

Daily counters reset at midnight UTC. A call over the limit answers `daily_quota_exceeded` with `limit`, `used` and
`resets_at`. Plans: [lician.com/developers/pricing](https://lician.com/developers/pricing). Prepaid, Basic and Pro keys
are for internal and personal use.

## Tools

All tools are read-only (`readOnlyHint: true`, `destructiveHint: false`).

### Remote server (47 tools)

| Tool | What it returns | Also in npm package |
|---|---|---|
| `get_income_statement` | Get income statement data including revenue, gross profit, operating income, net income, and EPS | yes |
| `get_balance_sheet` | Get balance sheet data including assets, liabilities, equity, cash, and debt | yes |
| `get_cash_flow` | Get cash flow statement including operating, investing, financing flows and free cash flow | yes |
| `get_financial_metrics` | Key ratios: P/E, P/B, ROE, ROA, debt-to-equity, margins, dividend yield | yes |
| `get_insider_trades` | SEC Form 4 insider transactions for one US stock, newest filing first | yes |
| `get_institutional_holders` | Get 13F institutional ownership data showing major fund holders | yes |
| `get_investor_portfolio` | What one institutional investor holds, from its newest 13F-HR filing | yes |
| `get_analyst_ratings` | Analyst ratings and price targets | yes |
| `get_company_info` | Company facts: name, sector, industry, description, listing | yes |
| `get_stock_news` | Recent news for a ticker | yes |
| `get_company_news` | Lician Newsroom articles for a company (optionally raw 8-K, Form 4 and call events), with source and as-of time | no |
| `get_sec_filings` | SEC filings (10-K, 10-Q, 8-K, …) with links to EDGAR | yes |
| `get_filing_section` | One SEC filing parsed into sections: clean text, tables, highlights checked against XBRL | no |
| `get_business_breakdown` | How a company makes money, from its latest 10-K/20-F and 10-Q | no |
| `list_company_events` | List recent company events (earnings calls, releases) for a ticker from the Lician event hub | yes |
| `get_company_event` | Get one company event by id, including documents, insight summary, and transcript preview | yes |
| `get_event_transcript` | Get transcript segments (speaker turns or release paragraphs) for a company event | yes |
| `get_event_insights` | Get what-they-said / what-changed / why-it-matters insights for a company event | yes |
| `search_event_transcripts` | Search company event transcript segments and insight headlines (full-text ILIKE) | yes |
| `get_management_track_record` | Did management do what it said? A company's forward-looking statements from its earnings calls and 8-K earnings releases (guidance, targets,… | no |
| `get_executive_track_record` | One executive's forward-looking statements and how they turned out (same rows as get_management_track_record) | no |
| `get_guidance` | Management guidance as the company stated it, from 8-K earnings releases (exhibit 99.1) and earnings call transcripts | no |
| `get_company_connections` | A company's neighbours in Lician's knowledge graph, from what management said on earnings calls | no |
| `get_call_segment_links` | What management said on earnings calls vs what the filings report, linked | no |
| `get_market_movers` | Unusual stock moves right now and why | no |
| `why_is_it_moving` | The latest "why it moved" note for a ticker, or no unusual move with the rule that was checked | no |
| `search_themes` | What management teams are talking about this quarter across every earnings call Lician transcribed | no |
| `find_mentions` | Which companies talked about a topic on earnings calls or in 8-K earnings releases, by meaning rather than keyword (semantic search) | no |
| `get_quant_grades` | Lician Quant Grades for one US stock | yes |
| `screen_quant_grades` | Screen every rated US stock by Lician Quant rating and minimum factor grades, with sector, market-cap, P/E, revenue-growth, dividend,… | yes |
| `get_earnings_history` | Reported quarters for a US stock, newest first | yes |
| `get_implied_move` | Options-implied earnings move for a US stock's next report (ATM straddle on the first expiry after the report) and its history of implied vs… | yes |
| `get_earnings_reactions` | How a US stock traded after each of its last 12 earnings reports | yes |
| `get_short_interest` | FINRA short-interest reports for a US stock, newest first | yes |
| `get_short_volume` | Daily FINRA Reg SHO short volume for a US stock, newest first, with total volume and short-volume ratio | yes |
| `get_filing_events` | SEC filing events as they appear on EDGAR | yes |
| `get_filing_changes` | What changed in a US company's recent SEC filings | yes |
| `get_filing_diffs` | What changed in the text of a US company's latest 10-K (vs the prior 10-K) or 10-Q (vs the prior quarter and the year-ago quarter) | yes |
| `get_signals` | Lician signals (insider buying clusters, large insider buys, post-earnings drift, implied vs actual earnings move) with their measured historical… | yes |
| `get_call_mentions` | Which other companies named a stock on their earnings calls (read-through), or which companies one call or one company's calls named | yes |
| `get_call_facts` | How a company's earnings call Q&A went, per call | yes |
| `get_company_network` | How a company is connected to other listed companies, ranked, with a source and date on every edge | no |
| `get_congress_trades` | Stock trades disclosed by members of the US House, newest disclosure first | no |
| `get_etf_holdings` | What an ETF holds, or which ETFs hold a stock, largest position first | no |
| `get_ipo_filings` | Companies preparing or pricing a US listing, newest filing first (S-1, F-1 and amendments) | no |
| `get_macro_series` | US economic series from the publishing agencies via FRED: growth, inflation, labor, policy rates and the Treasury yield curve | no |
| `get_ownership_filings` | SEC ownership filings about one US company, newest first, including Form 144 notices of planned insider sales | no |

### npm package only

| Tool | What it returns |
|---|---|
| `get_stock_price` | Get the current stock price, daily change, volume, and market cap for a ticker symbol |
| `get_historical_prices` | Get historical daily price data (OHLCV) for a stock over a date range |
| `get_analyst_estimates` | Get analyst EPS and revenue estimates for upcoming quarters |
| `get_crypto_prices` | Get current cryptocurrency prices including Bitcoin, Ethereum, and other major cryptos |
| `get_interest_rates` | Get current Treasury yields and interest rate data including fed funds rate and yields across maturities |
| `get_earnings_calendar` | Earnings calendar for a date window (max 31 days) or one ticker |

Tools that serve market-data vendor data (prices, the earnings calendar) answer `licensing_review` instead of data
until the vendor's display licence is cleared; the remote server does not list them until then.

## Develop

```bash
npm install
npm run build        # tsc → dist/
LICIAN_API_KEY=lc_your_key npm start
```

`src/dataset-tools.ts` is generated from the Lician API's endpoint definitions; changes to those tools land here
with each release.

## Links

- MCP page: [lician.com/mcp](https://lician.com/mcp)
- Developers: [lician.com/developers](https://lician.com/developers) · API reference: [lician.com/docs/api](https://lician.com/docs/api) · OpenAPI: [lician.com/openapi.json](https://lician.com/openapi.json)
- Agent guide: [lician.com/developers/agents](https://lician.com/developers/agents)
- Privacy: [lician.com/privacy](https://lician.com/privacy) · Terms: [lician.com/terms](https://lician.com/terms)
- Contact: api@lician.com

## Licence

MIT (code in this repository). Data returned by the tools is covered by the [Lician data licence](https://lician.com/data-licence).
