---
title: "Highlight"
description: "Syntax-highlighted code. Alice replaces Hugo's embedded highlight shortcode and keeps its arguments."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 30
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`layouts/_shortcodes/highlight.html` replaces Hugo's embedded [`highlight`](https://gohugo.io/shortcodes/highlight/) shortcode. It trims the code between the tags and passes it to Hugo's `highlight` function with the language and the options string. The call shape is unchanged: the language is the first positional argument, and the options are an optional second argument.

Fenced code blocks are the usual way to highlight code in Markdown. They pick up the title bar, copy button, and `srcfile` loading documented on the [Code Blocks]({{< relref "docs/markdown-enhancements-and-render-hooks/code-blocks" >}}) page. Use this shortcode when the code has to be inline, or when the options are easier to pass as one string.

The page needs `codeblock.highlight: true` when `[markup.highlight]` has `noClasses = false`, which is the example site's setting. That flag loads `static/css/syntax.css`. `codeblock.cursed` is only the copy button on fenced blocks; this shortcode does not render one.

## Arguments

Both arguments are positional. A call uses them by position, not by name.

| Position | Name | Description |
| --- | --- | --- |
| 1 | `LANG` | Language of the code. Case-insensitive. An empty language is left for Chroma, which guesses when `guessSyntax` is on. |
| 2 | `OPTIONS` | Comma-separated `key=value` pairs, in quotes when the value contains spaces. Keys are case-insensitive. Omitted options come from `[markup.highlight]`. |

## Options

These are Hugo's highlighter options. The example site sets them in `docs/config.toml` under `[markup.highlight]`: `guessSyntax = true`, `noClasses = false`, `lineNos = false`, `tabWidth = 4`. A value on the shortcode overrides the site value for that block.

| Option | Default | Description |
| --- | --- | --- |
| `anchorLineNos` | `false` | Wrap each line number in an anchor whose id is the line number. Applies when line numbers are on. |
| `codeFences` | `true` | Highlight fenced code blocks. |
| `guessSyntax` | `false` | Detect the language when `LANG` is empty or unknown. The example site sets this to `true`. |
| `hl_Lines` | | Space-separated lines to emphasize, such as `2-4 7`. Independent of `lineNoStart`. |
| `hl_inline` | `false` | Emit the highlighted code without a wrapping container, for inline code. |
| `lineAnchors` | | Prefix for line-number anchor ids, so two blocks on one page do not share ids. |
| `lineNoStart` | `1` | Number of the first line. Applies when line numbers are on. |
| `lineNos` | `false` | `true` or `table` for a number column, `inline` for numbers in the code, `false` to hide them. |
| `lineNumbersInTable` | `true` | With `lineNos` on, render numbers in a table cell beside the code. |
| `noClasses` | `true` | `true` writes inline styles. `false` uses Chroma classes and an external stylesheet. The example site sets `false`. |
| `style` | `monokai` | Chroma style used when `noClasses` is `true`. |
| `tabWidth` | `4` | Spaces substituted for each tab when `noClasses` is `true`. |
| `wrapperClass` | `highlight` | Class of the outer element. |

## Examples

A block with inline line numbers and one emphasized line:

```
{{</* highlight go "linenos=inline, hl_lines=2" */>}}
package main

import "fmt"
{{</* /highlight */>}}
```

{{< highlight go "linenos=inline, hl_lines=2" >}}
package main

import "fmt"
{{< /highlight >}}

Inline code takes `hl_inline=true` and stays inside the paragraph:

```
This is some {{</* highlight go "hl_inline=true" */>}}fmt.Println("inline"){{</* /highlight */>}} code.
```

This is some {{< highlight go "hl_inline=true" >}}fmt.Println("inline"){{< /highlight >}} code.
