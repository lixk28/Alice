---
title: "Automatic URL Linking"
description: "Let processors turn bare URLs into links, and disable it with code spans."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 34
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

Many Markdown processors automatically turn URLs into links. That means if you type http://www.example.com, your Markdown processor will automatically turn it into a link even though you haven’t [used brackets](../../basic-markdown-syntax/links/).

```markdown
http://www.example.com
```

The rendered output looks like this:

[http://www.example.com](http://www.example.com)

## Disabling Automatic URL Linking

If you don't want a URL to be automatically linked, you can remove the link by [denoting the URL as code](../../basic-markdown-syntax/code/) with backticks.

```markdown
`http://www.example.com`
```

The rendered output looks like this:

`http://www.example.com`

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/extended-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
