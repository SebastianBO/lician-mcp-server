#!/usr/bin/env node

/**
 * Lician MCP Server
 *
 * Model Context Protocol server for the Lician Financial Data API.
 * Enables AI agents to access stock prices, financials, insider trades,
 * institutional holdings, and more.
 *
 * https://lician.com/developers
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { TOOLS as BASE_TOOLS } from "./tools.js";
import { DATASET_PATHS, DATASET_TOOLS } from "./dataset-tools.js";

const DATASET_NAMES = new Set(DATASET_TOOLS.map((t) => t.name));
/** Hand-written tools plus the generated dataset tools (quant screener, verified earnings, FINRA short data, filing changes). */
export const TOOLS = [...BASE_TOOLS.filter((t) => !DATASET_NAMES.has(t.name)), ...DATASET_TOOLS];

/** Sent as the User-Agent; kept equal to package.json by the platform test (api-openapi-mcp.test.ts). */
export const PACKAGE_VERSION = "1.5.1";

// Base URL for Lician API
const BASE_URL = "https://lician.com";

// Optional API key from environment
const API_KEY = process.env.LICIAN_API_KEY;

/**
 * Helper function to make API requests
 */
async function fetchLician(
  endpoint: string,
  params: Record<string, string | number | undefined>
): Promise<unknown> {
  let path = endpoint;
  const query: Record<string, string | number | undefined> = { ...params };
  if (path.includes("{event_id}")) {
    if (query.event_id === undefined) {
      throw new Error("event_id is required");
    }
    path = path.replace("{event_id}", encodeURIComponent(String(query.event_id)));
    delete query.event_id;
  }
  const url = new URL(path, BASE_URL);

  // Add query parameters
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  });

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "User-Agent": `lician-mcp-server/${PACKAGE_VERSION}`,
  };

  if (!API_KEY) {
    throw new Error(
      "LICIAN_API_KEY is required. Get a free key at https://lician.com/developers/signup"
    );
  }
  headers["X-API-Key"] = API_KEY;

  const response = await fetch(url.toString(), { headers });

  if (!response.ok) {
    // 401/429 bodies carry the signup and upgrade links (plans, checkout URLs, resets_at): pass them through.
    const error = await response.text();
    throw new Error(`Lician API error (${response.status}): ${error}`);
  }

  return response.json();
}

/**
 * Tool execution handlers
 */
async function executeTool(
  name: string,
  args: Record<string, unknown>
): Promise<unknown> {
  const datasetPath = DATASET_PATHS[name];
  if (datasetPath) {
    const params: Record<string, string | number | undefined> = {};
    for (const [k, v] of Object.entries(args)) {
      if (typeof v === "string" || typeof v === "number") params[k] = v;
    }
    return fetchLician(datasetPath, params);
  }

  switch (name) {
    case "get_stock_price":
      return fetchLician("/api/v1/prices/snapshot", {
        ticker: args.ticker as string,
      });

    case "get_historical_prices":
      return fetchLician("/api/v1/prices", {
        ticker: args.ticker as string,
        start_date: args.start_date as string | undefined,
        end_date: args.end_date as string | undefined,
        limit: args.limit as number | undefined,
      });

    case "get_income_statement":
      return fetchLician("/api/v1/financials/income-statements", {
        ticker: args.ticker as string,
        period: args.period as string | undefined,
        limit: args.limit as number | undefined,
      });

    case "get_balance_sheet":
      return fetchLician("/api/v1/financials/balance-sheets", {
        ticker: args.ticker as string,
        period: args.period as string | undefined,
        limit: args.limit as number | undefined,
      });

    case "get_cash_flow":
      return fetchLician("/api/v1/financials/cash-flow-statements", {
        ticker: args.ticker as string,
        period: args.period as string | undefined,
        limit: args.limit as number | undefined,
      });

    case "get_financial_metrics":
      return fetchLician("/api/v1/financial-metrics", {
        ticker: args.ticker as string,
      });

    case "get_insider_trades":
      return fetchLician("/api/v1/insider-trades", {
        ticker: args.ticker as string | undefined,
        limit: args.limit as number | undefined,
        transaction_type: args.transaction_type as string | undefined,
      });

    case "get_institutional_holders":
      return fetchLician("/api/v1/institutional-ownership", {
        ticker: args.ticker as string,
        limit: args.limit as number | undefined,
      });

    case "get_investor_portfolio":
      return fetchLician("/api/v1/institutional-ownership/investors", {
        investor: args.investor as string,
        limit: args.limit as number | undefined,
      });

    case "get_analyst_ratings":
      return fetchLician("/api/v1/analyst-ratings", {
        ticker: args.ticker as string,
      });

    case "get_quant_grades":
      return fetchLician("/api/v1/quant-grades", {
        ticker: args.ticker as string,
      });

    case "get_analyst_estimates":
      return fetchLician("/api/v1/analyst-estimates", {
        ticker: args.ticker as string,
        limit: args.limit as number | undefined,
      });

    case "get_company_info":
      return fetchLician("/api/v1/company/facts", {
        ticker: args.ticker as string,
      });

    case "get_stock_news":
      return fetchLician("/api/v1/news", {
        ticker: args.ticker as string | undefined,
        limit: args.limit as number | undefined,
      });

    case "get_sec_filings":
      return fetchLician("/api/v1/filings", {
        ticker: args.ticker as string,
        type: args.type as string | undefined,
        limit: args.limit as number | undefined,
      });

    case "get_crypto_prices":
      return fetchLician("/api/v1/crypto/prices", {
        symbol: args.symbol as string | undefined,
      });

    case "get_interest_rates":
      return fetchLician("/api/v1/macro/interest-rates", {});

    case "list_company_events":
      return fetchLician("/api/v1/events", {
        ticker: args.ticker as string,
        limit: args.limit as number | undefined,
      });

    case "get_company_event":
      return fetchLician("/api/v1/events/{event_id}", {
        event_id: args.event_id as number,
      });

    case "get_event_transcript":
      return fetchLician("/api/v1/events/{event_id}/transcript", {
        event_id: args.event_id as number,
        limit: args.limit as number | undefined,
      });

    case "get_event_insights":
      return fetchLician("/api/v1/events/{event_id}/insights", {
        event_id: args.event_id as number,
      });

    case "search_event_transcripts":
      return fetchLician("/api/v1/events/search", {
        q: args.q as string,
        ticker: args.ticker as string | undefined,
        limit: args.limit as number | undefined,
      });

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

/**
 * Main server setup
 */
async function main() {
  const server = new Server(
    {
      name: "lician-financial-data",
      version: PACKAGE_VERSION,
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  // List available tools
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools: TOOLS };
  });

  // Execute tool calls
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
      const result = await executeTool(name, args as Record<string, unknown>);
      return {
        content: [
          {
            type: "text" as const,
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      return {
        content: [
          {
            type: "text" as const,
            text: `Error: ${errorMessage}`,
          },
        ],
        isError: true,
      };
    }
  });

  // Start the server
  const transport = new StdioServerTransport();
  await server.connect(transport);

  // Log to stderr (stdout is used for MCP communication)
  console.error("Lician MCP Server running");
  console.error("API Key:", API_KEY ? "Configured" : "Not set: get a free key at https://lician.com/developers/signup");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
