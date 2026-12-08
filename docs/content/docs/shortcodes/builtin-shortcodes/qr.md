---
title: "QR"
description: "Encode text as a QR code image. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 60
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`qr`](https://gohugo.io/shortcodes/qr/) shortcode encodes text into a QR code and renders it as an image. It calls [`images.QR`](https://gohugo.io/functions/images/qr/). Alice does not replace this template.

Pass the text with `text` on a self-closing tag. The trailing slash is required; without it Hugo looks for a closing tag.

```
{{</* qr text="https://gohugo.io/shortcodes/qr/" scale=2 /*/>}}
```

{{< qr text="https://gohugo.io/shortcodes/qr/" scale=2 alt="QR code for the Hugo qr shortcode documentation" />}}

The same text can sit between the tags:

```
{{</* qr scale=2 alt="QR code for the Hugo documentation" */>}}
https://gohugo.io
{{</* /qr */>}}
```

{{< qr scale=2 alt="QR code for the Hugo documentation" >}}
https://gohugo.io
{{< /qr >}}

## Arguments

| Name | Default | Description |
| --- | --- | --- |
| `text` | inner content | Text to encode. With `text`, close the tag with `/>`. |
| `level` | `medium` | Error correction: `low`, `medium`, `quartile`, or `high`. |
| `scale` | `4` | Image pixels per module. An integer greater than or equal to 2. |
| `alt` | | `alt` of the `<img>`. |
| `title` | | `title` of the `<img>`. |
| `class` | | `class` of the `<img>`. |
| `id` | | `id` of the `<img>`. |
| `loading` | | `eager` or `lazy`. |
| `targetDir` | | Subdirectory of `public/` for the generated image. |
| `fgColor` | `#000000` | Foreground color, RGB or RGBA hex, with or without `#`. Added in Hugo 0.170.1. |
| `bgColor` | `#ffffff` | Background color, same form. `#ffffff00` is transparent. Added in Hugo 0.170.1. |

`fgColor` and `bgColor` need Hugo 0.170.1 or newer. This theme's CI builds with 0.170.0, so those two arguments are documented here and left out of the examples above.
