---
title: "Relref"
description: "Insert the relative URL of a page. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 80
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`relref`](https://gohugo.io/shortcodes/relref/) shortcode inserts the relative URL of the page at a logical path. The default is the page in the current language. An absolute URL is [`ref`]({{< relref "docs/shortcodes/builtin-shortcodes/ref" >}}). Alice does not replace this template.

Use it as the destination of a Markdown link, and call it with Markdown notation, so the [link render hook]({{< relref "docs/markdown-enhancements-and-render-hooks/links" >}}) receives the URL. A plain Markdown link in this theme does not fail the build when the target is missing. `relref` does, unless `refLinksErrorLevel` says otherwise. See [Ref]({{< relref "docs/shortcodes/builtin-shortcodes/ref" >}}) for `refLinksErrorLevel` and `refLinksNotFoundURL`.

```
[Code Blocks]({{%/* relref "docs/markdown-enhancements-and-render-hooks/code-blocks" */%}})
```

[Code Blocks]({{% relref "docs/markdown-enhancements-and-render-hooks/code-blocks" %}})

## Arguments

One positional argument, the logical path, or named arguments. One call uses one form.

| Name | Description |
| --- | --- |
| `path` | Logical path of the target page. Required with named arguments. |
| `lang` | Language of the target. Default is the current language. |
| `outputFormat` | Output format of the target. Default is the current permalinkable format when the page has it, otherwise the page's primary format. |

```
[Book]({{%/* relref path="/books/book-1" lang="de" */%}})
```
