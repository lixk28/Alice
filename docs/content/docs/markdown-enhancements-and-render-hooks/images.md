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
lightbox: true
---

`layouts/_markup/render-image.html` renders standalone images as a `<figure>` and keeps inline images as a plain `<img>`. See [the section overview](../) for the `markup.goldmark.parser` settings this needs; Hugo does not merge `[markup]` from a theme.

- The hook adds a link to a block image only when the page has a lightbox, or when the image has a `link` attribute (and `nolink` is not set). Otherwise it leaves the image unlinked. It also reads intrinsic dimensions from page resources, assets, or static files, emits `width`/`height` plus `decoding="async"`, and marks the first block image as eager/high priority.
- `title` becomes a `<figcaption>` (and the `title` attribute on inline images).
- `alt` comes from the image's plain text; `alt="..."` overrides it.
- `width`, `height`, `class`, `id`, `loading`, `alt`, `srcset`, `sizes`, and `fetchpriority` come from the attributes on the following line.

## Parameters

Put image attributes on the line after the image:

- `width` — image width. Default `100%` for a block image. A bare number such as `{width="320"}` is treated as `320px`.
- `height` — image height. Default `auto`. When only `height` is set, `width` becomes `auto` so the image keeps its ratio.
- `class` — classes on the `<figure>`. Default `center`. The usual `{.right}` / `{#id}` shorthand is accepted.
- `gallery` — group name for the page lightbox. Images with the same name form one group; images without one each open in their own single-image lightbox. GLightbox and Viewer.js use the same grouping.
- `id` — an id on the `<figure>` (or on the `<img>` for an inline image).
- `loading` — `lazy` or `eager`. The first block image defaults to `eager` with `fetchpriority="high"`; later images default to `lazy`.
- `alt` — overrides the image's plain-text alt.
- `srcset` / `sizes` / `fetchpriority` — passed through unchanged. The first block image gets `fetchpriority="high"` unless overridden.
- `link` — a URL, or `true` to link to the image file. A link wins over the page lightbox.
- `target` / `rel` — the link target and rel; `target="_blank"` gets `rel="noopener noreferrer"` by default.
- `nolink` — `true` suppresses the automatic image link (lightbox included).
- The image `title` — caption text, rendered as Markdown.

Use `class`; the attribute line also accepts the usual `{#id .class key="value"}` syntax.

Common classes:

- `center` — centered figure (default).
- `left` / `right` — align the figure and its caption to that side.
- `float` — float left, using the width and height on the figure.
- `float left` / `float right` — float to a specific side.

When `class` contains `float`, the hook puts `width` and `height` on the figure and lets the image fill it. Without `float`, the size is applied to the `<img>`.

## Percentage width and caption

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="60%"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="60%"}

## Pixel width

`width` and `height` accept any CSS length, including pixels. A bare number is converted to pixels, so `{width="320"}` and `{width="320px"}` are the same.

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

`class="left"` pins the figure and caption to the left.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" class="left"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" class="left"}

`class="right"` pins it to the right.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" class="right"}
````

![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="35%" class="right"}

## Floating

`class="float right"` floats the figure and lets the following text wrap around it. Use a narrow width so the text column beside it stays readable.

````markdown
![Kada, Wakayama](img/DSC_1662.webp "A floated image")
{width="30%" class="float right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
````

![Kada, Wakayama](img/DSC_1662.webp "A floated image")
{width="30%" class="float right"}

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.

<div style="clear: both;"></div>

## Lightbox

The lightbox is opt-in per page. This page uses the default vendor, Viewer.js:

```yaml
lightbox: true   # default vendor; or set vendor: photoswipe / glightbox
```

### Enabling

- `lightbox: true` — use the site default vendor.
- `lightbox: viewerjs` — pick a vendor as a string (`photoswipe` and `glightbox` also work).
- `lightbox: {vendor: photoswipe}` — the same choice as a map.
- `lightbox: false` or `lightbox: {vendor: none}` — off.

A page without `lightbox` front matter stays off. `true` and a map without `vendor` use `params.lightbox.vendor` from the site config, which defaults to `viewerjs`:

```toml
[params.lightbox]
vendor = 'viewerjs'
```

Setting the site default does not turn the lightbox on globally; a page still needs `lightbox` in its front matter. `fancybox` is no longer supported, and an unknown vendor fails the build.

### Gallery behavior

When a vendor is active, every block image without `nolink` (or an explicit `link`) becomes a gallery item automatically. Images with the same `gallery` name form a group and navigate together; an image without a name opens by itself. Inline images are not included.

The hook emits `class="viewerjs-item"` for Viewer.js, `class="pswp-item"` for PhotoSwipe, and `class="glightbox" data-gallery="..."` for GLightbox. No wrapper or extra Markdown is needed.

Give images the same `gallery` name to make a separate album:

```markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{gallery="trip-a" width="38%" class="float left"}

![Jiuzhaigou](img/IMG_8140.webp "Jiuzhaigou")
{gallery="trip-a" width="38%" class="float right"}

<div style="clear: both;"></div>
```

PhotoSwipe shows a thumbnail strip at the bottom for the active group; each thumbnail comes from its image's `data-pswp-thumb` (the theme uses the displayed image URL). Viewer.js uses its own navbar for the same purpose. GLightbox does not use a strip.

### Examples

Two images with captions. Without a shared `gallery` name, each opens in its own lightbox:

```markdown
![Kada, Wakayama](img/DSC_1662.webp "Kada, Wakayama")
{width="60%"}

![Jiuzhaigou](img/IMG_8140.webp "Jiuzhaigou")
{width="60%"}
```

The two images below use `gallery="live-demo"`, so they form their own group; click either one:

![Kyoto Station](img/IMG_0183.webp "Kyoto Station")
{gallery="live-demo" width="38%" class="float left"}

![Tee Mall](img/IMG_0466.webp "Tee Mall")
{gallery="live-demo" width="38%" class="float right"}

<div style="clear: both;"></div>

A single image can be kept out of the automatic lightbox link:

```markdown
![No lightbox](img/IMG_8140.webp)
{nolink=true}
```

The image below uses `nolink=true`, so it stays out of the gallery:

![No lightbox](img/IMG_0669.webp "No lightbox")
{width="42%" nolink=true}

A page-level lightbox is only for viewing images. To link an image somewhere else, use `link` or a normal Markdown link:

```markdown
![Open the example](img/DSC_1662.webp)
{link="https://example.com"}

[![Open the example](img/DSC_1662.webp)](https://example.com)
```

`{link=true}` links to the image file itself without opening the lightbox. A Markdown link around an image wins over the lightbox: the hook removes its inner lightbox link, leaving the outer link. Use `{nolink=true}` on a standalone image when it should not participate in the lightbox.

### Dimensions and assets

PhotoSwipe needs the large image's width and height. The theme reads them from the thumbnail once it loads; featured images whose resource exposes dimensions get `data-pswp-width` and `data-pswp-height` at build time. An image's `srcset` is forwarded to PhotoSwipe as `data-pswp-srcset`, so no extra attributes are normally needed.

Vendor CSS and JS load only on pages that enable that vendor. PhotoSwipe and Viewer.js are bundled from their npm packages; GLightbox comes from its CDN.

## Resolution

`image-url.html` resolves the destination in this order:

1. A page resource (page bundle).
2. A file under `static/` (site or theme).
3. A file under `assets/` via the resource pipeline.
4. The path as written, passed through `relURL`.

Absolute URLs are returned unchanged. This is why `img/DSC_1662.webp` works from any page depth without copying the image into the page bundle.
