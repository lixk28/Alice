---
title: "Highlight"
description: "Mark text as highlighted with double equals signs or the mark tag."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 31
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

This isn't common, but some Markdown processors allow you to highlight text. The result looks <mark>like this</mark>. To highlight words, use two equal signs (`==`) before and after the words.

```text
I need to highlight these ==very important words==.
```

The rendered output looks like this:

I need to highlight these <mark>very important words</mark>.

Alternatively, if your Markdown application supports [HTML](../../basic-markdown-syntax/html/), you can use the `mark` HTML tag.

```html
I need to highlight these <mark>very important words</mark>.
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/extended-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
