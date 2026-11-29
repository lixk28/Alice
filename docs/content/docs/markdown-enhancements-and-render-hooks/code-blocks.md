---
title: "Code Blocks"
description: "Titles, copy buttons, source files, line numbers, and syntax highlighting for fenced code."
type: docs
weight: 3
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`layouts/_markup/render-codeblock.html` replaces Hugo's default code block output. Chroma still highlights the source, but Alice adds an optional title bar and copy button, can read the code from a page resource, and passes Chroma options through the fence.

## What changes

- The fence keeps its language and Chroma output.
- `title` adds a visible title bar above the code.
- `copyable` adds a copy button with copy / success / failure states.
- `srcfile` reads the code from a page resource instead of the fence body.
- Chroma fence options such as `linenos` and `hl_lines` still work.

## Parameters

These are fence attributes, written inside the braces after the language:

- `title="..."` — title text, rendered as inline Markdown. Adds `.code-block-title`.
- `copyable=true` — injects the copy button. The page must also set `codeblock.cursed: true` so `copyCodeBlock.js` is loaded.
- `srcfile="example.go"` — read the source from a page resource. The page must be a page bundle; the fence body can stay empty.
- `linenos=table` (or `linenos=true`) — Chroma line numbers.
- `hl_lines=[2, "4-6"]` — highlight specific lines.
- `linenostart=10` — first line number when line numbers are on.
- `hl_inline=true` — inline highlighting for short snippets.

Any other Chroma option accepted by Hugo can be passed the same way; the list above is the common set.

## Title and copy button

````markdown
```go {title="hello.go", copyable=true}
fmt.Println("hello")
```
````

```go {title="hello.go", copyable=true}
fmt.Println("hello")
```

`title` is Markdownified, so emphasis and inline code work there. If the title itself contains backticks, use a `~~~` fence for the outer block.

## Source file

Put the file in the page bundle and name it in `srcfile`:

````markdown
```go {srcfile="example.go"}
```
````

The hook calls `transform.Highlight` on the resource content. The fence body is ignored, so an empty body is normal.

## Line numbers and highlighted lines

````markdown
```go {linenos=table, hl_lines=[2]}
fmt.Println("one")
fmt.Println("two")
```
````

```go {linenos=table, hl_lines=[2]}
fmt.Println("one")
fmt.Println("two")
```

## Page settings

```yaml
codeblock:
  highlight: true   # load static/css/syntax.css
  cursed: true      # load static/js/copyCodeBlock.js
```

`highlight` controls the Chroma color stylesheet. `cursed` controls the copy script; the button can be injected without it, but clicking it will not copy anything.

## Site settings

```toml
[params.codeblock.icons]
    copy = "svg/lucide/copy.svg"
    check = "svg/lucide/check.svg"
    close = "svg/lucide/x.svg"
```

These override the copy-button icons. Math fences do not use this hook: `math` goes through `render-codeblock-math.html`.
