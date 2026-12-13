---
title: 'How to set up your own MCP'
slug: setup-own-mcp
subject: 'AI'
description: How I spin up an MCP server with the TypeScript SDK v2 and plug it into a host.
publishDate: 2026-12-13
tags:
  - ai
  - mcp
  - typescript
---

# **How to set up your own MCP**

[MCP (Model Context Protocol)](https://modelcontextprotocol.io/docs/getting-started/intro) is an open standard for connecting AI apps to your tools and data. The usual analogy is USB-C for agents: you write a server once, and hosts like Cursor, VS Code, Claude Code or ChatGPT can talk to it the same way.

A server can expose:

- **Tools** — actions the model can call (search, create a ticket, run a script)
- **Resources** — read-only data the host can attach as context (a config file, a report)
- **Prompts** — reusable prompt templates the host can offer the user

I reach for MCP when I have a company API, a docs search or a local script I don't want every agent reinventing. Anthropic's [Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) is worth reading before you wrap every REST endpoint: prefer a few task-shaped tools (`search_logs`, `get_customer_context`) over a pile of low-level CRUD that floods the context.

## Scaffold (TypeScript SDK v2)

The stable TypeScript line in late 2026 is **v2** (`@modelcontextprotocol/server`), implementing the 2026-07-28 spec. Official walkthrough: [Build your first server](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server).

```bash
mkdir my-mcp && cd my-mcp
npm init -y
npm pkg set type=module
npm install @modelcontextprotocol/server zod tsx
mkdir src
```

`type=module` matters; the SDK ships ESM only. Node 20+.

## A tiny server

```typescript
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';

function createServer(): McpServer {
  const server = new McpServer({ name: 'demo', version: '1.0.0' });

  server.registerTool(
    'ping',
    {
      description: 'Return a short greeting',
      inputSchema: z.object({
        name: z.string().describe('Who to greet')
      })
    },
    async ({ name }) => ({
      content: [{ type: 'text', text: `hello ${name}` }]
    })
  );

  return server;
}

void serveStdio(createServer);
console.error('demo MCP server running on stdio');
```

`registerTool` takes a Zod `inputSchema`. The SDK derives the JSON Schema the model sees, validates arguments before your handler runs, and types the handler for you. Return `isError: true` on failures the model should read and recover from.

Log with `console.error`. stdout is the protocol channel, so a stray `console.log` breaks the JSON-RPC stream.

## Try it without a host

```bash
npx @modelcontextprotocol/inspector npx tsx src/index.ts
```

[MCP Inspector](https://github.com/modelcontextprotocol/inspector) opens a local UI: Connect, open Tools, call `ping`. I do this before wiring Cursor so I know the server works.

## Point the host at it

In Cursor, add something like this to your MCP config:

```json
{
  "mcpServers": {
    "demo": {
      "command": "npx",
      "args": ["tsx", "src/index.ts"],
      "cwd": "/absolute/path/to/my-mcp"
    }
  }
}
```

Restart the host, check that `ping` shows up, and call it once by hand. After that I replace `ping` with a real tool: docs search, internal API, or a script that already encodes team policy.

For remote servers, the SDK also supports Streamable HTTP (packages like `@modelcontextprotocol/express` / `hono` / `fastify`). stdio is still what I use for local editor plugins.

## Design notes I keep

- Few tools, clear names, `.describe()` on every field — that text is the only docs the model gets
- Return filtered, small payloads; pagination beats "dump the table"
- Namespace when you ship many servers (`jira_search` vs a bare `search`) so the agent can tell them apart
- MCP instructions = how to use the server; Skills = how to use it in a workflow ([Skills vs MCP](https://claude.com/resources/articles/extending-claude-capabilities-with-skills-mcp-servers))

## Sources I trust

- [MCP — What is the Model Context Protocol?](https://modelcontextprotocol.io/docs/getting-started/intro)
- [MCP TypeScript SDK v2](https://ts.sdk.modelcontextprotocol.io/v2/)
- [Build your first server](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server)
- [modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk)
- [Anthropic — Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents)
- [MCP Inspector](https://github.com/modelcontextprotocol/inspector)
