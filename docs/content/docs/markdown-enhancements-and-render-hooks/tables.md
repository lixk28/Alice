---
title: "Tables"
description: "Responsive table wrappers, captions, sizing, alignment, and float/caption classes."
date: 2026-11-30T03:31:34+09:00
lastmod: 2026-12-08T15:36:11+09:00
type: docs
weight: 6
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`layouts/_markup/render-table.html` renders every Markdown table inside a `.table-container`, keeps the alignment from the delimiter row, and reads optional attributes for a caption, sizing, and CSS classes. The wrapper scrolls on narrow screens instead of widening the article.

For the Markdown pipe syntax itself, see [Tables]({{< relref "docs/markdown-writing-guide/extended-markdown-syntax/tables" >}}) in the writing guide.

## Configuration

Table attributes need block attribute support in the **site** config (Hugo does not merge `[markup]` from a theme):

```toml {title="config.toml"}
[markup.goldmark.parser.attribute]
    block = true
```

The example site already sets this. A blank line between the table and a `{...}` block detaches the attributes.

## Attributes

Put one `{...}` block on the line **immediately after** the table. Use the standard `class` and `id` names, or their `{.class}` and `{#id}` shorthand:

| Name | Default | Required | Description |
| --- | --- | --- | --- |
| `caption` | none | No | Caption text. Inline Markdown, like an image title. |
| `capord` | `false` | No | `true` prefixes the caption with `Table <ordinal>.`. Only used with `caption`. |
| `capclass` | none | No | Space-separated classes on the `<caption>`. |
| `class` | none | No | Space-separated classes on the `.table-container` wrapper. `{.class}` sets the same value. |
| `id` | none | No | ID on the `.table-container` wrapper. `{#id}` sets the same value. |
| `width` | none | No | Inline CSS width for the wrapper, for example `80%` or `40em`. |
| `maxwidth` | none | No | Inline CSS max-width for the wrapper. |

````markdown
| Name | Value |
| --- | --- |
| width | 80% |
{caption="Wrapper attributes" class="left" id="table-wrapper-example" width="80%"}
````

| Name | Value |
| --- | --- |
| width | 80% |
{caption="Wrapper attributes" class="left" id="table-wrapper-example" width="80%"}

Quote any value that contains spaces, `%`, or other CSS punctuation. Only the keys above are read; other attributes are ignored.

`width` and `maxwidth` are written to the wrapper’s `style` attribute unchanged. Unlike image `width`, a bare number is not converted to pixels, so include a unit.

`class` and `id` are the standard Markdown attribute names, so both the named form (`class="float right"`) and the shorthand form (`{.float .right}`) work. The caption uses `capclass`, which has no shorthand. The earlier `classes` and `capclasses` names are not read.

## Usage

### Setting the caption

