---
title: 'How to build a harness'
slug: agent-harness
subject: 'AI'
description: What an agent harness is, how I build one, how I test it, and how I track cost.
publishDate: 2026-12-13
tags:
  - ai
  - agents
  - harness
  - evals
---

# **How to build a harness**

A raw model answers a prompt and stops. An agent needs a loop around that model: instructions, tools, state and a way to check whether the work is done.

That loop is the harness. In 2026 the usual shorthand is Agent = Model + Harness: if you're not the model, you're the harness. Cursor, Claude Code and Codex are harnesses. Swap the model and a lot of the behaviour stays the same, because most of it lives in the scaffolding.

[Harness-Bench](https://arxiv.org/html/2605.27922v2) and a [Strands study of ~94k trials](https://strandsagents.com/blog/we-ran-94000-trials-to-measure-the-cost-of-harness-choice/) both show the same model finishing tasks at different rates and prices depending on the harness around it. Spending more tokens does not guarantee better delivery.

LangChain's [Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) and [Addy Osmani's write-up](https://addyosmani.com/blog/agent-harness-engineering/) are the two links I send when someone asks where to start.

## Pieces I start with

- Always-on instructions: rules, `AGENTS.md`, skills
- Tools the agent can call: shell, filesystem, browser, MCP servers
- A sandbox or isolated environment so tool calls don't wreck my machine
- A loop that keeps going until the task finishes or needs a human
- Hooks and middleware: compaction, lint after edit, block dangerous commands
- Feedback from the environment: test output, lint errors, approval prompts
- Observability: traces, token counts, cost per run

## How I build it

I start with the smallest useful loop. For coding that usually means: read the relevant files, edit, run the checks, fix what broke.

Then I write short rules. When the agent keeps making the same mistake, I turn that failure into a rule or a hook instead of waiting for the next model version to "just get it". Addy calls this a ratchet: every slip becomes a permanent signal.

I only add a tool when the agent can't finish without it. Every tool description costs tokens and can pull the model in the wrong direction. For general work I lean on bash plus a filesystem; for anything project-specific I add a small MCP server.

Finally I wire feedback so a failed test or a rejected edit comes back into the next turn on its own. Guardrails go where mistakes are expensive: confirm before deleting, keep the agent in a sandbox, log tool calls.

## How to test harness

A model comparison keeps the harness fixed and changes the model. A harness comparison does the opposite: pin the model, the provider, the sampling settings and the machine, then change only the prompts, tools, loop or hooks.

I treat testing like this:

1. Write tasks as contracts before I run anything. Input, starting state, what must happen, what must never happen.
2. Split tasks into ones I tune on and ones I hold out. If I only score on the cases I already fixed against, the harness looks better than it is.
3. Run each task more than once. Agents are noisy; `pass^k` (chance that k runs all pass) catches designs that succeed only sometimes.
4. Grade with checks outside the agent: tests, file diffs, database assertions, a scripted oracle. Don't let the same model mark its own homework unless you have no other option.
5. Run a "do nothing" baseline. If an empty agent passes your suite, the checks are too weak.

[Viacheslav Dubrov's guide on evaluating harnesses with the model held fixed](https://slavadubrov.com/blog/2026/11/16/evaluating-agent-harnesses/) walks through this setup in detail. Anthropic's notes on agent evals are useful for sizing the suite: start around 20–50 tasks drawn from real failures, then grow it.

When I change a rule or a tool, I re-run the same suite and look at success, cost and latency together. A harness that is 2 points better and 3× more expensive is often a downgrade for day-to-day work.

## Cost per task and cost per story point

**Cost per task** is the easy one. For every eval run I record input/output tokens (and cache reads if the provider bills them), convert to dollars with the provider price list, and average across runs. I also look at **cost per solved task**: total spend on all runs, including failures, divided by the ones that passed. Failed retries belong in the bill.

Published ranges move around a lot. Harness-Bench reports API costs from a few cents to roughly $0.40+ per task depending on harness and model. Strands saw roughly a 2× gap between harnesses on matched work. The absolute number matters less than tracking it for *your* tasks on a fixed model.

**Cost per story point** is how I talk about this with a team. Pick a sprint or a month, sum the agent spend that landed on tickets in that window, and divide by the story points (or tickets) those agents helped finish. If your tracker links PRs to issues, attribute session cost through the branch/PR to the story, then roll up to the epic.

A few caveats I keep in mind:

- Story points are team-relative. Compare cost/point over time on the same team, not across teams with different scales.
- Include rework. A cheap first pass that burns another day of fixes is not cheap.
- Separate "agent touched this ticket" from "agent did the whole ticket". Otherwise a 1-point rename and an 8-point feature look the same in the average.

If you want the attribution done for you, tools like [Coralogix AI Impact](https://coralogix.com/platform/ai-impact-measurement/) and [Pensero](https://pensero.ai/platform/agentic-roi) wire agent sessions to PRs and tickets and surface cost next to delivered work.

## Instruments I use

- [LangChain — Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness): what belongs in the harness vs the model.
- [Addy Osmani — Agent Harness Engineering](https://addyosmani.com/blog/agent-harness-engineering/): the ratchet habit and the coding-agent primitives.
- [Evaluating an agent harness with the model held fixed](https://slavadubrov.com/blog/2026/11/16/evaluating-agent-harnesses/): how to compare designs without fooling yourself.
- [Harness-Bench](https://arxiv.org/html/2605.27922v2): public suite for harness vs harness on realistic workflows.
- [Harbor](https://strandsagents.com/blog/we-ran-94000-trials-to-measure-the-cost-of-harness-choice/): distributed benchmarking used in large harness comparisons.
- [LangSmith](https://www.langchain.com/langsmith), [Langfuse](https://langfuse.com/) and [Braintrust](https://www.braintrust.dev/): traces, datasets and evals so a production failure can become a regression test.
- [Claude Agent SDK](https://platform.claude.com/docs/en/agent-sdk/overview), [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/) and [Codex](https://developers.openai.com/codex/): ready-made harnesses you configure instead of writing the loop from zero.
- [Model Context Protocol](https://modelcontextprotocol.io/): standard way to plug your own tools into whatever host you use.
- [deepagents](https://github.com/langchain-ai/deepagents): LangChain's library for building harnesses with planning, subagents and filesystem-backed state.

Improving a harness feels a lot like fixing a flaky test: the slip tells you what was missing. I keep a change only when success and cost both look acceptable on the same tasks.
