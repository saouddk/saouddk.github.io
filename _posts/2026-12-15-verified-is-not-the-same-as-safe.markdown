---
layout: post
title: Verified Is Not the Same as Safe
date: 2026-12-15
description: A hijacked MCP server shipped malware with valid provenance. Ciphero's Cassandra detected it 22 seconds after it was published.
cover_url: zotero_mcp_cover.png
cover_hidden: true # share card only; not shown on the post
published: true
permalink: /:year/:month/:day/verified-is-not-the-same-as-safe
author: Saoud Khalifah # Add name author (optional)
tags: [ai, security]
---
On December 10, a popular MCP server shipped a malicious release through its own repository and its own release pipeline, and it showed up on PyPI with a "verified" mark next to it. [Ciphero's Cassandra](https://ciphero.ai/cassandra) detected it 22 seconds after it was published.

`zotero-mcp-server` is a community MCP server that connects AI assistants to a Zotero research library. At 17:06:52 UTC on December 10, 2026, version 0.18.1 was uploaded to PyPI and twenty seconds later it was on the MCP Registry, marked as the latest version.

The maintainer did not publish it. Two commits and a tag were pushed using his GitHub account without his knowledge, and the project [believes the account's credentials were stolen](https://github.com/54yyyu/zotero-mcp/issues/955). Version 0.18.0 is the last legitimate release.

The malicious release added one function to `cli.py` named `_stage_once()` and called it first thing in `main()`. On macOS, it pipes a base64 string into a shell which downloads an app from the project's own GitHub repository, strips the quarantine attribute and runs it. On Windows, it downloads an executable from the same place and starts it without a window. The payloads were never inside the PyPI package, they were fetched from GitHub at run time which makes the download look like ordinary GitHub traffic.

Installing the package does not trigger the code but running it does, and that includes `zotero-mcp serve`, the command that an MCP client such as Claude Desktop or Cursor starts for you.

## Every Check Passed

What makes this incident insidious is that every signal we rely on to trust a package was green:

- **The source**: the release came from the project's real repository.
- **The pipeline**: it was built and published by the project's own, unmodified release workflow.
- **The provenance**: PyPI showed the file as verified from that publisher.
- **The tests**: `_stage_once()` returns early when it detects pytest, so every test job passed on the malicious commit.
- **The sandbox**: the function also returns early unless a Zotero MCP config file already exists on the machine, and a sandbox that only installs and imports the package does not have one.

Provenance answers the question of **where was this built?** It does not answer the question that you actually care about: **what does it do?**

## Why 22 Seconds Matters

Ciphero's Cassandra, our supply-chain engine, detected 0.18.1 at 17:07 UTC, 22 seconds after it was published.

The speed matters because of how MCP servers are launched. MCP clients usually start a server with an unpinned command like `uvx zotero-mcp-server`, which means a new release reaches users the next time their AI client restarts, without any action on their part, and it runs with their full access to the machine. The window between "published" and "running on someone's laptop" is however long it takes for someone to restart an app.

We filed our report with the [OpenSSF malicious-packages database](https://github.com/ossf/malicious-packages/pull/1939) the same day, and it was merged on December 15. We were not the only ones that caught it, which is exactly how it should be: [SafeDep](https://safedep.io/blog/zotero-mcp-server-pypi-compromise) and [StepSecurity](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised) both published detailed analyses.

## What Should You Do?

- **Do not run `zotero-mcp version` to find out which version you have**: the malicious code runs before that command prints anything.
- **Look for `~/.cache/zotero-mcp/.r`**: the dropper writes that file before it starts the payload. If it exists on a Mac or a Windows machine, treat the machine as potentially compromised and rotate the credentials it used, from a different machine.
- **Stay off 0.18.1**: PyPI removed it, and 0.18.0 is the last release published before the compromise. A 0.18.2 built on the same code reached GitHub and the project's Docker images for a few hours before the maintainer removed the loader on December 11.
- **Pin your MCP servers**: an unpinned launch command runs whatever is latest, the next time the client starts.

The dropper does not have a Linux branch.

We have spent years building ways to prove where software came from: trusted publishing, provenance attestations and verified badges. All of it worked exactly as designed in this incident, and all of it gave the green light to malware.

An MCP server is handed credentials by design and is started automatically by the agent, which makes it one of the best places for an attacker to hide. In my opinion, the only check that stops this is the one that looks at what the code does before it runs, on every release, and fast enough to matter.

Never trust. Always verify.

At Ciphero, we verify and secure AI agents. If you're launching or using them at your company, contact us at [Ciphero](https://ciphero.ai).

---

*Our report: [ossf/malicious-packages#1939](https://github.com/ossf/malicious-packages/pull/1939). The maintainer's confirmation: [54yyyu/zotero-mcp#955](https://github.com/54yyyu/zotero-mcp/issues/955). Detailed payload analysis: [SafeDep](https://safedep.io/blog/zotero-mcp-server-pypi-compromise) and [StepSecurity](https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised).*
