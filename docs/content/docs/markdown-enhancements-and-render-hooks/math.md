---
title: "Math"
description: "Inline and block formulas, the math fence, and Alice's three math engines."
type: docs
weight: 2
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: true
    snake: true
tex:
    math: true
codeblock:
    highlight: true
    cursed: true
---

Math is handled by two hooks:

- `render-passthrough.html` for delimited formulas (`\(...\)` and `\[...\]`).
- `render-codeblock-math.html` for the `math` fence.

Both hooks only render math when the page opts in with `tex.math: true`; otherwise the delimiters are left in the output as text. The site must also enable Goldmark passthrough, because Hugo does not merge `[markup]` from a theme.

## Enable it

```yaml
tex:
  math: true
```

The page value wins over `params.tex.math`. Site-wide defaults live under `[params.tex]`; setting `math = true` there turns math on for every page.

```toml
[markup.goldmark.extensions.passthrough]
    enable = true
    [markup.goldmark.extensions.passthrough.delimiters]
        block = [['\[', '\]'], ['$$', '$$']]
        inline = [['\(', '\)']]
```

Without passthrough, Goldmark strips the backslashes before the math hook sees them.

## Parameters

- `tex.math` — `true` renders formulas on the page; `false` leaves the delimiters as text. Default `false`.
- `tex.engine` — `mathjax` (default), `katex`, or `hugo`.
- `tex.hugo.output` — with the `hugo` engine, `mathml` (default), `html`, or `htmlAndMathml`.
- `tex.inlineBeginDelimiter` / `tex.inlineEndDelimiter` — inline delimiters, default `\(` / `\)`.
- `tex.blockBeginDelimiter` / `tex.blockEndDelimiter` — block delimiters, default `\[` / `\]`.

Page front matter overrides the site values. Keep the `params.tex` delimiters in sync with the passthrough delimiters.

## Inline and block delimiters

Inline math uses `\(...\)`. For example, `\(E = mc^2\)` renders as \(E = mc^2\).

Block math uses `\[...\]`.

````markdown
\[
\int_0^1 x^2\,dx = \frac{1}{3}
\]
````

\[
\int_0^1 x^2\,dx = \frac{1}{3}
\]

## The math fence

A fence tagged `math` is always display math.

````markdown
```math
\int_0^1 x^2\,dx = \frac{1}{3}
```
````

```math
\int_0^1 x^2\,dx = \frac{1}{3}
```

`math` is the only math fence. A fence tagged `katex` or `mathjax` would fall through to the normal code block renderer and be shown as source.

## Engines

- `mathjax` — browser rendering, widest LaTeX coverage.
- `katex` — browser rendering, faster startup.
- `hugo` — build-time rendering with Hugo's built-in KaTeX; the page ships no math JavaScript. The output must be `mathml`, `html`, or `htmlAndMathml`.

`$...$` and `$$...$$` are not enabled by default. To use them, add the delimiter pair to both the passthrough config and `params.tex`; do not add `$` casually, because `$5 and $10` would become a formula.

See [LaTeX](../../shortcodes/authoring-shortcodes/latex/) for algorithms and TikZ, which have their own switches.
