---
title: "Headings"
description: "Create six levels of headings with ATX or setext syntax."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 21
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

To create a heading, add number signs (`#`) in front of a word or phrase. The number of number signs you use should correspond to the heading level. For example, to create a heading level three (`<h3>`), use three number signs (e.g., `### My Header`).


```markdown
# Heading level 1

## Heading level 2

### Heading level 3

#### Heading level 4

##### Heading level 5

###### Heading level 6
```

**Rendered output:**

<h1 class="no-anchor" data-toc-skip>Heading level 1</h1>

<h2 class="no-anchor" data-toc-skip>Heading level 2</h2>

<h3 class="no-anchor" data-toc-skip>Heading level 3</h3>

<h4 class="no-anchor">Heading level 4</h4>

<h5 class="no-anchor">Heading level 5</h5>

<h6 class="no-anchor">Heading level 6</h6>


## Alternate Syntax

Alternatively, on the line below the text, add any number of `==` characters for heading level 1 or `--` characters for heading level 2.


```markdown
Heading level 1
===============

Heading level 2
---------------
```

**Rendered output:**

<h1 class="no-anchor" data-toc-skip>Heading level 1</h1>

<h2 class="no-anchor" data-toc-skip>Heading level 2</h2>


## Heading Best Practices

Markdown applications don't agree on how to handle a missing space between the number signs (`#`) and the heading name. For compatibility, always put a space between the number signs and the heading name.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
# Here's a Heading
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
#Here's a Heading
```


You should also put blank lines before and after a heading for compatibility.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
Try to put a blank line before...

# Heading

...and after a heading.
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
Without blank lines, this might not look right.
# Heading
Don't do this!
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
