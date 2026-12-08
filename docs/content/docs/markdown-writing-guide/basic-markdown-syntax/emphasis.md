---
title: "Emphasis"
description: "Bold and italicize text with asterisks and underscores, including the recommended forms."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 24
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

You can add emphasis by making text bold or italic.

## Bold

To bold text, add two asterisks or underscores before and after a word or phrase. To bold the middle of a word for emphasis, add two asterisks without spaces around the letters.


```markdown
I just love **bold text**.

I just love __bold text__.

Love**is**bold
```

**Rendered output:**

I just love <strong>bold text</strong>.

I just love <strong>bold text</strong>.

Love<strong>is</strong>bold


### Bold Best Practices

Markdown applications don't agree on how to handle underscores in the middle of a word. For compatibility, use asterisks to bold the middle of a word for emphasis.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
Love**is**bold
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
Love__is__bold
```


## Italic

To italicize text, add one asterisk or underscore before and after a word or phrase. To italicize the middle of a word for emphasis, add one asterisk without spaces around the letters.


```markdown
Italicized text is the *cat's meow*.

Italicized text is the _cat's meow_.

A*cat*meow
```

**Rendered output:**

Italicized text is the <em>cat’s meow</em>.

Italicized text is the <em>cat’s meow</em>.

A<em>cat</em>meow


### Italic Best Practices

Markdown applications don't agree on how to handle underscores in the middle of a word. For compatibility, use asterisks to italicize the middle of a word for emphasis.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
A*cat*meow
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
A_cat_meow
```


## Bold and Italic

To emphasize text with bold and italics at the same time, add three asterisks or underscores before and after a word or phrase. To bold and italicize the middle of a word for emphasis, add three asterisks without spaces around the letters.


```markdown
This text is ***really important***.

This text is ___really important___.

This text is __*really important*__.

This text is **_really important_**.

This is really***very***important text.
```

**Rendered output:**

This text is <em><strong>really important</strong></em>.

This text is <em><strong>really important</strong></em>.

This text is <em><strong>really important</strong></em>.

This text is <em><strong>really important</strong></em>.

This is really<em><strong>very</strong></em>important text.



{{< info title="Note" >}}
The order of the <code>em</code> and <code>strong</code> tags might be reversed depending on the Markdown processor you're using.
{{< /info >}}


### Bold and Italic Best Practices

Markdown applications don't agree on how to handle underscores in the middle of a word. For compatibility, use asterisks to bold and italicize the middle of a word for emphasis.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
This is really***very***important text.
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
This is really___very___important text.
```

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
