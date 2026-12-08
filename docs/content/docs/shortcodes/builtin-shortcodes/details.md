---
title: "Details"
description: "Alice replaces Hugo's embedded details shortcode."
date: 2026-12-08T19:58:11+09:00
lastmod: 2026-12-08T19:58:11+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 10
toc:
    show: false
codeblock:
    highlight: true
    cursed: true
---

`layouts/_shortcodes/details.html` replaces Hugo's embedded [`details`](https://gohugo.io/shortcodes/details/) shortcode. In this theme the summary text is the `title` argument, and `open`, `collapsible`, `icon`, and `marker` control the panel.

{{< details title="Alice details" open="yes" >}}
This panel is Alice's `details` shortcode. The summary is `title`.
{{< /details >}}

Arguments, markers, and icons are documented on the [Details]({{< relref "docs/shortcodes/widgets-and-components/details" >}}) page.

Hugo's embedded template reads `summary` as the summary text and `title` as the HTML `title` attribute, along with `class`, `name`, and `open`. Alice's template is the one a `details` call runs.
