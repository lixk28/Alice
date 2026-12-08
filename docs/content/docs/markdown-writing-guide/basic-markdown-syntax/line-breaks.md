---
title: "Line Breaks"
description: "Insert hard line breaks with trailing spaces or the HTML br tag."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 23
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

To create a line break or new line (`<br>`), end a line with two or more spaces, and then type return.


```markdown
This is the first line.  
And this is the second line.
```

**Rendered output:**

<p>This is the first line.<br />   
And this is the second line.</p>


## Line Break Best Practices

You can use two or more spaces (commonly referred to as "trailing whitespace") for line breaks in nearly every Markdown application, but it's controversial. It's hard to see trailing whitespace in an editor, and many people accidentally or intentionally put two spaces after every sentence. For this reason, you may want to use something other than trailing whitespace for line breaks. If your Markdown application [supports HTML](../html/), you can use the `<br>` HTML tag.

For compatibility, use trailing white space or the `<br>` HTML tag at the end of the line.

There are two other options I don't recommend using. CommonMark and a few other lightweight markup languages let you type a backslash (`\`) at the end of the line, but not all Markdown applications support this, so it isn't a great option from a compatibility perspective. And at least a couple lightweight markup languages don't require anything at the end of the line — just type return and they'll create a line break.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
First line with two spaces after.  
And the next line.

First line with the HTML tag after.<br>
And the next line.
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
First line with a backslash after.\
And the next line.

First line with nothing after.
And the next line.
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
