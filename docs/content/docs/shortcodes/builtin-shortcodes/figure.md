---
title: "Figure"
description: "A figure with an image, caption, and attribution. Alice replaces Hugo's embedded figure shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 20
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`layouts/_shortcodes/figure.html` replaces Hugo's embedded [`figure`](https://gohugo.io/shortcodes/figure/) shortcode. It renders a `<figure>` with an image, an optional link around the image, and a `<figcaption>` when `title`, `caption`, or `attr` is set. The named arguments are the same ones Hugo's template accepts.

`src` is resolved by `layouts/_partials/image-url.html`:

1. A page resource in the current page bundle.
2. A file under `static/`.
3. A file under `assets/`.
4. Anything else, as a URL from the site root.

An absolute URL (`https:`, `data:`, or `//host`) is left unchanged. `img/a.webp` and `/img/a.webp` look up the same file. Markdown images go through the [image render hook]({{< relref "docs/markdown-enhancements-and-render-hooks/images" >}}) instead of this shortcode.

## Arguments

| Name | Description |
| --- | --- |
| `src` | Image path or URL. Sets the `src` of the `<img>`. |
| `alt` | `alt` text. When omitted, the plain text of `caption` is used. |
| `width` | `width` attribute of the `<img>`. |
| `height` | `height` attribute of the `<img>`. |
| `loading` | `loading` attribute of the `<img>`. |
| `link` | `href` of the anchor that wraps the image. |
| `target` | `target` of that anchor. |
| `rel` | `rel` of that anchor. |
| `class` | `class` of the `<figure>`. |
| `title` | Title, rendered as an `<h4>` at the top of the `<figcaption>`. |
| `caption` | Caption, rendered from Markdown under the title. |
| `attr` | Attribution, rendered from Markdown after the caption. |
| `attrlink` | `href` of the anchor that wraps the attribution. |

## Examples

```
{{</* figure
  src="img/HugoAliceLogo.webp"
  alt="Alice logo"
  caption="The theme logo."
  width="240"
*/>}}
```

{{< figure
  src="img/HugoAliceLogo.webp"
  alt="Alice logo"
  caption="The theme logo."
  width="240"
>}}

A title and an attribution:

```
{{</* figure
  src="img/HugoAliceLogo.webp"
  alt="Alice logo"
  title="Alice"
  caption="Theme logo from `static/img/`."
  attr="Alice"
  attrlink="https://github.com/lixk28/Alice"
  link="https://github.com/lixk28/Alice"
  width="240"
*/>}}
```

{{< figure
  src="img/HugoAliceLogo.webp"
  alt="Alice logo"
  title="Alice"
  caption="Theme logo from `static/img/`."
  attr="Alice"
  attrlink="https://github.com/lixk28/Alice"
  link="https://github.com/lixk28/Alice"
  width="240"
>}}
