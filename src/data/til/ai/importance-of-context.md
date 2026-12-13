---
title: 'The importance of context'
slug: importance-of-context
subject: 'AI'
description: Why context engineering beats longer prompts, and how I curate what the model sees.
publishDate: 2026-12-13
tags:
  - ai
  - context
  - context-engineering
---

# **The importance of context**

Models don't remember your project between chats. Context is whatever fits in the window right now: system prompt, tools, MCP schemas, open files, tool results, the conversation so far.

I've wasted time asking an agent to "fix the auth bug" with no stack trace and no file attached. It invents a clean fix for some other codebase. Give it the error, the file and how you reproduce it, and the answer changes immediately.

In 2025–2026 people started calling this context engineering instead of only prompt engineering. Anthropic's [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) frames it as choosing the smallest high-signal set of tokens that still gets the job done. Every extra token competes for a limited attention budget. They call the failure mode context rot: as the window fills up, recall and long-range reasoning get worse even when the answer is still somewhere in the prompt.

## What I put in

- The goal in one or two sentences
- The files or docs that matter for this task (paths the agent can open, not a dump of the repo)
- Constraints ("don't touch billing", "match the existing naming")
- The last failure, if this is a retry
- A few canonical examples when the format matters, not a laundry list of edge cases

Anthropic's advice on altitude matches what I see day to day. Too vague and the model invents policy. Too brittle (giant if/else prompts) and every new case needs another paragraph. Aim for clear rules the model can apply, then add detail only when evals show a real failure.

## What I leave out

Pasting the whole repo "just in case" feels safe and usually makes things worse. Noise pushes useful details out and the agent starts guessing from the wrong parts.

Bloated tool sets do the same thing. If a human can't tell which tool to call, the model won't either. Anthropic's [Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents) pushes for a few high-impact tools (`search_logs` instead of `read_logs` that returns everything) that return token-efficient results.

## Just-in-time beats preload

The pattern that stuck for me: keep lightweight references in context (file paths, ticket ids, links) and let the agent pull details when it needs them. Claude Code works that way with glob/grep plus files on disk. [LangChain's take](https://www.langchain.com/blog/context-engineering-starts-with-retrieval) goes further for research agents: retrieve, offload raw results to files, then let a subagent read the noise and return a short summary so the main thread stays clean.

When a task gets long I summarize decisions, open questions and current state, and I ask the agent to write notes to a file. Hosts compact the chat for the same reason. Anthropic's cookbook on [memory, compaction and tool clearing](https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools) separates two moves: clear stale tool results you can re-fetch, then compact the rest when the window is still tight.

## Sources I trust

- [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
- [Anthropic — Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents)
- [Claude Cookbook — Context engineering: memory, compaction, and tool clearing](https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools)
- [LangChain — Context engineering starts with retrieval](https://www.langchain.com/blog/context-engineering-starts-with-retrieval)
- [Berkeley Scalable AI — Fundamentals of Context Engineering (lecture notes)](http://scalable-ai.eecs.berkeley.edu/S2026/assets/lecture_slides/lecture_21.pdf)
