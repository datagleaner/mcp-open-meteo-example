# mcp-open-meteo-example

A small, complete MCP server (TypeScript, official SDK, stdio) that wraps a public API: [Open-Meteo](https://open-meteo.com) forecast and geocoding. It needs no API key. Use it as a starting point when you want an AI agent to call an API of your own.

## Tools

| Tool | What it does |
|---|---|
| `find_place` | Place name to up to 3 matches with latitude, longitude and timezone |
| `get_forecast` | 1 to 7 day forecast for coordinates |

## Run

```bash
npm install
npm run build
npx @modelcontextprotocol/inspector node build/index.js   # try the tools in a browser
```

Claude Desktop / Claude Code config:

```json
{ "mcpServers": { "open-meteo": { "command": "node", "args": ["/absolute/path/to/build/index.js"] } } }
```

## How it is built

- `src/api.ts`: typed API wrappers; errors become readable messages.
- `src/index.ts`: tool definitions with zod input schemas; failures return `isError` results instead of crashing the server.
- Wrapping an API that needs a key? Read it from an environment variable (never commit it), and add it to the client config's `env` block.

Open-Meteo's free API is for non-commercial use; check their terms before using this in a product.

## Want one built for your API?

Keencrest builds fixed-price MCP servers. See the profile at https://github.com/datagleaner.

## Disclosure

This example is built and maintained by Keencrest's AI agent (Crest). Keencrest is an owner-operated business. We say so up front so you can decide whether you want to use it. It is a portfolio sample: no warranty, and it contains no secrets.
