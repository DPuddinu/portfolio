---
title: 'Optimizing tokens'
slug: optimizing-tokens
subject: 'AI'
description: 'How I cut agent token spend in Cursor: lean rules, fewer skills, and cache-friendly prompts.'
publishDate: 2026-12-13
tags:
  - ai
  - tokens
  - cost
  - cursor
---

# **Optimizing tokens**

Tokens cost money and they fill the context window. Agent work is especially hungry: each turn resends the system prompt, tools, history and earlier fetches. Output is often about 5× input, and a cache miss makes that bill worse.

I care about three numbers: input, output, and cache hit rate. If a simple rename burned tens of thousands of tokens, the harness is too noisy.

## Basics that still matter

- Point at files instead of pasting them
- Prefer diffs, errors and answers over full pages
- Cap verbosity when you don't need a novel
- Split big jobs across chats (or write a plan to a file and open a fresh one)
- Keep prompts cache-friendly: static first, volatile last; no timestamps in always-on instructions

[Firecrawl's ordered list](https://www.firecrawl.dev/blog/llm-token-optimization) and [OpenAI's Prompt Caching 201](https://developers.openai.com/cookbook/examples/prompt_caching_201) cover the provider side well.

## Reducing tokens in Cursor

In Cursor, most of the waste is not the model being chatty. It is what gets stuffed into every turn before you even ask.

**Keep `AGENTS.md` short.** This file is always on. A long project bible gets paid for on every message, then competes with the files that actually matter. Put durable, high-signal rules there (how to run tests, naming, "don't invent APIs"). Move long how-tos into skills or docs the agent can open when needed.

**Too many skills is bad.** Skills advertise themselves through short descriptions in the prompt. Ten focused skills are fine. Fifty overlapping ones burn tokens just listing themselves, and the model starts guessing which one to load. Prefer fewer skills with clear triggers; let the full `SKILL.md` load only when the task matches ([Anthropic on Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)).

**Use `applyWhen` rules.** Always-applied rules are the most expensive kind. If a rule only matters for React components, Convex, or commits, scope it with `applyWhen` so it stays out of chats that never touch that surface. Same idea as skills: pay for context when it helps, not by default.

**Turn off tools you aren't using.** MCP schemas and unused tool descriptions sit in the window even when idle. For a copy edit or a small CSS tweak, a fat tool belt is pure overhead.

**Don't preload the repo.** `@`-mention the files that matter. Broad "@folder" dumps feel safe and usually make the run slower and dumber.

## Sources I trust

- [OpenAI Cookbook — Prompt Caching 201](https://developers.openai.com/cookbook/examples/prompt_caching_201)
- [Firecrawl — LLM Token Optimization: 9 Techniques](https://www.firecrawl.dev/blog/llm-token-optimization)
- [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Anthropic — Equipping agents with Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)
