---
title: "Icon"
description: "Render SVG icons from Lucide, Tabler, Google Material Icons, or a site-owned SVG."
date: 2024-10-04T00:09:24+08:00
lastmod: 2024-10-04T00:09:24+08:00
type: docs
aliases: ["/docs/interactive-shortcodes/icon/", "/docs/ui-components/icon/", "/docs/shortcodes/ui-components/icon/", "/docs/shortcodes/widgets-components/icon/"]
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 51
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`icon` renders an SVG icon. The icon inherits the surrounding text color by default; `color` and `size` override it per use. `size` accepts any CSS length, and a bare number means pixels.

{{< icon name="lightbulb" >}} default size (1em)<br>
{{< icon name="lightbulb" size="16" >}} 16px<br>
{{< icon name="lightbulb" size="24" color="Navy" >}} 24px, Navy<br>
{{< icon name="lightbulb" size="2em" color="RoyalBlue" >}} 2em, RoyalBlue

Icons flow with text too: a {{< icon name="check" color="Green" >}} check, a {{< icon name="x" color="Crimson" >}} cross, and a {{< icon name="info" color="RoyalBlue" >}} note.


## Usage

```
{{</* icon name="check" size="24" color="Navy" */>}}

{{</* icon path="svg/lucide/check.svg" size="1.5em" */>}}
```

A bare `name` is looked up in `params.icon.set` (default `lucide`), so `name="check"` renders `svg/lucide/check.svg`; a name ending in `.svg` is accepted too. Lucide is the default set, installed from `lucide-static` and mounted at `assets/svg/lucide`; no sprite build is involved. The optional Tabler (`tabler`, `tabler-filled`) and Material (`material`, `material-outlined`, …) sets are selected with `set` or by changing `params.icon.set`. Use `path` for a site-owned icon under `static/` (or an asset), or for any full icon path.

## Parameters

| Name | Description |
| --- | --- |
| `name` | Icon name in `set`, e.g. `check`; renders `svg/<set>/<name>.svg`. |
| `path` | Icon path relative to `static/` or `assets/`, e.g. `svg/lucide/check.svg`; wins over `name`. |
| `set` | Icon set directory for `name`. Default: `params.icon.set` or `lucide`. Built-ins: `lucide`, `tabler`, `tabler-filled`, `material`, `material-outlined`, `material-round`, `material-sharp`, `material-two-tone`. |
| `size` | CSS length written as inline `width` and `height`; a bare number means px. Default: `params.icon.size`, then `1em`. |
| `color` | Any CSS color (named, hex, `rgb()`, `hsl()`, or `var(--token)`), written inline. Empty inherits the text color. |

## Styling

Icons are decorative (`aria-hidden`). The shortcode does not take `class`, `id`, `title`, `ariaLabel`, `style`, or raw `attrs`; the renderer adds a fixed set class:

```go-html-template
{{< icon name="house" set="lucide" >}}
```

```html
<svg class="icon icon-set-lucide" ...>
```

The built-in sets are painted in `static/css/icon.css`:

| Set class | Paint |
| --- | --- |
| `icon-set-lucide`, `icon-set-tabler` | `fill: none; stroke: currentColor; stroke-width: 2; round caps` |
| `icon-set-tabler-filled`, `icon-set-material*` | `fill: currentColor` |

Override a family, or one placement through its container:

```css
/* the whole Lucide family */
svg.icon-set-lucide { stroke-width: 1.5; }

/* one placement */
.my-callout svg.icon-set-lucide { color: Navy; }
```

The rules use `:where()`, so component styles (admonition colors, carousel controls, code copy buttons, …) still take precedence.

A site-owned asset set can keep its source paint or add a rule for `icon-set-<set>`, using either block in `icon.css` as a template:

```css
:where(svg.icon-set-site) {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
}
```

## Lucide Icons

