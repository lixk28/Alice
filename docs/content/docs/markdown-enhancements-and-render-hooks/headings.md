---
title: "Headings"
description: "Heading anchors, level signs, pilcrow marks, and custom IDs."
date: 2026-11-30T03:31:34+09:00
lastmod: 2026-12-08T11:18:49+09:00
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

- `sign` — the marker before the heading title (for example `#`, `##`, …). Empty hides it.
- `mark` — the trailing anchor-link content that points at the heading’s `id` (for example `¶`). Empty hides the link.

Both accept plain text, HTML entities, markup, or an SVG path under `assets/` / `static/` (for example `svg/lucide/pilcrow.svg`). A value ending in `.svg` is rendered with `icon.html`; anything else goes through as HTML.

The TOC is built from headings 2–4:

```toml {title="config.toml"}
[markup.tableOfContents]
    startLevel = 2
    endLevel = 4
    ordered = false
```

## Attributes

You could customize the heading HTML id and class attributes with:
- `{#custom-id}` — explicit ID. The hook uses it for the `id` and the mark link target.
- `{.class}` / `{class="…"}` — emitted on the heading element (same as [Hugo’s heading render hook](https://gohugo.io/render-hooks/headings/)).

By default, Hugo will generate the anchor ID from the heading text, and the class will be empty.

````markdown
### A custom heading with id and class {#custom-id .custom-cls}
````

will be rendered as:

### A custom heading with id and class {#custom-id .custom-cls}

Its HTML output is:

```html {hl_lines="1"}
<h3 id="custom-id" class="custom-cls">
    <span class="heading-sign">###</span> 
    A custom heading with id and class 
    <a class="heading-pilcrow" href="#custom-id">¶</a>
</h3>
```

The mark at the end of each heading links to the same anchor, and the table of contents uses those IDs. The visible pilcrow mark is part of the rendered heading, not the Markdown source.
