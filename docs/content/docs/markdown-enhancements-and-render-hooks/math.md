---
title: "Math"
description: "Inline and block formulas, delimiters, the math fence, and engine selection."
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

## Inline math

Inline math goes in `\(...\)`:

````markdown
Inline math sits in a sentence: \(a^2 + b^2 = c^2\).
````

Rendered: inline math sits in a sentence, \(a^2 + b^2 = c^2\).

`$...$` is off by default so a price like $5 stays text; set `params.tex.inlineBeginDelimiter` and `inlineEndDelimiter` to `$` to use it. The default `\(...\)` needs Hugo's passthrough extension, which the example site enables in `docs/config.toml`.

## Block math

Display math goes in `\[...\]`:

````markdown
\[
A = \begin{pmatrix}
a_{11} & a_{12} \\
a_{21} & a_{22}
\end{pmatrix},
\qquad
f(x) = \begin{cases}
x^2 & x \ge 0, \\
-x  & x < 0.
\end{cases}
\]
````

Which renders as:

\[
A = \begin{pmatrix}
a_{11} & a_{12} \\
a_{21} & a_{22}
\end{pmatrix},
\qquad
f(x) = \begin{cases}
x^2 & x \ge 0, \\
-x  & x < 0.
\end{cases}
\]

Aligned equations, with summation and fractions:

````markdown
\[
\begin{aligned}
\nabla \cdot \mathbf{E} &= \frac{\rho}{\varepsilon_0}, \\
\nabla \times \mathbf{B} &= \mu_0 \mathbf{J}
    + \mu_0 \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}, \\
\sum_{k=1}^{n} k &= \frac{n(n+1)}{2}.
\end{aligned}
\]
````

Which renders as:

\[
\begin{aligned}
\nabla \cdot \mathbf{E} &= \frac{\rho}{\varepsilon_0}, \\
\nabla \times \mathbf{B} &= \mu_0 \mathbf{J}
    + \mu_0 \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}, \\
\sum_{k=1}^{n} k &= \frac{n(n+1)}{2}.
\end{aligned}
\]

## The math fence

A fence tagged `math` is always display math and keeps long expressions readable in the source.

````markdown
```math
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
```
````

```math
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
```

`math` is the only math fence. A fence tagged `katex` or `mathjax` would fall through to the normal code block renderer and be shown as source.

## Delimiters

- `$...$` and `$$...$$` are not enabled by default. To use them, add the delimiter pair to both the passthrough config and `params.tex`; do not add `$` casually, because `$5 and $10` would become a formula.
- KaTeX (the `katex` and `hugo` engines) has no CJK glyphs, so use `mathjax` for formulas containing Chinese.
- With `engine = 'hugo'`, `params.tex.hugo.output` picks `mathml` (the default), `html`, or `htmlAndMathml`; page front matter can override it.

## Engines

- `mathjax` — browser rendering, widest LaTeX coverage.
- `katex` — browser rendering, faster startup.
- `hugo` — build-time rendering with Hugo's built-in KaTeX; the page ships no math JavaScript. The output must be `mathml`, `html`, or `htmlAndMathml`.

## Algorithms and TikZ

The `algorithm` and `tikz` shortcodes are documented in [Algorithm](../../shortcodes/authoring-shortcodes/algorithm/) and [TikZ](../../shortcodes/authoring-shortcodes/tikz/). They have their own switches and do not use the inline/block math delimiters above.
