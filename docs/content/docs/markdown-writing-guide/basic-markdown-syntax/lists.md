---
title: "Lists"
description: "Build ordered and unordered lists, nest items, and mix in paragraphs, quotes, code, and images."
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

You can organize items into ordered and unordered lists.

## Ordered Lists

To create an ordered list, add line items with numbers followed by periods. The numbers don't have to be in numerical order, but the list should start with the number one.


```markdown
1. First item
2. Second item
3. Third item
4. Fourth item

1. First item
1. Second item
1. Third item
1. Fourth item

1. First item
8. Second item
3. Third item
5. Fourth item

1. First item
2. Second item
3. Third item
    1. Indented item
    2. Indented item
4. Fourth item
```

**Rendered output:**

<ol>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
  <li>Fourth item</li>
</ol>

<ol>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
  <li>Fourth item</li>
</ol>

<ol>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
  <li>Fourth item</li>
</ol>

<ol>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item
    <ol>
      <li>Indented item</li>
      <li>Indented item</li>
    </ol>
  </li>
  <li>Fourth item</li>
</ol>


### Ordered List Best Practices

CommonMark and a few other lightweight markup languages let you use a parenthesis (`)`) as a delimiter (e.g., `1) First item`), but not all Markdown applications support this, so it isn’t a great option from a compatibility perspective. For compatibility, use periods only.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
1. First item
2. Second item
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
1) First item
2) Second item
```


## Unordered Lists

To create an unordered list, add dashes (`-`), asterisks (`*`), or plus signs (`+`) in front of line items. Indent one or more items to create a nested list.


```markdown
- First item
- Second item
- Third item
- Fourth item

* First item
* Second item
* Third item
* Fourth item

+ First item
+ Second item
+ Third item
+ Fourth item

- First item
- Second item
- Third item
    - Indented item
    - Indented item
- Fourth item
```

**Rendered output:**

<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
  <li>Fourth item</li>
</ul>

<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
  <li>Fourth item</li>
</ul>

<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
  <li>Fourth item</li>
</ul>

<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item
    <ul>
      <li>Indented item</li>
      <li>Indented item</li>
    </ul>
  </li>
  <li>Fourth item</li>
</ul>


### Starting Unordered List Items With Numbers

If you need to start an unordered list item with a number followed by a period, you can use a backslash (`\`) to [escape](../escaping-characters/) the period.


```markdown
- 1968\. A great year!
- I think 1969 was second best.
```

**Rendered output:**

<ul>
  <li>1968. A great year!</li>
  <li>I think 1969 was second best.</li>
</ul>


### Unordered List Best Practices

Markdown applications don’t agree on how to handle different delimiters in the same list. For compatibility, don't mix and match delimiters in the same list — pick one and stick with it.


{{< label icon="check" color="DarkGreen" backgroundColor="Honeydew" borderColor="MediumSeaGreen" >}}Do this{{< /label >}}

```markdown
- First item
- Second item
- Third item
- Fourth item
```

{{< label icon="x" color="DarkRed" backgroundColor="MistyRose" borderColor="Crimson" >}}Don't do this{{< /label >}}

```markdown
+ First item
* Second item
- Third item
+ Fourth item
```


## Adding Elements in Lists

To add another element in a list while preserving the continuity of the list, indent the element four spaces or one tab, as shown in the following examples.


{{< tip title="Tip" >}}
If things don't appear the way you expect, double check that you've indented the elements in the list four spaces or one tab.
{{< /tip >}}


### Paragraphs

```markdown
* This is the first list item.
* Here's the second list item.

    I need to add another paragraph below the second list item.

* And here's the third list item.
```

The rendered output looks like this:

* This is the first list item.
* Here's the second list item.

    I need to add another paragraph below the second list item.

* And here's the third list item.

### Blockquotes

```markdown
* This is the first list item.
* Here's the second list item.

    > A blockquote would look great below the second list item.

* And here's the third list item.
```

The rendered output looks like this:

* This is the first list item.
* Here's the second list item.

    > A blockquote would look great below the second list item.

* And here's the third list item.

### Code Blocks {#code-blocks-1}

[Code blocks](../code/#code-blocks) are normally indented four spaces or one tab.  When they're in a list, indent them eight spaces or two tabs.

```text
1. Open the file.
2. Find the following code block on line 21:

        <html>
          <head>
            <title>Test</title>
          </head>

3. Update the title to match the name of your website.
```

The rendered output looks like this:

1. Open the file.
2. Find the following code block on line 21:

    ```text
    <html>
      <head>
        <title>Test</title>
      </head>
    ```

3. Update the title to match the name of your website.

### Images

```markdown
1. Open the file containing the photo.
2. Marvel at its beauty.

    ![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")

3. Close the file.
```

The rendered output looks like this:

1. Open the file containing the photo.
2. Marvel at its beauty.

    <img src="../../../../img/DSC_1662.webp" alt="Kada, Wakayama" title="Kada, Wakayama" width="20%" loading="lazy">

3. Close the file.

### Lists

You can nest an unordered list in an ordered list, or vice versa.

```markdown
1. First item
2. Second item
3. Third item
    - Indented item
    - Indented item
4. Fourth item
```

The rendered output looks like this:

1. First item
2. Second item
3. Third item
    - Indented item
    - Indented item
4. Fourth item

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
