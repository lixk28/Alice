---
title: "Images"
description: "Figure markup, captions, width and float classes, image resolution, and lightbox links."
type: docs
weight: 1
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
lightbox:
    vendor: fancybox
---

`layouts/_markup/render-image.html` replaces the plain `<img>` with a `<figure>`:

- The image is wrapped in a link to the full file.
- `title` becomes a `<figcaption>`.
- `alt` comes from the image's plain text.
- `width`, `height`, and `classes` come from the attributes on the following line.

## Parameters

Put image attributes on the line after the image:

- `{width="..."}` — image width. Default `100%`.
- `{height="..."}` — image height. Default `auto`. Set `width` as well to keep the aspect ratio.
- `{classes="..."}` — classes on the `<figure>`. Default `center`.
- The image `title` — caption text, rendered as Markdown.

Use bare keys — `width`, `height`, `classes` — not `.width` or `.class`. Use `classes`, not `class`; the value is copied to the figure as-is.

Common classes:

- `center` — centered figure (default).
- `left` / `right` — align the figure and its caption to that side.
- `float` — float left, using the width and height on the figure.
- `float left` / `float right` — float to a specific side.

When `classes` contains `float`, the hook puts `width` and `height` on the figure and lets the image fill it. Without `float`, the size is applied to the `<img>`.

## Percentage width and caption

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="60%"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="60%"}

## Pixel width

`width` and `height` accept any CSS length, including pixels.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="320px"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="320px"}

## Width and height

Set both when you need a fixed box. Keep the ratio close to the source image to avoid stretching.

````markdown
![Alice logo](img/HugoAliceLogo.webp "Alice")
{width="320px" height="143px"}
````

![Alice logo](img/HugoAliceLogo.webp "Alice")
{width="320px" height="143px"}

## Without a caption

Omit the title to render the figure without a `<figcaption>`.

````markdown
![Jiuzhaigou](img/IMG_8140.webp)
{width="40%"}
````

![Jiuzhaigou](img/IMG_8140.webp)
{width="40%"}

## Markdown in the caption

The title is rendered as Markdown, so emphasis and links work there.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "A **caption** with [a link](https://example.com)")
{width="40%"}
````

![Kada, Wakayama](img/DSC_1662.webp "A **caption** with [a link](https://example.com)")
{width="40%"}

## Alignment

`classes="left"` pins the figure and caption to the left.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" classes="left"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" classes="left"}

`classes="right"` pins it to the right.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" classes="right"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" classes="right"}

## Floating

`classes="float right"` floats the figure and lets the following text wrap around it. Use a narrow width so the text column beside it stays readable.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "A floated image")
{width="30%" classes="float right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
````

![Kada, Wakayama](img/DSC_1662.webp "A floated image")
{width="30%" classes="float right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.

<div style="clear: both;"></div>

## Lightbox

This page sets `lightbox.vendor: fancybox`, so the image links open a lightbox. Click any image above to try it. The same section works with `glightbox`.

```yaml
lightbox:
  vendor: fancybox   # or glightbox
```

The hook adds the vendor's gallery attributes to the image link only when the page has a `lightbox` map. The vendor assets themselves are loaded by `layouts/_partials/lightbox.html`. The default is no lightbox (`none`); without a map, the link opens the image directly.

## Resolution

`image-url.html` resolves the destination in this order:

1. A page resource (page bundle).
2. A file under `static/` (site or theme).
3. A file under `assets/` via the resource pipeline.
4. The path as written, passed through `relURL`.

Absolute URLs are returned unchanged. This is why `img/DSC_1662.webp` works from any page depth without copying the image into the page bundle.