[Lucide](https://lucide.dev) is the default set. The theme depends on [`lucide-static`](https://www.npmjs.com/package/lucide-static) and mounts `node_modules/lucide-static/icons` at `assets/svg/lucide`. The icon path is the Lucide file name, for example:

| Lucide name | Icon path |
| --- | --- |
| `check` | `svg/lucide/check.svg` |
| `triangle-alert` | `svg/lucide/triangle-alert.svg` |
| `arrow-left-to-line` | `svg/lucide/arrow-left-to-line.svg` |
| `circle-help` | `svg/lucide/circle-help.svg` |
| `square-pen` | `svg/lucide/square-pen.svg` |

{{< icon name="house" size="24" >}} default
{{< icon name="triangle-alert" color="Crimson" size="24" >}} colored
{{< icon name="square-pen" size="24" >}} square-pen

Browse the full set at [lucide.dev/icons](https://lucide.dev/icons). Lucide is ISC-licensed; the package ships the license text. `params.icon.set` defaults to `lucide`.

## Tabler Icons (optional)

[Tabler Icons](https://github.com/tabler/tabler-icons) are an optional set. Install the package when you want it; `hugo mod npm pack` does not add optional dependencies:

```bash
npm install @tabler/icons
```

The theme mounts two styles:

| Style | `set` | Icon path |
| --- | --- | --- |
| Outline | `tabler` | `svg/tabler/<name>.svg` |
| Filled | `tabler-filled` | `svg/tabler-filled/<name>.svg` |

{{< icon name="home" set="tabler" size="24" >}} outline
{{< icon name="home" set="tabler-filled" size="24" >}} filled
{{< icon name="brand-github" set="tabler" size="24" >}} brand icon

Use the Tabler file names (`home`, `chevron-right`, `brand-github`) with `name` and `set="tabler"`, or a full path with `path` (for example `path="svg/tabler/home.svg"`). The icons are 24×24; the outline style is stroke-based and the filled style is fill-based, and both use `currentColor`. Tabler is MIT-licensed; the npm package ships the license text.

## Google Material Icons

[Google Material Design Icons](https://github.com/google/material-design-icons) are available as an optional set through the [`@material-design-icons/svg`](https://github.com/marella/material-design-icons/tree/main/svg) package. Install it alongside the theme's other Node dependencies:

```bash
npm install @material-design-icons/svg
```

It is an optional dependency, so `hugo mod npm pack` does not add it; install it only when you want these icons. The theme mounts all five styles, so `set` picks one:

| Style | `set` | Icon path |
| --- | --- | --- |
| Filled | `material` | `svg/material/<name>.svg` |
| Outlined | `material-outlined` | `svg/material-outlined/<name>.svg` |
| Round | `material-round` | `svg/material-round/<name>.svg` |
| Sharp | `material-sharp` | `svg/material-sharp/<name>.svg` |
| Two-tone | `material-two-tone` | `svg/material-two-tone/<name>.svg` |

{{< icon name="home" set="material" size="24" >}} filled
{{< icon name="home" set="material-outlined" size="24" >}} outlined
{{< icon name="home" set="material-round" size="24" >}} round
{{< icon name="home" set="material-sharp" size="24" >}} sharp
{{< icon name="home" set="material-two-tone" size="24" >}} two-tone

{{< icon name="favorite" set="material" color="Crimson" size="24" >}} filled and Crimson

Use the Material file names (`home`, `arrow_back`, `add_circle`) with `name`, or a full path with `path` (for example `path="svg/material/home.svg"`). To make Material the default set, set `params.icon.set`, for example `material-outlined`.

Material icons are filled paths; `icon.css` paints `icon-set-material*` with `fill: currentColor`, so they take the surrounding text color and `color` / `size` work exactly as for Lucide and Tabler. The icons are Apache-2.0 licensed; the npm package ships the license text.

## Site-owned icons

A site can still use its own SVGs by putting them under `assets/` or `static/` and passing a `path` (or overriding a theme default in `params`). The SVG is referenced with `<use>`; the referenced file keeps its own `viewBox`, and the `<use>` is sized to 100% of the outer SVG, so any icon grid works. The source file keeps its own paint. Built-in sets are repainted in `icon.css`; a custom set can keep its source paint or add a rule for its `icon-set-<set>` class. Missing paths fall back to `params.icon.placeholder`.

Adding another icon set needs a `module.mounts` entry under `assets/svg/<set>`; add a paint rule only if you want to override the set's own paint. `set="<set>"` then works without template changes.

## Site-wide defaults and theming

```toml
[params.icon]
    set = "lucide"
    size = ""
    color = ""
    placeholder = "svg/placeholder.svg"
```

The renderer writes width/height and color inline, like `render-image.html`; `static/css/icon.css` exposes `--icon-vertical-align` and the set rules for fill/stroke. The referenced SVG keeps its own viewBox; `<use>` fills the outer SVG.
