---
title: "Vimeo"
description: "Embed a Vimeo video by its ID. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 90
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`vimeo`](https://gohugo.io/shortcodes/vimeo/) shortcode embeds the video with the given ID. The ID is the last segment of the video URL: `https://vimeo.com/19899678` → `19899678`. Alice does not replace this template.

A call takes either the ID as one positional argument, or named arguments. One call uses one form.

```
{{</* vimeo 19899678 */>}}

{{</* vimeo id=19899678 loading=lazy title="A Vimeo video" */>}}
```

## Privacy

```toml {title="config.toml"}
[privacy]
    [privacy.vimeo]
        disable = false
        enableDNT = false
        simple = false
```

| Key | Default | Description |
| --- | --- | --- |
| `disable` | `false` | Turn the shortcode off. |
| `enableDNT` | `false` | Ask the player not to track the session. |
| `simple` | `false` | Show Vimeo's thumbnail with a play button. The click opens the video on Vimeo in a new tab. |

## Arguments

| Name | Default | Description |
| --- | --- | --- |
| `id` | | Video ID. Required with named arguments. The positional form passes the ID alone. |
| `allowFullScreen` | `true` | Let the iframe enter full screen. Added in Hugo 0.146.0. |
| `class` | | `class` on the wrapping `<div>`. When set, Hugo drops the inline `style` on the iframe and the wrapper. |
| `loading` | | `eager` or `lazy` on the iframe. Added in Hugo 0.146.0. |
| `title` | | `title` of the iframe. |
