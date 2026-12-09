---
id: dita-copr-sample
title: The Copr tutorial as DITA 1.3 topics
description: My own Fedora tutorial rewrite, restructured into DITA 1.3 topics with a map, keys, and conrefs, and built automatically to HTML and PDF.
sidebar_position: 1
---

# The Copr tutorial as DITA 1.3 topics

**DITA 1.3 · DITA-OT · Structured authoring · GitHub Actions · Docs-as-code**

I [rewrote Fedora's Copr tutorial](../open-source-fedora/copr-tutorial-rewrite.md) from end to end in AsciiDoc, tested every step, and got it merged into Fedora Docs. Then I restructured my own page into DITA 1.3: typed topics, one map, and real reuse. The structure changed; the content didn't. My wording and every tested command carry over as they are.

**Read it:** [HTML](https://babisdanias.github.io/copr-guide-dita/) · [PDF](https://babisdanias.github.io/copr-guide-dita/copr-guide.pdf) · [Source on GitHub](https://github.com/babisdanias/copr-guide-dita)

## What it shows

- **Topic types:** one concept, nine tasks (one per job), and two references.
- **Map:** the tutorial as a sequence, so each task links to the next, plus related links from a relationship table.
- **Keys:** nine keys for product names, Fedora release numbers, and links. When a new Fedora release comes out, I change two keys and every chroot name updates.
- **Conrefs:** one shared file holds the steps and sentences that truly repeat. Each one exists once.

## Decisions

- **Step 3 became two tasks.** It held two jobs: connecting the webhook, and making a release to test it.
- **Not everything that looks the same is reused.** Two "Run the program" blocks show the same output, but only by chance: in one of them, that output is the point. Reusing them would tie two unrelated things together.
- **A DITA-OT bug, worked around.** In DITA-OT 4.3.4, the PDF build dropped every topic after a key with an external link. Moving the key map to the end of the main map brought the PDF back complete.

## How it's checked

- **Against the rules.** On every push, GitHub Actions validates every file against the DITA 1.3 DTDs, builds HTML and PDF in strict mode, and publishes them. If a file breaks the rules, nothing is published.
- **Against my source.** I compared the output with my AsciiDoc page line by line. All 38 code blocks are identical, and 219 of its 224 lines carry over word for word. The other 5 changed only where the DITA structure needed it.

## Credit

Based on my rewrite of the Fedora Quick Docs tutorial "Publish your software on Copr, Fedora's user repository" ([PR #1142](https://forge.fedoraproject.org/docs/quick-docs/pulls/1142)). The original tutorial was written by Christopher Engelhard, Jean-Baptiste Holcroft, and Otto Urpelainen. Licensed under CC BY-SA 3.0.
