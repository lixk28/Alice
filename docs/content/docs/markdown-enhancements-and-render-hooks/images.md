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
    enable: true
    vendor: viewerjs
---

`layouts/_markup/render-image.html` renders standalone images as a `<figure>` and keeps inline images as a plain `<img>`. See [the section overview](../) for the `markup.goldmark.parser` settings this needs; Hugo does not merge `[markup]` from a theme.

- The hook adds a link to a block image only when the page has a lightbox, or when the image has a `link` attribute (and `nolink` is not set). Otherwise it leaves the image unlinked. It also reads intrinsic dimensions from page resources, assets, or static files, emits `width`/`height` plus `decoding="async"`, and marks the first block image as eager/high priority.
- `title` becomes a `<figcaption>` (and the `title` attribute on inline images).
- `alt` comes from the image's plain text; `alt="..."` overrides it.
- `width`, `height`, `class`, `id`, `loading`, `alt`, `srcset`, `sizes`, and `fetchpriority` come from the attributes on the following line.

## Attributes

Put image attributes on the line after the image:

| Name | Default | Required | Description |
| --- | --- | --- | --- |
| `gallery` | none | No | Gallery name for the lightbox. Images with the same name form one group; images without one each open in their own single-image lightbox. |
| `width` | `100%` (block) | No | Image width. A bare number such as `{width="320"}` is treated as `320px`. |
| `height` | `auto` | No | Image height. When only `height` is set, `width` becomes `auto` so the image keeps its ratio. |
| `class` | `center` (block) | No | Classes on the `<figure>`. The usual `{.right}` / `{#id}` shorthand is accepted. |
| `id` | none | No | An id on the `<figure>` (or on the `<img>` for an inline image). |
| `loading` | first block: `eager`; others: `lazy` | No | Native loading hint. |
| `alt` | image plain text | No | Overrides the image's plain-text alt. |
| `srcset` | none | No | Responsive image candidate list, passed through unchanged. |
| `sizes` | none | No | `sizes` list for the `srcset` candidates, passed through unchanged. |
| `fetchpriority` | none; first block: `high` when `loading` is omitted | No | Native fetch priority hint. |
| `link` | none | No | A URL, or `true` to link to the image file. A link wins over the page lightbox. |
| `target` | none | No | Native link target; `_blank` opens the image in a new tab. |
| `rel` | none; `noopener noreferrer` for `target="_blank"` | No | Native link rel. |
| `nolink` | `false` | No | `true` suppresses the automatic image link (lightbox included). |
| `title` | none | No | Caption text, rendered as Markdown. |

Use `class`; the attribute line also accepts the usual `{#id .class key="value"}` syntax.

Common classes:

- `center` — centered figure (default).
- `left` / `right` — align the figure and its caption to that side.
- `float` — float left, using the width and height on the figure.
- `float left` / `float right` — float to a specific side.

When `class` contains `float`, the hook puts `width` and `height` on the figure and lets the image fill it. Without `float`, the size is applied to the `<img>`.


## Using images

`image-url.html` resolves the destination in this order:

1. A page resource (page bundle).
2. A file under `static/` (site or theme).
3. A file under `assets/` via the resource pipeline.
4. The path as written, passed through `relURL`.

Absolute URLs are returned unchanged. This is why `img/DSC_1662.webp` works from any page depth without copying the image into the page bundle.

## Setting image title

The caption is optional, you can leave the title empty.

````markdown
![Jiuzhaigou](img/IMG_8140.webp)
{width="60%"}
````

![Jiuzhaigou](img/IMG_8140.webp)
{width="60%"}

The caption supports markdown syntax, for example, emphasis and links also work here.

````markdown
![Kyoto Tower](img/IMG_0183.webp "[**Kyoto Tower**](https://www.kyoto-tower.jp/en/) and [**Kyoto Station**](https://www.kyotostation.com/)")
{width="60%"}
````

![Kyoto Tower](img/IMG_0183.webp "[**Kyoto Tower**](https://www.kyoto-tower.jp/en/) and [**Kyoto Station**](https://www.kyotostation.com/)")
{width="60%"}


## Adjusting image size

