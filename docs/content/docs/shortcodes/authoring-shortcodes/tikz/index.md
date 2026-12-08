---
title: "TikZ"
description: "Render TikZ diagrams with the tikz shortcode, pre-rendered or via TikZJax."
date: 2026-11-30T17:20:28+09:00
lastmod: 2026-11-30T17:20:28+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 46
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
tex:
    tikz: true
---

Wrap TikZ markup in the `tikz` shortcode. A fence tagged `tikz` is treated as an ordinary code block (handy for showing the source), so the shortcode is the only way to render a diagram.

## Enable it

```yaml
tex:
  tikz: true
```

Page front matter wins over `params.tex`. `tex.math` is not required for TikZ.

## Examples

### Shaded circle

A shaded circle with a labelled radius:

```
{{</* tikz */>}}
\begin{tikzpicture}[scale=1.2]
\draw[thick, fill=blue!12] (0,0) circle (1.5cm);
\draw[->, thick] (0,0) -- (1.5,0) node[midway, below] {$r$};
\fill (0,0) circle (2pt) node[below left] {$O$};
\draw[dashed] (-1.5,0) -- (1.5,0);
\end{tikzpicture}
{{</* /tikz */>}}
```

Which renders as:

{{< tikz >}}
\begin{tikzpicture}[scale=1.2]
\draw[thick, fill=blue!12] (0,0) circle (1.5cm);
\draw[->, thick] (0,0) -- (1.5,0) node[midway, below] {$r$};
\fill (0,0) circle (2pt) node[below left] {$O$};
\draw[dashed] (-1.5,0) -- (1.5,0);
\end{tikzpicture}
{{< /tikz >}}


### Commutative square

A commutative square, where TikZ beats a picture:

```
{{</* tikz */>}}
\begin{tikzpicture}[scale=1]
\node (A) at (0,1.4) {$A$};
\node (B) at (3,1.4) {$B$};
\node (C) at (0,0) {$C$};
\node (D) at (3,0) {$D$};
\draw[->] (A) -- node[above] {$f$} (B);
\draw[->] (A) -- node[left] {$g$} (C);
\draw[->] (B) -- node[right] {$h$} (D);
\draw[->] (C) -- node[below] {$k$} (D);
\draw[->, dashed] (A) to[bend right=20] node[above left] {$\exists!$} (D);
\end{tikzpicture}
{{</* /tikz */>}}
```

Which renders as:

{{< tikz >}}
\begin{tikzpicture}[scale=1]
\node (A) at (0,1.4) {$A$};
\node (B) at (3,1.4) {$B$};
\node (C) at (0,0) {$C$};
\node (D) at (3,0) {$D$};
\draw[->] (A) -- node[above] {$f$} (B);
\draw[->] (A) -- node[left] {$g$} (C);
\draw[->] (B) -- node[right] {$h$} (D);
\draw[->] (C) -- node[below] {$k$} (D);
\draw[->, dashed] (A) to[bend right=20] node[above left] {$\exists!$} (D);
\end{tikzpicture}
{{< /tikz >}}

## Colors

Only TikZ's base colour set is available (`red`, `blue`, `black`, `gray`, and mixtures like `blue!12`). Names from the extended xcolor sets, such as `AliceBlue`, are not defined unless a site preloads them.

## Rendering

TikZ is pre-rendered to static SVG by `npm run build:tikz` (`scripts/build-tikz.js`), which runs `node-tikzjax` — a Node + WebAssembly build of [TikZJax](https://tikzjax.com) — writes `assets/tikz/<hash>.svg` plus the Computer Modern fonts the diagrams use, and lets the theme inline the result. A built site then needs neither network access nor a client-side renderer. Both `npm run build` and `npm run build:docs` run the step before `hugo`. Without it — or inside `hugo server`, which keeps editing fast — the block falls back to the TikZJax CDN renderer. Everything else on this page ships with the theme.
