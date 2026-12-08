---
title: "Images"
description: "Embed images with alt text and titles, and wrap images in links."
date: 2026-11-30T03:06:29+09:00
lastmod: 2026-11-30T03:06:29+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
weight: 30
codeblock:
    highlight: true
    cursed: true
toc:
    show: true
    snake: true
---

To add an image, add an exclamation mark (`!`), followed by alt text in brackets, and the path or URL to the image asset in parentheses. You can optionally add a title in quotation marks after the path or URL.

```markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
```

The rendered output looks like this:

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")


{{< info title="Note" >}}
To resize an image, see the section on <a href="https://www.markdownguide.org/hacks/#image-size">image size</a>. To add a caption, see the section on <a href="https://www.markdownguide.org/hacks/#image-captions">image captions</a>.
{{< /info >}}


## Linking Images

To add a link to an image, enclose the Markdown for the image in brackets, and then add the link in parentheses.

```markdown
[![Jiuzhaigou nature](img/IMG_8140.webp "Jiuzhaigou nature")](../../../../img/IMG_8140.webp)
```

The rendered output looks like this:

<div>
  <a href="../../../../img/IMG_8140.webp" class="no-underline">
  <img src="../../../../img/IMG_8140.webp" alt="Jiuzhaigou nature" title="Jiuzhaigou nature" loading="lazy">
  </a>
</div>

---

*Adapted from [The Markdown Guide](https://www.markdownguide.org/basic-syntax/) by Matt Cone and contributors, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: converted from Jekyll to Hugo and the Alice theme, with local links and images.*
