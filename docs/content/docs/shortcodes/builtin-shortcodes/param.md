---
title: "Param"
description: "Insert a front matter or site parameter. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 50
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`param`](https://gohugo.io/shortcodes/param/) shortcode inserts the value of a parameter. It reads the page front matter first, then the site parameter of the same name. A missing parameter fails the build. Alice does not replace this template.

Call it with Markdown notation so the value is part of the surrounding paragraph:

```
The date layout is {{%/* param "dateFmt" */%}}.
```

The date layout is {{% param "dateFmt" %}}.

## Arguments

One positional argument.

| Name | Description |
| --- | --- |
| `KEY` | Parameter name. A dotted path reads a nested value, such as `header.tagline`. |

## Nested values

```
{{%/* param "header.tagline" */%}}
```

The site tagline is {{% param "header.tagline" %}}.

A value in the page front matter wins over the site config for that page.
