---
title: "Horizontal Rules"
description: "Draw horizontal rules with asterisks, dashes, or underscores."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 28
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

To create a horizontal rule, use three or more asterisks (`***`), dashes (`---`), or underscores (`___`) on a line by themselves.

```markdown
***

---

_________________
```

The rendered output of all three looks identical:

---

## Horizontal Rule Best Practices

For compatibility, put blank lines before and after horizontal rules.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
Try to put a blank line before...

---

...and after a horizontal rule.
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
Without blank lines, this would be a heading.
---
Don't do this!
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
