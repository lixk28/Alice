---
title: "Code Blocks"
description: "Titles, copy buttons, source files, line numbers, and syntax highlighting for fenced code."
date: 2026-11-30T03:31:34+09:00
lastmod: 2026-12-08T18:35:52+09:00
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

`layouts/_markup/render-codeblock.html` wraps Hugo's Chroma output. The fence language and highlighting stay the same; Alice adds an optional title bar and copy button, can load the body from a page resource, `static/`, or `assets/`, and still accepts Chroma options on the fence.

A fence tagged `math` does not use this hook — it goes through `render-codeblock-math.html`. See [Math]({{< relref "docs/markdown-enhancements-and-render-hooks/math" >}}).

## Configurations

Site defaults under `[params.codeblock]`:

```toml {title="config.toml"}
[params.codeblock]
    # Intended line cap for long fences; not wired up in the theme yet.
    maxLinesOfCode = 64
    # Copy-button labels (site-wide).
    [params.codeblock.labels]
        tooltip = "Copy!"
        success = "Copied!"
        failure = "Failed..."
    [params.codeblock.icons]
        copy = "svg/lucide/copy.svg"
        check = "svg/lucide/check.svg"
        close = "svg/lucide/x.svg"
```

`codeblock.labels` sets the copy button's idle, success, and failure text. `codeblock.icons` sets the idle / success / failure icons (`copy`, `check`, `close`) as SVG paths under `assets/` or `static/`. Both are site-wide; page front matter cannot override them.

Chroma’s site-wide defaults live under Hugo’s `[markup.highlight]` (also in `config.toml`): `guessSyntax`, `lineNos`, `tabWidth`, and the rest. See [the section overview]({{< relref "docs/markdown-enhancements-and-render-hooks" >}}) for the markup keys this section needs. Fence options on a single block still override those defaults.

## Front matter

```yaml
codeblock:
    highlight: true   # load static/css/syntax.css (Chroma colors)
    cursed: true      # load static/js/copyCodeBlock.js
```

`highlight` turns on the color stylesheet. `cursed` loads the copy script — without it a `copyable` button still renders, but clicking it does nothing.


## Options

Chroma options go in the same braces (`.Options` in the hook). Common ones:

- `linenos=table` / `linenos=true` — line numbers
- `hl_lines=[2, "4-6"]` — highlight those lines
- `linenostart=10` — first line number when numbers are on

````markdown
```go {linenos=table, hl_lines=[2], linenostart=10}
fmt.Println("one")
fmt.Println("two")
```
````

Any other [Chroma option](https://gohugo.io/content-management/syntax-highlighting/) Hugo accepts can be passed the same way. Attributes and options may be mixed in one brace list.

## Attributes

Alice-specific keys on the brace map after the language (`.Attributes` in the hook). They are not Chroma options.

| Name | Default | Required | Description |
| --- | --- | --- | --- |
| `title` | none | No | Title bar above the code; rendered as inline Markdown |
| `copyable` | `false` | No | `true` adds a copy button (needs `codeblock.cursed` on the page) |
| `srcfile` | none | No | Body to load from a page resource, `static/`, or `assets/`; lookup order is page bundle → `static/` → `assets/`; the fence body is ignored |

````markdown
```go {title="hello.go", copyable=true}
fmt.Println("hello")
```
````

## Usage

### Loading code from source file

`srcfile` loads the body from disk. The same relative path is tried in order; the first match wins:

1. a page resource in the current page bundle (`GetMatch`, so globs such as `*.go` work)
2. a file under `static/`
3. a file under `assets/`

The fence language and options still control highlighting; the fence body is ignored. Absolute paths and `..` are rejected. A missing file fails the build.

````markdown
```c {srcfile="examples/hello.c", title="hello.c", copyable=true}
```
````

```c {srcfile="examples/hello.c", title="hello.c", copyable=true}
```

That sample resolves to `static/examples/hello.c` on this example site (no matching page resource). A same-named file in the page bundle would win over `static/` or `assets/`.

### Setting code block title

`title` adds a bar above the fence. The value is Markdownified:

````markdown
```c {srcfile="examples/hello.c", title="hello.c"}
```
````

```c {srcfile="examples/hello.c", title="hello.c"}
```

Emphasis and inline code work in the title. If the title itself needs backticks, wrap the outer sample in a `~~~` fence instead of `` ``` ``.

### Adding a copy button

`copyable=true` injects the copy button. The page must set `codeblock.cursed: true` so the script loads:

````markdown
```c {srcfile="examples/hello.c", title="hello.c", copyable=true}
```
````

```c {srcfile="examples/hello.c", title="hello.c", copyable=true}
```

Labels and icons come from `params.codeblock.labels` and `params.codeblock.icons`.

### Line numbering

Use Chroma’s `linenos` with a real file via `srcfile`. `linenos=true` also works; `table` keeps numbers in a side column:

````markdown
```py {srcfile="examples/quicksort.py", title="quicksort.py", linenos=table}
```
````

```py {srcfile="examples/quicksort.py", title="quicksort.py", linenos=table}
```

`linenostart` sets the first line number when the snippet is an excerpt that should keep its original offsets. `hl_lines` is counted from that same start:

````markdown
```py {srcfile="examples/quicksort.py", title="quicksort.py", linenos=table, linenostart=100}
```
````

```py {srcfile="examples/quicksort.py", title="quicksort.py", linenos=table, linenostart=100}
```

### Line highlighting

`hl_lines` marks one or more lines (single indices or ranges). Here the base case and the recursive call are highlighted:

````markdown
```js {srcfile="examples/fibonacci.js", title="fibonacci.js", linenos=table, hl_lines=["7-9", 11]}
```
````

```js {srcfile="examples/fibonacci.js", title="fibonacci.js", linenos=table, hl_lines=["7-9", 11]}
```

