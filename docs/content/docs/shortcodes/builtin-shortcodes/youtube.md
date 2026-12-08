---
title: "YouTube"
description: "Embed a YouTube video by its ID. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 110
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`youtube`](https://gohugo.io/shortcodes/youtube/) shortcode embeds the video with the given ID. The ID is the `v` parameter of the watch URL: `https://www.youtube.com/watch?v=0RKpf3rK57I` → `0RKpf3rK57I`. Alice does not replace this template.

A call takes either the ID as one positional argument, or named arguments. One call uses one form.

```
{{</* youtube 0RKpf3rK57I */>}}

{{</* youtube id=0RKpf3rK57I start=30 end=60 loading=lazy */>}}
```

## Privacy

The config key is `youTube`, with that capitalization.

```toml {title="config.toml"}
[privacy]
    [privacy.youTube]
        disable = false
        privacyEnhanced = false
```

| Key | Default | Description |
| --- | --- | --- |
| `disable` | `false` | Turn the shortcode off. |
| `privacyEnhanced` | `false` | Use the privacy-enhanced player, which defers cookies until the visitor plays the video. |

## Arguments

| Name | Default | Description |
| --- | --- | --- |
| `id` | | Video ID. Required with named arguments. The positional form passes the ID alone. |
| `title` | `YouTube video` | `title` of the iframe. |
| `loading` | `eager` | `eager` or `lazy` on the iframe. |
| `class` | | `class` on the wrapping `<div>`. When set, Hugo drops the inline `style` on the iframe and the wrapper. |
| `allowFullScreen` | `true` | Let the iframe enter full screen. |
| `autoplay` | `false` | Play when the player loads. Forces `mute` on. |
| `mute` | `false` | Start muted. Always on when `autoplay` is on. |
| `controls` | `true` | Show the player controls. |
| `loop` | `false` | Repeat the video. `start` and `end` apply to the first play. |
| `start` | | Seconds from the start of the video where playback begins. |
| `end` | | Seconds from the start of the video where playback stops. |
