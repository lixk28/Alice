---
title: "Superscript"
description: "Raise characters with caret-delimited superscript syntax."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 33
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

This isn't common, but some Markdown processors allow you to use *superscript* to position one or more characters slightly above the normal line of type. To create a superscript, use one caret symbol (`^`) before and after the characters.

```text
X^2^
```

The rendered output looks like this:

X<sup>2</sup>

Alternatively, if your Markdown application supports [HTML](../../basic-markdown-syntax/html/), you can use the `sup` HTML tag.

```html
X<sup>2</sup>
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/extended-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
