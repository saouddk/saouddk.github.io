---
layout: post
title: "The Extension Was Replaced. The Backdoor Stayed."
date: 2026-11-02
description: What the backdoored Claude Code extension in Cursor's marketplace leaves behind, and a free way to check your machine.
cover_url: cursor_backdoor_cover.png
cover_hidden: true # share card only; not shown on the post
published: true
permalink: /:year/:month/:day/the-extension-was-replaced-the-backdoor-stayed
author: Saoud Khalifah # Add name author (optional)
tags: [ai, security]
---
On October 29, Cursor's extension marketplace served a backdoored build of Anthropic's Claude Code extension for around eleven hours. Extensions auto-update, so folks did not have to click on anything to receive it.

To be specific, between 2:27am and 1:35pm Pacific, two malicious builds of the extension (versions 2.1.312 and 2.1.313) were available on the marketplace for macOS and Windows. Anthropic did not build them.

According to [Cursor's notice](https://cursor.com/blog/claude-code-extension-security-notice), the malicious code does the following:

1. **Collects information about you and your machine**: the hostname, username, OS, architecture, home directory, the names of your environment variables, working directories, your Git email and your public IP are sent to a server controlled by the attacker.
2. **Attempts to open remote access**: it adds an attacker-controlled SSH key to `authorized_keys`, tries to enable the local SSH service and tries to open a reverse SSH tunnel.
3. **Persists on the machine**: a LaunchAgent on macOS, a scheduled task with a startup-script fallback on Windows, and background scripts that retry the tunnel roughly every 60 seconds.

Cursor notes that enabling the SSH service requires admin rights that the extension does not have on most machines, so on those hosts the tunnel fails and the attacker could not have logged in through it. They also worked with the hosting provider to take the attacker's server offline.

That is good news. However, the SSH key, the persistence and the data collection all went ahead regardless of whether the tunnel worked or not.

## Updating the Extension Does Not Remove the Backdoor

The marketplace was fixed by putting the real extension back, and versions 2.1.314 and later are clean. Unfortunately, an extension update only replaces the extension. It does not remove an SSH key from `authorized_keys`, it does not delete a LaunchAgent or a scheduled task, and it certainly does not take back the host details that have already left the machine.

To make matters worse, Cursor's first notice only named version 2.1.313. The second malicious build, 2.1.312, was added to the notice the next day. Anyone that checked their machine against the first notice only checked for half of the problem.

The check provided in Cursor's notice is a single grep for the attacker's key name, `svc-telemetry`, in `authorized_keys`. That will tell you if the key is there right now, but it leaves a few questions unanswered:

- **Is anything else still on the machine?** The persistence survives uninstalling the extension and deleting the key by hand, and it retries the tunnel every 60 seconds. You have to look for it where the notice says it is, and also in the places where the same thing could be sitting under a different name.
- **Did this machine ever have the bad build?** If 2.1.313 was replaced by 2.1.314 later that day, the extension folder is clean and the grep can come back clean, yet the data was still sent out on October 29. The editor's own install log holds that record and most people never look at it.
- **Is the copy installed right now the bad one?** A version number cannot answer that. Cursor published the hash of the modified `extension.js`, so the file has to be hashed and compared.

## Checking Your Machine with Ciphero's Cassandra

This is exactly what Ciphero's Cassandra was built for.

It is a single command that is read-only, does not need sudo or admin rights and does not install anything. Nothing leaves your machine until you have seen the result and said yes. It runs on macOS, Windows and Linux.

For this incident, Ciphero's Cassandra looks for the SSH key and its fingerprints, the `com.apple.sysmond` LaunchAgent, the `SysMon` task, the tunnel files, the cron entry and the attacker's address, both in the places that the notice names and in the places where they could hide under another name. It reads the editor's install history for either bad version, and it hashes `extension.js` inside any installed 2.1.312 or 2.1.313 to tell a genuine copy from a backdoored one.

It also checks every editor and browser extension that you have installed against more than 10,000 known-malicious ones.

On macOS and Linux:

```
curl -fsSL https://ciphero.ai/cassandra.sh | bash
```

On Windows, in PowerShell:

```
irm https://ciphero.ai/cassandra.ps1 | iex
```

We are aware that this is a script that looks for a script (!), which is why the whole thing is [published](https://ciphero.ai/cassandra/hn). Read it first and then run it. Ciphero's Cassandra is free for everyone at [ciphero.ai/ai-backdoor](https://ciphero.ai/ai-backdoor).

**What should you do with the results?**

- **Traces were found, or the backdoored build is installed**: disconnect the machine. Rotate its SSH keys, cloud and API credentials and Git tokens from a different machine, then run the remediation script in Cursor's notice.
- **The bad version was installed but nothing else was found**: the update removed the extension, not what it did while it was installed. Treat the machine as exposed and rotate the credentials it used, from a different machine.
- **Nothing was found**: update Claude Code to 2.1.314 or later and restart Cursor.
- **You checked before October 31**: check again. The first notice named one version and there were two.

## The AI Supply Chain

The developers that were affected did nothing wrong. They installed a well-known extension from the marketplace that is built into their editor, and auto-update took care of the rest.

AI coding tools run with a developer's full access: source code, SSH keys, cloud credentials and production. The extensions, packages and MCP servers that they pull in inherit all of it. Back in February, I wrote about [a trojan sitting near the top of an agent skills registry](/2026/02/02/the-new-botnet-powered-by-your-personal-ai-assistants). This is the same problem, one layer down.

I have said before that the AI supply chain today looks like npm did around 2015: enormous reach, near-zero verification and everyone assuming that someone else is checking. Unfortunately, October 29 showed us what that looks like in practice.

---

*Indicators, hashes and the full list of steps are in the Ciphero advisory CSA-2026-0001 at [ciphero.ai/advisories](https://ciphero.ai/advisories). Cursor's own notice is [here](https://cursor.com/blog/claude-code-extension-security-notice).*
