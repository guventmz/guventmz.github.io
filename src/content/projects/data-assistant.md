---
order: 1
title: Self-serve data desk
short: Data desk
summary: Business teams ask for data in plain language and get a governed dataset they can save, schedule and export. I proposed it, built it on my own and run it in production.
status: In production, used daily
live: true
year: "2026"
figure: desk
story:
  problem: Every one-off dataset was a ticket to the data team. Business teams waited, and the same numbers were rebuilt by hand again and again.
  built: People ask in plain language, review the result, then save it, schedule it or export it, without seeing SQL or table names.
  hard: Being right, not just fluent. Recurring reports run on vetted SQL; only new questions reach the agent.
  result: Dataset requests that were tickets are now self-serve for several departments.
stack: [Python, FastAPI, LangGraph, PostgreSQL, React]
---

- **The agent works per domain.** A LangGraph text-to-SQL agent gets context for one business domain at a time, which keeps prompts small and answers grounded in the right tables.
- **Governance is built in.** Access is granted per domain, people request access inside the app, and every request is audited. Business users never see SQL or table names.

Screens and internal details stay private.
