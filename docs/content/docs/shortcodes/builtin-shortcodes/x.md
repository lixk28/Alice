---
title: "X"
description: "Embed an X post by user and status ID. Hugo's embedded shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 100
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

Hugo's embedded [`x`](https://gohugo.io/shortcodes/x/) shortcode embeds one X post. The user name and the status ID both come from the post URL. For `https://x.com/SanDiegoZoo/status/1453110110599868418`, the user is `SanDiegoZoo` and the ID is `1453110110599868418`. Alice does not replace this template.

Both arguments are named, and both are required.

```
{{</* x user="SanDiegoZoo" id="1453110110599868418" */>}}
```

## Privacy

```toml {title="config.toml"}
[privacy]
    [privacy.x]
        disable = false
        enableDNT = false
        simple = false
```

| Key | Default | Description |
| --- | --- | --- |
| `disable` | `false` | Turn the shortcode off. |
| `enableDNT` | `false` | Ask X not to use the post and the page for suggestions and ads. |
| `simple` | `false` | Render a static post and skip X's script. |

Simple mode adds inline CSS. `[services.x] disableInlineCSS = true` removes it.

## Arguments

| Name | Description |
| --- | --- |
| `user` | Account that published the post. Required. |
| `id` | Status ID. Required. |