A `caption` is rendered in a `<caption>` element. By default it sits below the table and is centered. The `<caption>` always carries `table-caption`; extra classes come from `capclass` (see [Alignment](#alignment)).

````markdown
| Name | Value |
| --- | --- |
| caption | below |
{caption="Default caption: below, centered"}
````

| Name | Value |
| --- | --- |
| caption | below |
{caption="Default caption: below, centered"}

The caption is parsed as Markdown, so emphasis and links work there too:

````markdown
| Text | Caption |
| --- | --- |
| markdown | rendered |
{caption="Plain *Markdown* & <em>HTML</em>"}
````

| Text | Caption |
| --- | --- |
| markdown | rendered |
{caption="Plain *Markdown* & <em>HTML</em>"}

It goes through the `markdownify` template function (inline, no wrapping `<p>`). Raw HTML needs `markup.goldmark.renderer.unsafe = true` in the site configuration. Keep the caption on one line: block-level Markdown would emit block elements inside the `<caption>`.

`capord=true` prefixes the caption with `Table <ordinal>.`, using Hugo’s zero-based table ordinal on the page (`Table 0.`, `Table 1.`, …). The counter is page-wide and does not reset between sections. Use the unquoted boolean (`capord=true` / `capord=false`): a quoted `capord="false"` is a non-empty string and still turns numbering on.

````markdown
| Key | Value |
| --- | --- |
| row | 1 |
{caption="Numbered caption" capord=true}
````

| Key | Value |
| --- | --- |
| row | 1 |
{caption="Numbered caption" capord=true}

### Adjusting table width

`width` and `maxwidth` shrink the wrapper, and the wrapper stays centered in the article. The table keeps its own `margin: 0 auto` centering inside that box. Cells use `white-space: pre`, so a wide table does not shrink to fit — it scrolls inside the wrapper instead:

````markdown
| Feature | Default | Override | Notes |
| --- | --- | --- | --- |
| caption | none | `caption="…"` | Inline Markdown in the caption text |
| capord | false | `capord=true` | Prefixes `Table <ordinal>.` before the caption |
| width | none | `width="60%"` | Caps the wrapper; overflow scrolls horizontally |
{caption="Wrapper capped at 60%" width="60%"}
````

| Feature | Default | Override | Notes |
| --- | --- | --- | --- |
| caption | none | `caption="…"` | Inline Markdown in the caption text |
| capord | false | `capord=true` | Prefixes `Table <ordinal>.` before the caption |
| width | none | `width="60%"` | Caps the wrapper; overflow scrolls horizontally |
{caption="Wrapper capped at 60%" width="60%"}

`maxwidth` is useful for reference tables that should not stretch across a wide article:

````markdown
| Option | Type | Example | Purpose |
| --- | --- | --- | --- |
| maxwidth | CSS length | `24em` | Soft cap; the table may still be narrower |
| width | CSS length | `60%` | Fixed wrapper width relative to the article |
| class | tokens | `left` / `float right` | Layout classes on the wrapper |
{caption="Capped at 24em" maxwidth="24em"}
````

| Option | Type | Example | Purpose |
| --- | --- | --- | --- |
| maxwidth | CSS length | `24em` | Soft cap; the table may still be narrower |
| width | CSS length | `60%` | Fixed wrapper width relative to the article |
| class | tokens | `left` / `float right` | Layout classes on the wrapper |
{caption="Capped at 24em" maxwidth="24em"}

Both keys can appear together. The wrapper still scrolls horizontally when the table is wider than the available space.

### Table Alignment

`class` goes on the `.table-container` wrapper (not the `<table>`). In normal flow the wrapper is full width; `left`, `center`, and `right` move the table inside that box — they do not float it.

| Class | Effect |
| --- | --- |
| `center` | Center the table (default). |
| `left` | Put the table at the left edge of the wrapper. |
| `right` | Put the table at the right edge of the wrapper. |

Without a `width` or `maxwidth`, the wrapper spans the article column, so `left` / `right` have little visible effect. Pair them with a narrower box:

```markdown
| Name | Value |
| --- | --- |
| class | center |
{caption="Centered (default)" class="center" width="60%"}
```

| Name | Value |
| --- | --- |
| class | center |
{caption="Centered (default)" class="center" width="60%"}

````markdown
| Name | Value |
| --- | --- |
| class | left |
{caption="Aligned left" class="left" width="60%"}
````

| Name | Value |
| --- | --- |
| class | left |
{caption="Aligned left" class="left" width="60%"}

````markdown
| Name | Value |
| --- | --- |
| class | right |
{caption="Aligned right" class="right" width="60%"}
````

| Name | Value |
| --- | --- |
| class | right |
{caption="Aligned right" class="right" width="60%"}

`capclass` goes on the `<caption>`. Use it for caption side and caption text alignment (names combine freely):

| Class | Effect |
| --- | --- |
| `top` / `bottom` | Caption above or below the table. Default: `bottom`. |
| `left` / `center` / `right` | Caption text alignment. Default: `center`. |

````markdown
| Name | Value |
| --- | --- |
| capclass | top left |
{caption="Above, text left" capclass="top left"}
````

| Name | Value |
| --- | --- |
| capclass | top left |
{caption="Above, text left" capclass="top left"}

````markdown
| Name | Value |
| --- | --- |
| capclass | top |
{caption="Above, text centered" capclass="top"}
````

| Name | Value |
| --- | --- |
| capclass | top |
{caption="Above, text centered" capclass="top"}

````markdown
| Name | Value |
| --- | --- |
| capclass | right |
{caption="Below, text right" capclass="right"}
````

| Name | Value |
| --- | --- |
| capclass | right |
{caption="Below, text right" capclass="right"}

Column alignment inside cells still comes from the delimiter row; see the [writing guide]({{< relref "docs/markdown-writing-guide/extended-markdown-syntax/tables" >}}).

### Floating table

`float`, `float left`, and `float right` on `class` take the wrapper out of normal flow so following text wraps around it. Bare `float` is the same as `float left`. Give the wrapper a `width` or `maxwidth`:

````markdown
| Key | Value |
| --- | --- |
| float | left |
{caption="Floated left" class="float left" width="14em"}
````

| Key | Value |
| --- | --- |
| float | left |
{caption="Floated left" class="float left" width="14em"}

Following text wraps on the right of a left float. Keep writing until the float clears, or insert a clearing element when the next block (for example a heading) must sit fully below the table.

````markdown
| Key | Value |
| --- | --- |
| float | right |
{caption="Floated right" class="float right" width="14em" capclass="top left"}
````

| Key | Value |
| --- | --- |
| float | right |
{caption="Floated right" class="float right" width="14em" capclass="top left"}

Following text wraps on the left of a right float. Caption classes still apply; `{.float .right}` is the same as `class="float right"`. The earlier `float=` and `align=` attributes are not read.

### Setting an id

`id` is written to the wrapper, so it can anchor a link or scope custom CSS. Both forms produce the same wrapper:

````markdown
| Name | Value |
| --- | --- |
| id | table-sizes |
{id="table-sizes" caption="Sizes" class="right"}

| Name | Value |
| --- | --- |
| id | table-sizes |
{#table-sizes caption="Sizes" class="right"}
````

| Name | Value |
| --- | --- |
| id | table-sizes |
{#table-sizes caption="A table with an id" class="right"}

The wrapper renders as `<div class="table-container right" id="table-sizes" ...>`, so `[Sizes](#table-sizes)` links to it. The `<table>` element itself receives no `id`.

### Styling cells

Table cells keep `white-space: pre`, so their text does not wrap; a table with long prose cells scrolls inside the wrapper instead. The stylesheet’s `table.wrap-cells` rule applies only to a class on the `<table>` (as on the raw HTML tables in the Markdown Guide), and this hook puts `class` on the wrapper, so `class="wrap-cells"` does not affect a Markdown table.

To wrap Markdown table cells, target the wrapper’s descendants from a custom stylesheet:

```css
.table-container.prose th,
.table-container.prose td {
    white-space: normal;
}

.table-container.compact th,
.table-container.compact td {
    padding: .2em .5em;
}
```

Then pass the class:

````markdown
| A long column | Another column |
| --- | --- |
| This cell wraps because the wrapper has the prose class. | Second cell. |
{class="prose" maxwidth="40em"}
````

| A long column | Another column |
| --- | --- |
| This cell wraps because the wrapper has the prose class. | Second cell. |
{class="prose" maxwidth="40em"}

The hook always emits a `<thead>` and `<tbody>` and adds no `scope` attributes. `class` and `id` apply to the wrapper; the `<table>` itself gets neither, so use wrapper descendants for custom styling.
