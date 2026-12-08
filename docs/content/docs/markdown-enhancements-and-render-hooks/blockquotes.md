---
title: "Blockquotes"
description: "Decorative quotation marks, source lines, and citation metadata."
date: 2026-11-30T03:31:34+09:00
lastmod: 2026-12-08T15:44:41+09:00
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

`layouts/_markup/render-blockquote.html` keeps the normal blockquote content and wraps it with decorative opening and closing quotation marks. It also reads optional attributes for a visible source line and a semantic `cite` URL.

For the basic `>` syntax, nesting, and mixing other Markdown inside a quote, see [Blockquotes]({{< relref "docs/markdown-writing-guide/basic-markdown-syntax/blockquotes" >}}) in the writing guide.

## Configuration

Blockquote attributes need block attribute support in the **site** config (Hugo does not merge `[markup]` from a theme):

```toml {title="config.toml"}
[markup.goldmark.parser.attribute]
    block = true
```

The example site already sets this. A blank line between the blockquote and a `{...}` block detaches the attributes.

The blockquote hook has no page-level or site-level switch: every Markdown blockquote goes through it.

## Attributes

Put one `{...}` block on the line **immediately after** the blockquote:

| Name | Default | Required | Description |
| --- | --- | --- | --- |
| `cite` | none | No | Source URL. Becomes the HTML `cite` attribute on `<blockquote>` (metadata only, not visible text). |
| `src` | none | No | Visible attribution line below the quote. Inline Markdown (links, emphasis). |
| `align` | `right` | No | Alignment of the source line: `left` or `right`. Only used with `src`. |

````markdown
> To see we must forget the name of the thing we are looking at.
{cite="https://en.wikiquote.org/wiki/Claude_Monet" src="[Claude Monet](https://en.wikipedia.org/wiki/Claude_Monet)" align="left"}
````

> To see we must forget the name of the thing we are looking at.
{cite="https://en.wikiquote.org/wiki/Claude_Monet" src="[Claude Monet](https://en.wikipedia.org/wiki/Claude_Monet)" align="left"}

Only the keys above are read; other attributes are ignored. Quote any value that contains spaces or Markdown punctuation.

## Usage

### Setting a source

`src` adds a visible line under the quote body, prefixed with an em dash. The value goes through `markdownify`, so emphasis and links work:

````markdown
> I think, therefore I am.
{src="*René Descartes*"}
````

> I think, therefore I am.
{src="*René Descartes*"}

Without `src`, only the quotation marks and the quote body are rendered. Keep the value on one line: block-level Markdown would emit block elements inside the source line.

### Citing a URL

`cite` sets the HTML `cite` attribute on `<blockquote>`. It is for semantics and machine-readable source information; it does not print anything. Use `src` when readers should see the attribution:

````markdown
> Education is what remains after one has forgotten everything one has learned in school.
{cite="https://en.wikiquote.org/wiki/Albert_Einstein" src="[Albert Einstein](https://en.wikipedia.org/wiki/Albert_Einstein)"}
````

> Education is what remains after one has forgotten everything one has learned in school.
{cite="https://en.wikiquote.org/wiki/Albert_Einstein" src="[Albert Einstein](https://en.wikipedia.org/wiki/Albert_Einstein)"}

You can set `cite` alone when there is no visible credit to show.

### Aligning the source

`align` controls the source line only (default `right`). It does not move the quote body:

````markdown
> Simplicity is the ultimate sophistication.
{src="Leonardo da Vinci" align="left"}
````

> Simplicity is the ultimate sophistication.
{src="Leonardo da Vinci" align="left"}

````markdown
> Stay hungry. Stay foolish.
{src="Steve Jobs" align="right"}
````

> Stay hungry. Stay foolish.
{src="Steve Jobs" align="right"}
