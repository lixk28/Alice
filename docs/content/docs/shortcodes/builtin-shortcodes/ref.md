---
title: "Ref"
description: "Insert the absolute URL of a page. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 70
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`ref`](https://gohugo.io/shortcodes/ref/) shortcode inserts the absolute URL of the page at a logical path. The default is the page in the current language. A relative URL is [`relref`]({{< relref "docs/shortcodes/builtin-shortcodes/relref" >}}). Alice does not replace this template.

Use it as the destination of a Markdown link, and call it with Markdown notation. Hugo then inserts the URL before Markdown runs, and the [link render hook]({{< relref "docs/markdown-enhancements-and-render-hooks/links" >}}) sees that URL. Standard notation leaves the hook a placeholder.

Ordinary Markdown links in this theme are resolved by that render hook. `ref` is for an absolute URL, another language, or another output format, and for a link that should fail the build when the target is missing.

```
[Code Blocks]({{%/* ref "docs/markdown-enhancements-and-render-hooks/code-blocks" */%}})
```

[Code Blocks]({{% ref "docs/markdown-enhancements-and-render-hooks/code-blocks" %}})

## Missing pages

A path that does not resolve fails the build. Set `refLinksErrorLevel = 'warning'` to log a warning instead, and `refLinksNotFoundURL` to point those links at a specific URL. A warning with no fallback URL inserts an empty string.

```toml {title="config.toml"}
refLinksErrorLevel = 'warning'
refLinksNotFoundURL = '/not-found/'
```

## Arguments

One positional argument, the logical path, or named arguments. One call uses one form.

| Name | Description |
| --- | --- |
| `path` | Logical path of the target page. Required with named arguments. |
| `lang` | Language of the target. Default is the current language. |
| `outputFormat` | Output format of the target. Default is the current permalinkable format when the page has it, otherwise the page's primary format. |

Named arguments, for another language or format:

```
[Book]({{%/* ref path="/books/book-1" lang="de" outputFormat="json" */%}})
```
