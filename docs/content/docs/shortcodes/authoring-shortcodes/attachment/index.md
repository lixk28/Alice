---
title: "Attachment"
description: "Link page, global, or remote resources with an icon and size."
date: 2026-11-26T19:19:07+09:00
lastmod: 2026-11-30T17:10:44+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 41
toc:
    show: false
codeblock:
    highlight: true
    cursed: true
lightbox:
    enable: false
---

The `attachment` shortcode links to a page, global, or remote resource. The icon
follows the file extension by default, and page and global resources show their
file size (B, KB, MB, or GB) next to the name:

{{< attachment path="attachment-example.txt" >}}

Common extensions need no `type` argument:

- JSON: {{< attachment path="attachment-example.json" >}}
- Python: {{< attachment path="attachment-example.py" >}}
- Shell: {{< attachment path="attachment-example.sh" >}}
- CSV: {{< attachment path="attachment-example.csv" >}}
- C++: {{< attachment path="attachment-example.cpp" >}}
- Image: {{< attachment path="attachment-example.jpg" >}}
- Archive: {{< attachment path="attachment-example.tar.gz" >}}

Use `name` to change the link text, or `icon=false` to hide the icon:

{{< attachment path="attachment-example.txt" name="Attachment example" icon=false >}}

Use `size=false` to hide the size:

{{< attachment path="attachment-example.txt" size=false >}}

## Icon map

`params.attachment.iconmap` maps a lower-case extension or type name to an SVG
path. Keys are lower-case, so `.PDF` and `type="PDF"` both resolve to `pdf`.

Pass `type` to force a type regardless of the extension, for example when the
file name is wrong:

{{< attachment path="attachment-example.txt" type="archive" >}}

`default` covers an unknown extension, and `link` covers a remote URL with no
extension. The map that ships with the theme covers common types, including:

- documents: `txt`, `md`, `doc`, `docx`, `pdf`
- spreadsheets: `csv`, `xls`, `xlsx`
- presentations: `ppt`, `pptx`
- ebooks: `epub`
- archives: `zip`, `rar`, `7z`, `tar`, `gz`
- images: `jpg`, `jpeg`, `png`, `gif`, `webp`, `svg`
- audio and video: `mp3`, `wav`, `ogg`, `mp4`, `mov`, `mkv`
- code: `html`, `css`, `js`, `ts`, `json`, `yaml`, `py`, `cpp`, `sh`, `sql`
- fonts: `ttf`, `otf`

Readable keys such as `text`, `markdown`, `document`, `spreadsheet`,
`presentation`, `archive`, `image`, `audio`, `video`, `code`, `font`, `ebook`,
and `link` work with `type` as well.

Add a key to support another type, or point an existing key at a different icon:

```toml
[params.attachment.iconmap]
    # Add a type.
    epub = "svg/lucide/book.svg"
    # Or override an existing key.
    zip = "svg/lucide/archive.svg"
```

Values are icon paths resolved like every other icon in the theme, so a mounted
Tabler or Material set works as well as Lucide.

## Location

Page resources use `location="page"` (default), files under `assets/` use
`location="global"`, and URLs use `location="remote"`. Remote files are linked
directly instead of being fetched during the build, so they show no size. Their
icon still comes from the URL's extension. Hugo does not publish a Markdown file
from a leaf bundle, so link a `.md` file from `assets/` or a URL:

{{< attachment path="https://raw.githubusercontent.com/lixk28/Alice/main/README.md" location="remote" >}}

Set `params.attachment.showIcon = false` or `params.attachment.showSize = false`
to hide icons or sizes site-wide.

## Parameters

| Name | Description |
| --- | --- |
| `path` | Resource path in the page bundle (`location="page"`), asset path (`location="global"`), or URL (`location="remote"`). Required. |
| `type` | Icon key in `params.attachment.iconmap`. Defaults to the lower-case extension of `path`, then `link` for a remote URL without one, then `default`. An unknown key also falls back to `default`. |
| `name` | Link label. Defaults to the file name. |
| `location` | `page` (default), `global`, or `remote`. |
| `icon` | Show the icon. Default: `params.attachment.showIcon` or `true`. |
| `size` | Show the size. Default: `params.attachment.showSize` or `true`. Remote resources never show a size. |

## Site-wide defaults

```toml
[params.attachment]
    showIcon = true
    showSize = true
```

The full icon map lives in the theme's `config.toml`. A site overrides only the
keys it wants to change, and the rest are inherited.
