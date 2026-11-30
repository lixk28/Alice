---
title: "Tables"
description: "Responsive table wrappers, captions, sizing, alignment, and float/caption classes."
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

`layouts/_markup/render-table.html` renders every Markdown table inside a
`.table-container`, keeps the alignment from the delimiter row, and reads
optional attributes for a caption, sizing, and CSS classes. The wrapper
scrolls on narrow screens instead of widening the article.

## Attribute syntax

Put one `{...}` block on the line **immediately after** the table. Use the
standard `class` and `id` names, or their `{.class}` and `{#id}` shorthand:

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

Quote any value that contains spaces, `%`, or other CSS punctuation. A blank
line between the table and the block detaches it. Only the keys below are
read; other attributes are ignored.

Table attributes need `markup.goldmark.parser.attribute.block = true` in the
site configuration (the example site sets it). Hugo does not merge `[markup]`
from a theme.

## Parameters

| Name | Default | Description |
| --- | --- | --- |
| `caption` | none | Caption text. Plain text: Markdown and HTML are escaped, not rendered. |
| `capord` | `false` | `true` prefixes the caption with `Table <ordinal>.`. Only used with `caption`. |
| `capclass` | none | Space-separated classes on the `<caption>`. |
| `class` | none | Space-separated classes on the `.table-container` wrapper. `{.class}` sets the same value. |
| `id` | none | ID on the `.table-container` wrapper. `{#id}` sets the same value. |
| `width` | none | Inline CSS width for the wrapper, for example `80%` or `40em`. |
| `maxwidth` | none | Inline CSS max-width for the wrapper. |

`width` and `maxwidth` are written to the wrapper's `style` attribute
unchanged. Unlike image `width`, a bare number is not converted to pixels, so
include a unit.

`class` and `id` are the standard Markdown attribute names, so both the named
form (`class="float right"`) and the shorthand form (`{.float .right}`) work.
The caption uses `capclass`, which has no shorthand. The earlier `classes` and
`capclasses` names are not read.

### Numbering

`capord` uses Hugo's zero-based table ordinal, so the first table on a page is
`Table 0.`, the second is `Table 1.`, and so on. The counter is page-wide and
does not reset between sections.

The attribute is tested for truthiness. Use the unquoted boolean
(`capord=true` or `capord=false`): a quoted `capord="false"` is a non-empty
string and still turns numbering on.

````markdown
| Key | Value |
| --- | --- |
| row | 1 |
{caption="Numbered caption" capord=true}
````

On a page where this is the first table, the caption becomes
`Table 0. Numbered caption`.

## Alignment

The delimiter row controls each column:

- `:---` — left.
- `:---:` — center.
- `---:` — right.
- `---` — no inline alignment style; the browser default applies.

````markdown
| Left | Center | Right |
| :--- | :----: | ----: |
| one | two | three |
| four | five | six |
````

| Left | Center | Right |
| :--- | :----: | ----: |
| one | two | three |
| four | five | six |

The hook writes the alignment as an inline `text-align` on every `<th>` and
`<td>`, so it applies to header and body cells alike.

## Captions

A `caption` is rendered in a `<caption>` element. The base style puts it below
the table and centers the text:

| Name | Value |
| --- | --- |
| caption | below |
{caption="Default caption: below, centered"}

Use `capclass` to move it above the table, align its text, or both. Class
names combine freely:

| Name | Value |
| --- | --- |
| capclass | top left |
{caption="Above the table, aligned left" capclass="top left"}

Available caption classes:

| Class | Effect |
| --- | --- |
| `top` / `bottom` | Caption side. Default: `bottom`. |
| `left` / `center` / `right` | Caption text alignment. Default: `center`. |

The `<caption>` always carries `table-caption`; `capclass` adds to it. The
caption is escaped text, not Markdown:

````markdown
| Text | Caption |
| --- | --- |
| escaped | yes |
{caption="Plain *Markdown* & <em>HTML</em>"}
````

| Text | Caption |
| --- | --- |
| escaped | yes |
{caption="Plain *Markdown* & <em>HTML</em>"}

## Sizing

`width` and `maxwidth` apply to the wrapper. The table keeps its own
`margin: 0 auto` centering inside that box:

````markdown
| Name | Value |
| --- | --- |
| width | 60% |
{caption="A narrower wrapper" width="60%"}
````

| Name | Value |
| --- | --- |
| width | 60% |
{caption="A narrower wrapper" width="60%"}

`maxwidth` is useful for reference tables that should not stretch across a
wide article:

| Key | Value |
| --- | --- |
| maxwidth | 24em |
{caption="Capped at 24em" maxwidth="24em"}

Both keys can appear together. The wrapper still scrolls horizontally when the
table is wider than the available space.

## Classes and layout

`class` and `id` go on the `.table-container` wrapper, not on the `<table>`.
`capclass` goes on the `<caption>`.

| Class | Applies to | Effect |
| --- | --- | --- |
| `center` | wrapper | Center the table. This is also the default. |
| `left` | wrapper | Put the table at the left edge of the wrapper. |
| `right` | wrapper | Put the table at the right edge of the wrapper. |
| `float` | wrapper | Float the wrapper left. |
| `float left` / `float right` | wrapper | Float the wrapper to a specific side. |
| `top` / `bottom` | caption | Caption above or below the table. |
| `left` / `center` / `right` | caption | Caption text alignment. |

In normal flow the wrapper is full width; `width` and `maxwidth` change its
box. `left` and `right` move the table inside the wrapper; they do not float
it. With `float`, the wrapper leaves the flow and the following text wraps
around it, so give it a `width` or `maxwidth`:

````markdown
| Key | Value |
| --- | --- |
| float | right |
{caption="Floated right" class="float right" width="16em" capclass="top left"}
````

The earlier `float=` and `align=` attributes are not read: use
`class="float right"` for a floated table, and the delimiter row for column
alignment.

A floated table needs enough clearance. Use a following paragraph or a
clearing element if the next heading should stay below it.

## ID and anchors

`id` is written to the wrapper, so it can anchor a link or scope custom CSS.
Both forms produce the same wrapper:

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

The wrapper renders as
`<div class="table-container right" id="table-sizes" ...>`, so
`[Sizes](#table-sizes)` links to it. The `<table>` element itself receives no
`id`.

## Cells and custom CSS

Table cells keep `white-space: pre`, so their text does not wrap; a table with
long prose cells scrolls inside the wrapper instead. The stylesheet's
`table.wrap-cells` rule applies only to a class on the `<table>` (as on the
raw HTML tables in the Markdown Guide), and this hook puts `class` on the
wrapper, so `class="wrap-cells"` does not affect a Markdown table.

To wrap Markdown table cells, target the wrapper's descendants from a custom
stylesheet:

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

The hook always emits a `<thead>` and `<tbody>` and adds no `scope`
attributes. `class` and `id` apply to the wrapper; the `<table>` itself gets
neither, so use wrapper descendants for custom styling.
