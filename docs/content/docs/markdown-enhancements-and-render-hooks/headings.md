---
title: "Headings"
description: "Heading anchors, level signs, pilcrow marks, and custom IDs."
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
- A per-level `sign` before the title (from `params.heading.hN.sign`).
- A per-level `mark` link to the heading anchor (from `params.heading.hN.mark`).

## Configuration

```toml {title="config.toml"}
[params.heading]
    [params.heading.h1]
        sign = "&num;"
        mark = "&para;"
    [params.heading.h2]
        sign = "&num;&num;"
        mark = "&para;"
    [params.heading.h3]
        sign = "&num;&num;&num;"
        mark = "&para;"
    [params.heading.h4]
        sign = "&num;&num;&num;&num;"
        mark = "&para;"
    [params.heading.h5]
        sign = "&num;&num;&num;&num;&num;"
        mark = "&para;"
    [params.heading.h6]
        sign = "&num;&num;&num;&num;&num;&num;"
        mark = "&para;"
```

`sign` and `mark` accept plain text, HTML entities, markup, or an SVG path under `assets/` / `static/` (for example `svg/lucide/pilcrow.svg`). A value ending in `.svg` is rendered with `icon.html`; anything else goes through as HTML. Empty `sign` hides the leading marker; empty `mark` hides the trailing anchor link.

## Parameters

- `{#custom-id}` — explicit ID. The hook uses it for the `id` and the mark link target.
- `{.class}` / `{class="…"}` — emitted on the heading element (same as [Hugo’s heading render hook](https://gohugo.io/render-hooks/headings/)).
- No ID — Hugo generates the anchor from the heading text.

## Custom IDs and classes

````markdown
## A custom heading {#custom-id .example}

Jump to [A custom heading](#custom-id).
````

## A custom heading {#custom-id .example}

Jump to [A custom heading](#custom-id).

The mark at the end of each heading links to the same anchor, and the table of contents uses those IDs. The visible sign is part of the rendered heading, not the Markdown source.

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
