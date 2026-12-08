---
title: "Code"
description: "Mark inline code, indent code blocks, and escape backticks inside code."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 27
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

To denote a word or phrase as code, enclose it in backticks (`` ` ``).


```markdown
At the command prompt, type `nano`.
```

**Rendered output:**

At the command prompt, type <code class="highlighter-rouge">nano</code>.


## Escaping Backticks

If the word or phrase you want to denote as code includes one or more backticks, you can escape it by enclosing the word or phrase in double backticks (<code>``</code>).


```markdown
``Use `code` in your Markdown file.``
```

**Rendered output:**

<code>Use `code` in your Markdown file.</code>


## Code Blocks

To create code blocks, indent every line of the block by at least four spaces or one tab.

```text
    <html>
      <head>
      </head>
    </html>
```

The rendered output looks like this:

```text
<html>
  <head>
  </head>
</html>
```


{{< info title="Note" >}}
To create code blocks without indenting lines, use <a href="https://www.markdownguide.org/extended-syntax/#fenced-code-blocks">fenced code blocks</a>.
{{< /info >}}

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
