---
title: "Paragraphs"
description: "Separate text into paragraphs and keep the lines left-aligned."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 22
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

To create paragraphs, use a blank line to separate one or more lines of text.


```markdown
I really like using Markdown.

I think I'll use it to format all of my documents from now on.
```

**Rendered output:**

<p>I really like using Markdown.</p>

<p>I think I'll use it to format all of my documents from now on.</p>


## Paragraph Best Practices

Unless the [paragraph is in a list](../paragraphs/), don't indent paragraphs with spaces or tabs.


{{< info title="Note" >}}
If you need to indent paragraphs in the output, see the section on how to <a href="https://www.markdownguide.org/hacks/#indent-tab">indent (tab)</a>.
{{< /info >}}



{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
Don't put tabs or spaces in front of your paragraphs.

Keep lines left-aligned like this.
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
This can result in unexpected
formatting problems.

  Don't add tabs or spaces in front of paragraphs.
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
