---
title: "Algorithm"
description: "Render pseudocode with the algorithm shortcode and pseudocode.js."
date: 2026-11-30T17:20:28+09:00
lastmod: 2026-11-30T20:54:17+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 45
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
tex:
    engine: mathjax
    algorithm: true
---

Wrap `algorithmic` markup in the `algorithm` shortcode. Pseudocode is rendered by pseudocode.js, and the math inside it is typeset for you. `params.tex.engine` selects the renderer.

## Enable it

```yaml
tex:
  engine: mathjax
  algorithm: true
```

Page front matter wins over `params.tex`. `tex.math` is not required for algorithms; formulas outside pseudocode are documented in [Math]({{< relref "docs/markdown-enhancements-and-render-hooks/math" >}}).

## Example

```
{{</* algorithm */>}}
\begin{algorithm}
\caption{Quicksort}
\begin{algorithmic}
\PROCEDURE{Quicksort}{$A, p, r$}
    \IF{$p < r$}
        \STATE $q = $ \CALL{Partition}{$A, p, r$}
        \STATE \CALL{Quicksort}{$A, p, q - 1$}
        \STATE \CALL{Quicksort}{$A, q + 1, r$}
    \ENDIF
\ENDPROCEDURE
\PROCEDURE{Partition}{$A, p, r$}
    \STATE $x = A[r]$
    \STATE $i = p - 1$
    \FOR{$j = p$ \TO $r - 1$}
        \IF{$A[j] < x$}
            \STATE $i = i + 1$
            \STATE exchange
            $A[i]$ with     $A[j]$
        \ENDIF
        \STATE exchange $A[i]$ with $A[r]$
    \ENDFOR
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
{{</* /algorithm */>}}
```

Which renders as:

{{< algorithm >}}
\begin{algorithm}
\caption{Quicksort}
\begin{algorithmic}
\PROCEDURE{Quicksort}{$A, p, r$}
    \IF{$p < r$}
        \STATE $q = $ \CALL{Partition}{$A, p, r$}
        \STATE \CALL{Quicksort}{$A, p, q - 1$}
        \STATE \CALL{Quicksort}{$A, q + 1, r$}
    \ENDIF
\ENDPROCEDURE
\PROCEDURE{Partition}{$A, p, r$}
    \STATE $x = A[r]$
    \STATE $i = p - 1$
    \FOR{$j = p$ \TO $r - 1$}
        \IF{$A[j] < x$}
            \STATE $i = i + 1$
            \STATE exchange
            $A[i]$ with     $A[j]$
        \ENDIF
        \STATE exchange $A[i]$ with $A[r]$
    \ENDFOR
\ENDPROCEDURE
\end{algorithmic}
\end{algorithm}
{{< /algorithm >}}

## Grammar

The grammar is [pseudocode.js](https://saswat.padhi.me/pseudocode.js): `\STATE`, `\IF`/`\ENDIF`, `\FOR`/`\ENDFOR`, `\WHILE`/`\ENDWHILE`, `\PROCEDURE`, `\CALL`, `\RETURN`, and `$...$` for math.

## Options

Appearance is configured under `params.tex.pseudocode`, and a page can override it:

```yaml
tex:
  pseudocode:
    lineNumber: true
    titlePrefix: "Algo"
```

| Key | Default | Meaning |
|---|---|---|
| `indentSize` | `1.6em` | Indent inside a control block. Must carry an `em` unit. |
| `commentDelimiter` | `//` | Line comment marker. Only whole-line comments work. |
| `lineNumber` | `true` | Show line numbers. |
| `lineNumberPunc` | `''` | Punctuation after a line number. |
| `noEnd` | `true` | Hide `end if`, `end procedure`, and friends. |
| `scopeLines` | `false` | Draw vertical lines for nested block scopes. |
| `titlePrefix` | `Algorithm` | Prefix before the caption number. |
| `captionCount` | unset | Restart the caption counter at this number. |

Omit a key to keep the library default.
