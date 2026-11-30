---
title: "Headings"
description: "Heading anchors, visible hash marks, pilcrow links, and custom IDs."
type: docs
weight: 5
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`layouts/_markup/render-heading.html` replaces the default heading markup. Every heading gets:

- An `id` generated from the heading text or supplied explicitly.
- A visible `#`, `##`, `###`, or `####` prefix for h1–h4 (h5/h6 still get the ID and pilcrow, but no hash prefix).
- A pilcrow (`¶`) link to the heading anchor.

## Parameters

- `{#custom-id}` — explicit ID. The hook uses it for the `id` and the pilcrow target.
- No ID — Hugo generates the anchor from the heading text.

This hook does not output classes or other attributes; only the ID is used.

## Custom IDs

````markdown
## A custom heading {#custom-id}

Jump to [A custom heading](#custom-id).
````

## A custom heading {#custom-id}

Jump to [A custom heading](#custom-id).

The pilcrow at the end of each heading links to the same anchor, and the table of contents uses those IDs. The visible hash prefix is part of the rendered heading, not the Markdown source.

## TOC depth

The TOC is built from headings 2–4:

```toml
[markup.tableOfContents]
    startLevel = 2
    endLevel = 4
```

`toc.show` and `toc.snake` decide whether the page shows the TOC and the snake
progress path. Each TOC entry with subheadings can be folded with its chevron;
groups start expanded. Set `toc.collapse: true` in a page's front matter (or
`params.toc.collapse = true` site-wide) to start every group folded.
