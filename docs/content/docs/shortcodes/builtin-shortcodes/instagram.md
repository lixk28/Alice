---
title: "Instagram"
description: "Embed an Instagram post by its ID. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 40
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`instagram`](https://gohugo.io/shortcodes/instagram/) shortcode embeds the post with the given ID. The ID is the last segment of the post URL: `https://www.instagram.com/p/CxOWiQNP2MO/` → `CxOWiQNP2MO`. Alice does not replace this template.

The shortcode takes one positional argument, the post ID.

```
{{</* instagram CxOWiQNP2MO */>}}
```

## Privacy

`[privacy.instagram]` in the site config:

```toml {title="config.toml"}
[privacy]
    [privacy.instagram]
        disable = false
        simple = false
```

| Key | Default | Description |
| --- | --- | --- |
| `disable` | `false` | Turn the shortcode off. |
| `simple` | `false` | Render a static image card and skip Instagram's script. This mode only supports image posts. The browser loads the image from Instagram. |
