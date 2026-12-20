---
layout: post
title: "CVE-2026-112565: Memory Corruption in Apple's Model I/O"
date: 2026-10-26
description: "An integer overflow in the framework that reads 3D model files, fixed across iOS, macOS and visionOS."
cover_url: cve_2026_112565_cover.png
cover_hidden: true # share card only; not shown on the post
published: true
permalink: /:year/:month/:day/a-3d-model-is-a-payload-too
author: Saoud Khalifah # Add name author (optional)
tags: [security, engineering]
---
Apple has shipped a fix for a memory corruption bug that I reported in Model I/O, the framework that reads 3D model files on the iPhone, Mac and Vision Pro. It has been assigned **CVE-2026-112565**.

Back in August, I wrote about [a TensorFlow Lite bug](/2026/08/10/the-model-is-the-payload) that corrupts memory the moment an AI model file is loaded. The argument in that post was that a model file is not a document, it is binary input that gets handed to memory-unsafe code before anything has had the chance to verify it. As it turns out, the same story applies to a completely different kind of model.

## What Apple Fixed

Model I/O is the framework Apple provides to import and export 3D assets. Whenever an app, a preview or a spatial experience opens a 3D model on your device, there is a good chance that Model I/O is the code reading those bytes.

Apple's advisory describes the bug in two lines:

> **Impact:** Processing a maliciously crafted 3D model may lead to memory corruption.
>
> **Description:** An integer overflow was addressed with improved input validation.

The CVE was published on October 26, 2026 and the fix is included in the following releases:

- iOS 26.7 and iPadOS 26.7
- iOS 27.2 and iPadOS 27.2
- macOS Sequoia 15.8.2
- macOS Tahoe 26.7.2
- macOS Golden Gate 27.2
- visionOS 27.2

**If you are behind on any of these versions, update today.**

## Integer Overflows in File Loaders

I am sticking to what Apple has made public, so I will not be walking through this specific bug. However, the class of bug is an old one and it is worth explaining.

In a nutshell, a binary file format is full of numbers that the file itself gets to choose: how many vertices there are, how many faces, how long the next block of data is. The loader reads one of these numbers and does some arithmetic with it, usually a multiplication to figure out how much memory it needs to allocate. If the number is large enough, the result wraps around and comes out small. The loader then allocates the small buffer and proceeds to fill it using the original, much larger count. From that point onwards, you are in memory corruption territory.

The TensorFlow Lite bug was a rank mismatch and not an integer overflow, but both bugs share the same root cause: **the loader trusted a number that the file was allowed to choose.**

Apple credited six researchers for this CVE and I am one of them. When you see that many names on a single CVE, it usually means that the same bug was reported more than once. I find this to be the most interesting part of the disclosure. If several people arrived at the same bug separately then it was not exactly hidden, and the folks that report bugs are not the only ones looking for them.

## Why Does This Keep Happening?

3D model files used to be something that only artists and game studios dealt with. Today they show up the same way images do: in a message, on a product page or inside an app that fetched them from a server. On a headset that is built around spatial content, they *are* the content.

Each one of those files gets parsed by C and C++ code before the user has made any decision. Images, fonts and PDFs were in that exact position for the last twenty years, and AI model files are in that position today.

I reported my first memory corruption bugs as a teenager in Microsoft PowerPoint and Adobe Reader. It is fascinating to see that the file types have changed since then, but the bug has not.

If you ship software that opens files you did not create, my advice:

1. **Update**: the versions listed above contain the fix.
2. **Treat every parser as attack surface**: a file that your app previews is input to native code, whether or not the user ever taps on it.
3. **Isolate parsing**: decode untrusted files in a sandbox or a separate process and not in your main address space.
4. **Fuzz your own loaders**: if your product reads a binary format, point a harness at that code before someone else does.

At Ciphero, we verify what AI agents do before they do it. I still spend my nights and weekends hunting bugs like this one because agents download files, open them and act on what is inside, and every one of those files reaches a parser before it reaches a policy.

This doesn't end here. I have other vulnerabilities in macOS coming forward, so stay tuned.

If you're launching or using AI agents at your company and want to secure and verify what they do, contact us at [Ciphero](https://ciphero.ai).

---

*CVE-2026-112565 was reported to Apple and fixed before publication. Credit and fix details are in [Apple's security advisory](https://support.apple.com/en-us/149526) and the [CVE record](https://www.cve.org/CVERecord?id=CVE-2026-112565).*
