---
title: 'How to avoid AI burnout'
slug: avoid-ai-burnout
subject: 'AI'
description: What research says about GenAI burnout, and the habits that keep agent work sustainable for me.
publishDate: 2026-12-13
tags:
  - ai
  - burnout
  - workflow
  - productivity
---

# **How to avoid AI burnout**

Once you get good results from an agent, it's easy to open a chat for everything. Small CSS tweak? Chat. Rename a variable? Chat. By the end of the day you've reviewed a mountain of generated diffs and somehow done less thinking than usual.

That tired feeling is what I mean by AI burnout. The tools are fast; reviewing them is not free.

What stresses me most right now is running several agents in parallel. The speed of writing code is insane. A morning of agent work can produce a PR with tens of files changed, sometimes close to a hundred. I care a lot about code quality, so I can't just glance at the green checks and merge. The review is the real job, and it got heavier exactly when generation got cheaper.

A few papers from 2025–2026 match that gut feeling. A survey of 442 developers ([From Gains to Strains](https://dl.acm.org/doi/full/10.1145/3786581.3786934), ICSE 2026) found GenAI adoption raised burnout through higher job demands, while autonomy and learning resources reduced it. Another SPACE-framework survey of 415 practitioners ([The Fast and Spurious](https://arxiv.org/pdf/2510.24265)) reported faster task completion alongside more review burden and verification load: the output volume looks better than the whole loop feels.

A CHI 2026 study ([When Help Hurts](https://dl.acm.org/doi/full/10.1145/3772318.3791176)) held the model fixed and still saw fatigue climb faster across repeated AI-assisted tasks than without AI. They argue teams should track verification load (failures, time-to-first-compile, churn, pauses) next to "time to done". Interviews on agentic coding ([Managing the Autonomous Workforce](https://aisel.aisnet.org/icis2026/fow/fow/4)) describe the same tradeoff: less typing, more validation, more context switching, a fragmented mental map of the codebase.

A case study on the psychological costs of AI adoption in SE ([arXiv:2609.03456](https://arxiv.org/html/2609.03456v1)) lists accountability anxiety, craft-identity friction and cognitive intensification: "now you can do more, so you feel like you need to do more." That line hits hard when three agents are finishing at once and each wants a careful read.

## What I do

I keep a short list of jobs that stay manual. Typing a one-liner, renaming something local, tweaking spacing. The agent is slower than me there once you count the prompt and the review.

For bigger work I decide the goal before I open the chat. If I can't say what "done" looks like in a sentence, I'm not ready to delegate it yet. That matches what the JD–R paper found: autonomy over *when* to use GenAI helps more than being told to use it for everything.

I try not to run too many agents at once. Parallel work feels productive until the reviews stack up and I lose the thread of every change. One or two focused threads beat five half-read diffs.

I review every change like a PR from a junior teammate, file by file when the diff is large. Skimming a 80-file PR is how subtle bugs sneak in, and fixing those later is what drains me. Verification is the job; pretending it isn't is how the evening disappears. If a change set is too big to review properly, I ask for a smaller PR or split the work myself before merging.

When a thread goes in circles I stop. Fresh chat with a tighter prompt, or I write the next piece myself. Letting the agent retry the same wrong approach five times is pure verification load with no learning.

I also close the agent when I'm done with a task. Leaving it open invites "one more ask" until midnight.

Some days I learn more by writing the code. Using the agent for every line makes the week feel productive and empty at the same time. I try to keep a few problems for myself on purpose — craft identity is a real part of why the work feels worth doing.

## Team habits that help

- Measure review and rework, not only commits or story points closed
- Prefer smaller PRs over one giant agent dump
- Protect learning time on the tools (resources lowered burnout in the ICSE study)
- Let people opt out of agent use on tasks where they still want to practice
- Cap concurrent agent threads; context switching is part of the load
- Treat "I don't trust this diff yet" as a valid stop, not a personal failure

## Sources I trust

- [From Gains to Strains: Modeling Developer Burnout with GenAI Adoption](https://dl.acm.org/doi/full/10.1145/3786581.3786934) (ICSE 2026)
- [The Fast and Spurious: Developer Productivity with GenAI](https://arxiv.org/pdf/2510.24265)
- [When Help Hurts: Verification Load and Fatigue with AI Coding Assistants](https://dl.acm.org/doi/full/10.1145/3772318.3791176) (CHI 2026)
- [The Psychological Costs of Artificial Intelligence Adoption in Software Engineering](https://arxiv.org/html/2609.03456v1)
- [Managing the Autonomous Workforce: How Agentic Coding Impacts Cognitive Load](https://aisel.aisnet.org/icis2026/fow/fow/4) (ICIS 2026)