### Percentage width

Setting the width to a percentage, the height is up/down scaled to keep the aspect ratio.

Typically, setting a landscape image to 60% ~ 80%, and a portrait image to 50% ~ 70%, will make it visually pleasing.

````markdown
![wakayama-kada](img/DSC_1662.webp "Kada, Wakayama")
{width="60%"}
````

which is rendered as:

![wakayama-kada](img/DSC_1662.webp "Kada, Wakayama")
{width="60%"}

### Pixel width and height

`width` and `height` accept any CSS length (e.g. `px`, `em`, `rem`, `%`, `vh`, `vw`, etc.). A bare number is considered as pixels by default, so `{width="320"}` and `{width="320px"}` are the same.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="320"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="320"}

Set both when you need a fixed box. The image will be resized to the specified width and height, but be careful with the aspect ratio.

````markdown
![Alice logo](img/HugoAliceLogo.webp "Alice Logo")
{width="320px" height="143px"}
````

![Alice logo](img/HugoAliceLogo.webp "Alice Logo")
{width="320px" height="143px"}

## Alignment and floating

You may use the following classes to align the figure and its caption:
- `center`: centers the figure and caption.
- `left`: pins the figure and caption to the left.
- `right`: pins the figure and caption to the right.
- `float`: floats the figure and lets the following text wrap around it. Use a narrow width so the text column beside it stays readable.

Centered (default):

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%"}

Left aligned:

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%" class="left"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%" class="left"}

Right aligned:

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%" class="right"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%" class="right"}

Floating right:

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%" class="float right"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="40%" class="float right"}

{{< loremipsum paragraphs=3 >}}

## Lightbox

Two switches control the lightbox:

1. **Site** — `params.lightbox.enable` (default `true`). Set `false` to disable it site-wide, even if a page opts in.
2. **Page** — front matter `lightbox.enable`. Pages without it stay off.

Site defaults:

```toml
[params.lightbox]
    enable = true
    vendor = 'viewerjs'    # viewerjs | photoswipe | glightbox
```

This page opts in with a `lightbox` map:

```yaml
lightbox:
    enable: true
    vendor: viewerjs
```

| Front matter | Effect |
| --- | --- |
| `lightbox: {enable: true, vendor: viewerjs}` | On with that vendor (`photoswipe` / `glightbox` also work) |
| `lightbox: {enable: true}` | On, use `params.lightbox.vendor` |
| `lightbox: {enable: false}` | Off for this page |

`lightbox` must be a map with `enable`; scalar forms such as `lightbox: true`, `lightbox: false`, and `lightbox: viewerjs` are not supported. An unknown vendor fails the build. Assets load only when a page enables a vendor: PhotoSwipe and Viewer.js from npm, GLightbox from its CDN.

### Gallery

Every block image joins the lightbox (inline images do not). The same `gallery` name makes one navigable group; no name opens alone.

````markdown
![Kyoto Station](img/IMG_0183.webp "Kyoto Station")
{gallery="live-demo" width="38%" class="float left"}

![Tee Mall](img/IMG_0466.webp "Tee Mall")
{gallery="live-demo" width="38%" class="float right"}
````

![Kyoto Station](img/IMG_0183.webp "Kyoto Station")
{gallery="live-demo" width="38%" class="float left"}

![Tee Mall](img/IMG_0466.webp "Tee Mall")
{gallery="live-demo" width="38%" class="float right"}

<div style="clear: both;"></div>

### Opting out and custom links

Per image, `nolink=true` skips the lightbox:

````markdown
![No lightbox](img/IMG_0669.webp)
{width="42%" nolink=true}
````

![No lightbox](img/IMG_0669.webp "No lightbox")
{width="42%" nolink=true}

`link` or a Markdown link around the image wins over the lightbox. `{link=true}` links to the image file:

````markdown
![Open the example](img/DSC_1662.webp)
{link="https://example.com"}

[![Open the example](img/DSC_1662.webp)](https://example.com)
````

PhotoSwipe reads large-image dimensions from the thumbnail (or the resource at build time) and forwards `srcset` as `data-pswp-srcset`; no extra attributes are normally needed.
