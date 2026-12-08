---
title: "Heading IDs"
description: "Assign custom IDs to headings and link directly to them."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 26
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

Many Markdown processors support custom IDs for [headings](../../basic-markdown-syntax/headings/) — some Markdown processors automatically add them. Adding custom IDs allows you to link directly to headings and modify them with CSS. To add a custom heading ID, enclose the custom ID in curly braces on the same line as the heading.

```text
### My Great Heading {#custom-id}
```

The HTML looks like this:

```html
<h3 id="custom-id">My Great Heading</h3>
```

## Linking to Heading IDs {#heading-ids}

You can link to headings with custom IDs in the file by creating a [standard link](../../basic-markdown-syntax/links/) with a number sign (`#`) followed by the custom heading ID. These are commonly referred to as *anchor links*.


```markdown
[Heading IDs](#heading-ids)
```

**Rendered output:**

<a href="#heading-ids">Heading IDs</a>


Other websites can link to the heading by adding the custom heading ID to the full URL of the webpage (e.g, `[Heading IDs](https://www.markdownguide.org/extended-syntax#heading-ids)`).

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/extended-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
