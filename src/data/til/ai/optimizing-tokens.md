---
title: 'Optimizing tokens'
slug: optimizing-tokens
subject: 'AI'
description: How I cut agent token spend: measure first, cache-friendly prompts, then shrink inputs and outputs.
publishDate: 2026-12-13
tags:
  - ai
  - tokens
  - cost
  - caching
---

# **Optimizing tokens**

Tokens cost money and they fill the context window. Both start to matter once you use agents every day. On current Anthropic and OpenAI pricing, output is often about 5× input, and a cache read can be a small fraction of a fresh input token, so where a token lands on the bill matters as much as how many you send.

Agent work is especially hungry. Research on SWE-bench-style coding agents found agentic tasks burning orders of magnitude more tokens than simple chat, mostly as repeated input: each turn resends the system prompt, tools, history and earlier fetches.

## Measure before you tweak

I look at three numbers per task:

- Input tokens, ideally split by layer (static prompt, tools, history, retrieved content)
- Output tokens (including reasoning / thinking if the model bills them)
- Cache hit rate: cached read tokens ÷ total input

Providers expose this on every response (`input_tokens`, `output_tokens`, `cache_read_input_tokens` / `cached_tokens`). If retrieved content is most of the input, I shrink fetches before I touch the system prompt. If cache hit rate is low on a multi-turn job, the prompt layout is probably breaking the cache.

OpenAI's [Prompt Caching 201](https://developers.openai.com/cookbook/examples/prompt_caching_201) and Firecrawl's [9 techniques in order](https://www.firecrawl.dev/blog/llm-token-optimization) are the two practical write-ups I keep open. Firecrawl also summarizes the "Don't Break the Cache" study (500+ agent sessions across OpenAI, Anthropic and Google): about 41–80% lower API cost when the prompt stayed cache-friendly.

## Techniques I use

**Shorter instructions.** A rule that says "never use `any`" beats a paragraph about TypeScript philosophy. Skills help here: load a short name/description up front, and only pull the full `SKILL.md` when needed ([Anthropic on Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)).

**Cache-friendly layout.** Static content first, volatile content last: system prompt and tools, then project context, then session messages. Never put a timestamp in the system prompt. Don't add, remove or reorder tools mid-session. Don't switch models mid-thread if you've already paid to warm a big cache. Fork side work (summaries, subagents) from the same prefix so the cache still hits.

**Point at files instead of pasting them.** Let the agent read what it needs. Dropping three full components "just in case" burns tokens before the work starts, then burns them again on every later turn.

**Prefer diffs, errors and answers over full pages.** The failing test output is enough. The whole CI log rarely is. Fetch tools that return one fact or a filtered slice beat dumping HTML into the window.

**Clear tool junk, then compact.** Stale tool results you can re-fetch should leave the transcript first. Compaction (a structured handoff note: decisions, open questions, current state) comes after that. Redis's [context compaction guide](https://redis.io/blog/context-compaction/) and Anthropic's [compaction cookbook](https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools) both warn against jumping straight to lossy summaries when reversible offloading would do.

**Cap verbosity.** Ask for short diffs and bullet answers when you don't need a novel. Output is the expensive meter.

**Split big jobs.** One chat that plans, another that implements, keeps each window focused. Or write a plan to a file and open a fresh chat for the next step.

**Watch tool spam.** Broad searches and repeated file dumps fill the window with junk. Ask for a targeted search first. Defer MCP servers and tools you aren't using for this task; tool schemas alone can eat tens of thousands of tokens.

I check the usage panel once in a while. If a simple rename burned tens of thousands of tokens, something in the harness or the prompt is too noisy.

## Sources I trust

- [OpenAI Cookbook — Prompt Caching 201](https://developers.openai.com/cookbook/examples/prompt_caching_201)
- [Firecrawl — LLM Token Optimization: 9 Techniques](https://www.firecrawl.dev/blog/llm-token-optimization)
- [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Anthropic — Equipping agents with Agent Skills](https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills)
- [Claude Cookbook — Memory, compaction, and tool clearing](https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools)
- [Redis — Context Compaction for AI Agents](https://redis.io/blog/context-compaction/)
- [Anthropic prompt caching docs](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching)
