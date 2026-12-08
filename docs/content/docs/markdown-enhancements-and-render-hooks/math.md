---
title: "Math"
description: "Inline and block formulas, delimiters, the math fence, and engine selection."
date: 2026-11-30T03:31:34+09:00
lastmod: 2026-11-30T20:54:17+09:00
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

Two hooks render math: `render-passthrough.html` for `\(...\)` / `\[...\]`, and `render-codeblock-math.html` for the `math` fence. Both only run when the page opts in with `tex.math`; otherwise the delimiters stay as text.

Hugo does not merge `[markup]` from a theme, so every site that uses math must enable Goldmark passthrough itself (see [the section overview](../)). Without it, Goldmark strips the backslashes before the hook sees the formula.

## Configurations

Site defaults live under `[params.tex]`. Setting `math = true` there turns math on for every page. A page can still override any of these keys; page front matter wins over `params.tex`.

```toml {title="config.toml"}
[params.tex]
    # mathjax (browser, widest LaTeX; use for CJK) |
    # katex (browser, faster; no CJK) |
    # hugo (build-time KaTeX; no math JS on the page)
    engine = 'mathjax'
    math = false
    # Empty = defaults \(...\) / \[...\]. Set '$' / '$$' to use dollars
    # instead; keep these in sync with the passthrough pairs below.
    inlineBeginDelimiter = ''
    inlineEndDelimiter = ''
    blockBeginDelimiter = ''
    blockEndDelimiter = ''
    [params.tex.hugo]
        # mathml | html | htmlAndMathml
        output = 'mathml'
```

Passthrough is required in the **site** config (not the theme):

```toml {title="config.toml"}
[markup.goldmark.extensions.passthrough]
    enable = true
    [markup.goldmark.extensions.passthrough.delimiters]
        block = [['\[', '\]'], ['$$', '$$']]
        inline = [['\(', '\)']]
```

`$...$` / `$$...$$` stay off by default so a price like $5 is not math. To use them, set both the passthrough pairs and the `params.tex` delimiters; do not add `$` casually (`$5 and $10` would become a formula).

Typically, you would set the math engine in the site config, and then override it on a page basis if needed.
Add the following to the page front matter to enable math on the page:

```yaml
tex:
    math: true
    engine: mathjax    # mathjax (default) | katex | hugo
```

## Writing math

### Inline math

Wrap inline formulas in `\(...\)`:

````markdown
The Pythagorean theorem: \(a^2 + b^2 = c^2\).
````

The Pythagorean theorem: \(a^2 + b^2 = c^2\).

### Block math

Display math goes in `\[...\]`.

````markdown
The Pythagorean theorem:
\[
a^2 + b^2 = c^2
\]
````

The Pythagorean theorem:
\[
a^2 + b^2 = c^2
\]

### Math fence

A fence tagged `math` is always display math. Prefer it for long sources, or for environments like `align` that are not covered by the passthrough pairs:

````markdown
The Gaussian integral:
```math
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
```
````

The Gaussian integral:
```math
\int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
```

## Examples

Adapted from the [MathJax v4 TeX / HTML demo](https://mathjax.github.io/MathJax-demos-web/page/tex-chtml.html). Delimiters use Alice defaults; `\begin{align}` uses the `math` fence.

When \(a \ne 0\), there are two solutions to \(ax^2 + bx + c = 0\) and they are

\[
x = {-b \pm \sqrt{b^2-4ac} \over 2a}.
\]

The Lorenz equations:

```math
\begin{align}
\dot{x} & = \sigma(y-x) \\
\dot{y} & = \rho x - y - xz \\
\dot{z} & = -\beta z + xy
\end{align}
```

The Cauchy–Schwarz inequality:

\[
\left( \sum_{k=1}^n a_k b_k \right)^{\!\!2} \leq
\left( \sum_{k=1}^n a_k^2 \right)
\left( \sum_{k=1}^n b_k^2 \right)
\]

A cross product formula:

\[
\mathbf{V}_1 \times \mathbf{V}_2 =
\begin{vmatrix}
\mathbf{i} & \mathbf{j} & \mathbf{k} \\
\frac{\partial X}{\partial u} & \frac{\partial Y}{\partial u} & 0 \\
\frac{\partial X}{\partial v} & \frac{\partial Y}{\partial v} & 0
\end{vmatrix}
\]

The probability of getting \(k\) heads when flipping \(n\) coins is

\[
P(E) = {n \choose k} p^k (1-p)^{n-k}
\]

An identity of Ramanujan:

```math
\frac{1}{\left(\sqrt{\phi \sqrt{5}}-\phi\right) e^{\frac{2}{5} \pi}}
=
1 + \dfrac{e^{-2\pi}}{1 + \dfrac{e^{-4\pi}}{1 + \dfrac{e^{-6\pi}}{1 + \dfrac{e^{-8\pi}}{1+\ldots}}}}
```

A Rogers–Ramanujan identity:

```math
1 + \frac{q^2}{(1-q)}+\frac{q^6}{(1-q)(1-q^2)}+\cdots
=
\prod_{j=0}^{\infty}\frac{1}{(1-q^{5j+2})(1-q^{5j+3})},
\quad\quad \text{for } |q| < 1.
```

Maxwell's equations:

```math
\begin{align}
\nabla \times \vec{\mathbf{B}}\, - \frac{1}{c}\, \frac{\partial\vec{\mathbf{E}}}{\partial t}
  & = \frac{4\pi}{c}\vec{\mathbf{j}} \\[3pt]
\nabla \cdot \vec{\mathbf{E}}
  & = 4 \pi \rho \\[3pt]
\nabla \times \vec{\mathbf{E}}\, + \frac{1}{c}\, \frac{\partial\vec{\mathbf{B}}}{\partial t}
  & = \vec{\mathbf{0}} \\[3pt]
\nabla \cdot \vec{\mathbf{B}}
  & = 0
\end{align}
```

Finally, while display equations look good for a page of samples, the ability to mix math and text in a paragraph is also important. This expression \(\sqrt{3x-1}+(1+x)^2\) is an example of an inline equation. As you see, MathJax equations can be used this way as well, without unduly disturbing the spacing between lines.

## Writing Algorithms

See [Algorithm]({{< relref "docs/shortcodes/authoring-shortcodes/algorithm" >}}).

## Rendering TikZ

See [TikZ]({{< relref "docs/shortcodes/authoring-shortcodes/tikz" >}}).
