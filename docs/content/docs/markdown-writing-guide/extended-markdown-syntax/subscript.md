---
title: "Subscript"
description: "Lower characters with tilde-delimited subscript syntax."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 32
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

This isn't common, but some Markdown processors allow you to use *subscript* to position one or more characters slightly below the normal line of type. To create a subscript, use one tilde symbol (`~`) before and after the characters.

```text
H~2~O
```

The rendered output looks like this:

H<sub>2</sub>O


{{< tip title="Tip" >}}
Be sure to test this in your Markdown application before using it. Some Markdown applications use one tilde symbol before and after words not for subscript, but for <a href="../strikethrough/">strikethrough</a>.
{{< /tip >}}


Alternatively, if your Markdown application supports [HTML](../../basic-markdown-syntax/html/), you can use the `sub` HTML tag.

```html
H<sub>2</sub>O
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/extended-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
