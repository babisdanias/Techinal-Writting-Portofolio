---
id: fedora-copr-rewrite
title: Rewriting Fedora's Copr publishing tutorial
description: I rewrote a broken Fedora Quick Docs tutorial in AsciiDoc and tested every step. Merged as PR #1142.
sidebar_position: 1
---

# Rewriting Fedora's Copr publishing tutorial

**AsciiDoc · Antora · RPM packaging · Testing · Git · Open source**

Fedora's tutorial "Publish your software on Copr" teaches developers to package their software as RPMs, publish it in Copr, Fedora's user repository, and automate every release from a Git tag. It had stopped working. I took on the open issue, rewrote the whole page, and tested every step. Fedora Docs reviewed and merged it.

**Read it:** [Live page on Fedora Docs](https://docs.fedoraproject.org/en-US/quick-docs/publish-rpm-on-copr/) · [Pull request #1142](https://forge.fedoraproject.org/docs/quick-docs/pulls/1142)

## The problem

The tutorial's example code lived in a demo repository on Pagure. When Pagure was retired, the repository went with it. Readers could no longer get the code, so they couldn't follow the tutorial.

## What I did

- **Made it self-contained.** The sample program and the spec file are now on the page, so readers need nothing else.
- **Brought it up to date with current Fedora:** pyproject RPM macros, a `dnf builddep` step, the dnf5 prompts, and the current Copr and GitHub labels.
- **Rewrote it for readers who follow along.** Each command has its own block, followed by what the reader will see and what to do next.
- **Removed every dead link.**

The pull request rewrote the page end to end: about 500 lines added and 130 removed.

## How I tested it

- **Every step, on a clean system.** I ran the whole tutorial on a fresh Fedora 45 Workstation VM, with a real GitHub repository, Copr project, and webhook. Every command and output on the page comes from that run.
- **Every build target.** The package builds for Fedora 45, Rawhide, and EPEL 10. It fails on EPEL 8 and EPEL 9, and I traced why: EPEL 8's RPM doesn't support `%generate_buildrequires`, and EPEL 9's setuptools can't read the `[project]` table. The page tells readers to skip those two.
- **What I couldn't run, I checked at the source.** I verified the "Package from source tarballs" section against tito's source code.
- **Style and build.** Vale (Red Hat style) found 0 errors, and I previewed the page locally with Fedora's docs builder.

## Credit

The original tutorial was written by Christopher Engelhard, Jean-Baptiste Holcroft, and Otto Urpelainen.

## What came next

I later restructured this tutorial into DITA 1.3 topics: [see the DITA sample](../dita-fedora-copr/dita-sample.md).
