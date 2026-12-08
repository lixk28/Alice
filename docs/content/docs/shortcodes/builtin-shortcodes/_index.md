---
title: "Builtin Shortcodes"
description: "Hugo's embedded shortcodes, and the three Alice replaces."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
weight: 30
toc:
    show: false
---

Hugo ships a set of [embedded shortcodes](https://gohugo.io/content-management/shortcodes/). They are available without a template in the site. A file of the same name in `layouts/_shortcodes/` replaces the embedded template. Alice does that for `details`, `figure`, and `highlight`. The other eight render through Hugo's own templates.

`param`, `ref`, and `relref` insert text into the page. Call those three with Markdown notation (`{{%/* param */%}}`) so the value is inserted before Markdown runs. The other shortcodes emit HTML and use standard notation (`{{</* figure */>}}`).

| Shortcode | Renders | Template |
| --- | --- | --- |
| [Details]({{< relref "docs/shortcodes/builtin-shortcodes/details" >}}) | A disclosure panel | Alice |
| [Figure]({{< relref "docs/shortcodes/builtin-shortcodes/figure" >}}) | A figure with an image | Alice |
| [Highlight]({{< relref "docs/shortcodes/builtin-shortcodes/highlight" >}}) | Highlighted code | Alice |
| [Instagram]({{< relref "docs/shortcodes/builtin-shortcodes/instagram" >}}) | An Instagram post | Hugo |
| [Param]({{< relref "docs/shortcodes/builtin-shortcodes/param" >}}) | A front matter or site parameter | Hugo |
| [QR]({{< relref "docs/shortcodes/builtin-shortcodes/qr" >}}) | A QR code image | Hugo |
| [Ref]({{< relref "docs/shortcodes/builtin-shortcodes/ref" >}}) | The absolute URL of a page | Hugo |
| [Relref]({{< relref "docs/shortcodes/builtin-shortcodes/relref" >}}) | The relative URL of a page | Hugo |
| [Vimeo]({{< relref "docs/shortcodes/builtin-shortcodes/vimeo" >}}) | A Vimeo video | Hugo |
| [X]({{< relref "docs/shortcodes/builtin-shortcodes/x" >}}) | An X post | Hugo |
| [YouTube]({{< relref "docs/shortcodes/builtin-shortcodes/youtube" >}}) | A YouTube video | Hugo |
