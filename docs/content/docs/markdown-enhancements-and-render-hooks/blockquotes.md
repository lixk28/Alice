---
title: "Blockquotes"
description: "Decorative quotation marks, source lines, and citation metadata."
type: docs
weight: 7
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`layouts/_markup/render-blockquote.html` keeps the normal blockquote content but adds decorative opening and closing quotation marks. It also reads three optional attributes for a citation line and semantic metadata.

## Parameters

Put the attributes on the line **after** the blockquote, using bare keys (no leading dot):

- `cite="..."` — the source URL. It becomes the HTML `cite` attribute on `<blockquote>`; it is metadata, not visible text.
- `src="..."` — a visible source line below the quote. The value is rendered as Markdown, so links and emphasis work.
- `align="left"|"right"` — alignment of the source line. Default is `right`.

````markdown
> Markdown is a lightweight markup language for creating formatted text.
>
> It is designed to be easy to read and write.
{cite="https://www.markdownguide.org/" src="[The Markdown Guide](https://www.markdownguide.org/)" align="left"}
````

> Markdown is a lightweight markup language for creating formatted text.
>
> It is designed to be easy to read and write.
{cite="https://www.markdownguide.org/" src="[The Markdown Guide](https://www.markdownguide.org/)" align="left"}

The `cite` attribute is useful for semantics and machine-readable source information; `src` is the human-visible attribution. Without `src`, only the quotation marks and content are rendered.

## Standard syntax

The quote body itself is ordinary Markdown:

- `>` starts a blockquote.
- A blank `>` line starts a new paragraph inside the same quote.
- `>>` nests a quote.

The blockquote hook has no page-level or site-level switch.
