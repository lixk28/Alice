---
title: "Markdown Enhancements and Render Hooks"
description: "The Goldmark settings and custom render hooks that extend Markdown."
date: 2024-10-04T00:09:24+08:00
lastmod: 2024-10-04T00:09:24+08:00
type: docs
weight: 30
aliases: ["/posts/markdown-options-and-extensions/"]
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: false
treenav:
    collapse: false
---

Alice does not invent a second Markdown dialect. It keeps the Markdown you write portable and replaces Hugo's default HTML for a few elements. The replacements live in `layouts/_markup/` and are called **render hooks**.

Each hook page below answers the same questions:

- What does the hook change in the rendered output?
- Which Markdown or fence attributes does it read, and what do they do?
- Which page or site settings switch it on?
- What are the defaults?

The hooks covered here are:

- [Code Blocks](code-blocks/) — titles, copy buttons, source files, line numbers, Chroma options.
- [Math](math/) — delimited formulas, the `math` fence, and engine selection.
- [Images](images/) — figures, captions, width and float classes, lightbox.
- [Links](links/) — icons by destination type (`external`, `internal`, `fragment` up/down, `mail`, `tel`, `sms`), icon position, and new-tab behavior.
- [Headings](headings/) — anchors, visible hashes, and custom IDs.
- [Tables](tables/) — the responsive wrapper, captions, numbering, sizing, alignment, and float/caption classes.
- [Blockquotes](blockquotes/) — quotation marks, source lines, and citation metadata.

## Shared Goldmark settings

These come from `config.toml` and affect several hooks at once:

- `markup.goldmark.renderer.unsafe = true` allows raw HTML in Markdown.
- `markup.goldmark.parser.attribute.block = true` and `attribute.title = true` enable heading IDs and the image attributes used below.
- `markup.goldmark.parser.wrapStandAloneImageWithinParagraph = false` lets a standalone image become a `<figure>` instead of staying inside a paragraph.
- `markup.highlight.guessSyntax = true` lets Chroma guess a language when the fence has none.
- `markup.tableOfContents.startLevel = 2` and `endLevel = 4` control which headings appear in the TOC.

Page-level switches such as `codeblock.highlight`, `codeblock.cursed`, `toc.snake`, and `tex.math` are documented on the page that uses them.
