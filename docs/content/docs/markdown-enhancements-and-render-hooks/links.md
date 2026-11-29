---
title: "Links"
description: "External-link decoration, new-tab behavior, and normal internal links."
type: docs
weight: 4
categories: ["Documentation"]
tags: ["Alice", "Markdown"]
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`layouts/_markup/render-link.html` leaves internal links alone and decorates absolute URLs. It does not change the link destination.

## Parameters

Links use normal Markdown syntax; the hook reads only what Markdown gives it:

- `[text](destination)` — the link.
- `"title"` — passed through as the native `title` attribute.
- The site's `params.link.icons.external` — path to the icon shown after an external link.

There is no page-level switch for this hook.

## Internal links

A relative destination keeps the normal markup and stays in the same tab. For example, [the parent section](../) has no external icon.

````markdown
[the parent section](../)
````

## External links

An absolute destination gets `target="_blank"` and an external-link icon. For example, [Hugo documentation](https://gohugo.io/) opens in a new tab and shows the icon.

````markdown
[Hugo documentation](https://gohugo.io/)
````

A `title` on the link is passed through as the native tooltip. The hook decides external by parsing the destination and checking whether it is absolute, so `https://`, `http://`, and other absolute schemes are treated the same way.

## Icon

```toml
[params.link.icons]
    external = "svg/lucide/external-link.svg"
```

Change the path to use another icon. The icon is inserted inside a `span.icon-wrap.external-anchor-icon` and is hidden from assistive technology; the link text remains the accessible name.
