---
title: "Tables"
description: "Responsive table wrappers, captions, sizing, and column alignment."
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

`layouts/_markup/render-table.html` wraps every Markdown table in a `.table-container`, keeps the alignment from the delimiter row, and reads optional attributes for a caption and sizing.

## Parameters

Put the attributes on the line **after** the table, using bare keys (no leading dot):

- `caption="..."` — caption text above the table.
- `capord=true` — prefix the caption with `Table <ordinal>.` using Hugo's zero-based table ordinal.
- `capclasses="..."` — extra classes on the `<caption>`.
- `classes="..."` — extra classes on the `.table-container`.
- `width="..."` — inline width on the wrapper.
- `maxwidth="..."` — inline max-width on the wrapper.

## Alignment

The delimiter row controls each column:

- `:---` — left.
- `:---:` — center.
- `---:` — right.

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

## Caption and size

````markdown
| Name | Value |
| --- | --- |
| width | 80% |
{caption="Wrapper attributes" classes="wide" width="80%"}
````

| Name | Value |
| --- | --- |
| width | 80% |
{caption="Wrapper attributes" classes="wide" width="80%"}

The wrapper scrolls horizontally on narrow screens instead of widening the article. `capord=true` is useful when a page has several tables; it numbers the captions automatically.
