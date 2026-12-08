---
title: "Overview"
description: "An introduction to the Alice theme and how its documentation is organized."
date: 2026-11-26T18:55:06+09:00
lastmod: 2026-11-30T17:20:28+09:00
pinned: true
type: docs
weight: 10
aliases: ["/posts/overview/"]
categories: ["Documentation"]
tags: ["Alice"]
toc:
    show: true
    snake: true
---

Alice is a classic, editorial Hugo theme for blogs and documentation. It keeps
plain Markdown readable, adds a small set of reusable components, and lets each
site turn those components on or off.

## Documentation map

- [Basic Markdown Syntax](../markdown-writing-guide/basic-markdown-syntax/) covers headings, lists,
  links, images, tables, and other everyday Markdown.
- [Markdown Enhancements and Render Hooks](../markdown-enhancements-and-render-hooks/) covers
  the Goldmark settings and render hooks that extend Markdown.
- [Shortcodes](../shortcodes/) covers the component library and content helpers:
    - [Widgets & Components](../shortcodes/widgets-and-components/) covers icons,
      labels, cards, buttons, form controls, tabs, dropdowns, admonitions,
      details, the carousel, and the code editor.
    - [Authoring Shortcodes](../shortcodes/authoring-shortcodes/) covers
      attachments, sidenotes, commands, algorithms, TikZ diagrams, dropcaps, secrets,
      keyboard keys, ruby annotations, and other content helpers.
    - [Miscellaneous Shortcodes](../shortcodes/miscellaneous-shortcodes/)
      covers the smaller helpers that do not belong to a component.
- [Configuration and Customizations](../configuration-and-customizations/)
  covers site parameters, menus, and theme overrides.

## Getting help

Each docs page keeps its own table of contents on the right. The page tree on
the left follows the sections under `content/docs/`, so a new folder with an
`_index.md` becomes a new group in the navigation.
