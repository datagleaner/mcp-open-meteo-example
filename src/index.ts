#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { forecast, geocode } from "./api.js";

const server = new McpServer({ name: "mcp-open-meteo-example", version: "0.1.0" });

const ok = (data: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] });
const fail = (e: unknown) => ({ isError: true, content: [{ type: "text" as const, text: String(e instanceof Error ? e.message : e) }] });

server.tool(
  "find_place",
  "Look up a place name and return up to 3 matches with coordinates.",
  { name: z.string().min(1).describe("City or place name, e.g. Lisbon") },
  async ({ name }) => { try { return ok(await geocode(name)); } catch (e) { return fail(e); } },
);

server.tool(
  "get_forecast",
  "Daily forecast (max/min temperature, precipitation) for coordinates, 1 to 7 days.",
  {
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    days: z.number().int().min(1).max(7).default(3),
  },
  async ({ latitude, longitude, days }) => { try { return ok(await forecast(latitude, longitude, days)); } catch (e) { return fail(e); } },
);

await server.connect(new StdioServerTransport());
