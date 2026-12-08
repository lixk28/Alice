---
title: "Date"
description: "Render a semantic inline date or date-time from a value, page front matter, or date parts."
date: 2026-11-26T19:19:07+09:00
lastmod: 2026-11-30T09:12:38+09:00
type: docs
categories: ["Documentation"]
tags: ["Alice", "Shortcode"]
weight: 49
toc:
    show: true
    snake: true
codeblock:
    highlight: true
    cursed: true
---

`date` renders an inline `<time>` element. The visible text is formatted with
Hugo's `time.Format`, so month and weekday names follow the site language,
while the `datetime` attribute keeps the machine-readable value.

## Date values

The default display format is `params.date.format`, then `params.dateFmt`
(`2006-01-02` when neither is set):

{{< date date="2026-11-26" >}}

Pass a date-time together with an IANA time zone when the value has no offset,
and pick a format that shows the time:

{{< date date="2026-11-26T09:30:00" zone="Asia/Tokyo" format="datetime" >}}

A value that already carries an offset keeps it; `zone` is only used for a
value without one.

## Formats

`format` takes a preset name, a Go layout, or a Hugo format token:

| `format` | Output |
| --- | --- |
| `date` (the site date layout) | {{< date date="2026-11-26" >}} |
| `datetime` | {{< date date="2026-11-26T09:30:00" format="datetime" >}} |
| `time` | {{< date date="2026-11-26T09:30:00" format="time" >}} |
| `iso` | {{< date date="2026-11-26T09:30:00+09:00" format="iso" >}} |
| `long` | {{< date date="2026-11-26" format="long" >}} |
| `medium` | {{< date date="2026-11-26" format="medium" >}} |
| `short` | {{< date date="2026-11-26" format="short" >}} |
| `full` | {{< date date="2026-11-26" format="full" >}} |

Anything else is passed to `time.Format` unchanged, so a Go layout works:

{{< date date="2026-11-26" format="2 Jan 2006" >}}

Hugo's own `:date_*` and `:time_*` tokens work as well:

{{< date date="2026-11-26T09:30:00" format=":date_medium" >}}
{{< date date="2026-11-26T09:30:00" format=":time_short" >}}

The `long`, `medium`, `short`, and `full` presets use Hugo's localized
`:date_*` tokens. A custom layout such as `2 Jan 2006` also localizes its month
names.

## Date parts

Instead of a string, pass the parts. `year`, `month`, and `day` are required
together; `hour`, `minute`, `seconds` (`second` also works), and `zone` are
optional:

{{< date year="2026" month="11" day="26" hour="09" minute="30" seconds="0" zone="Asia/Tokyo" format="datetime" >}}

Date parts without a time count as a date-only value, so this renders
`<time datetime="2026-11-26">`:

{{< date year="2026" month="11" day="26" format="long" >}}

## Page date and lastmod

With no value and no parts, the shortcode uses the page's front matter date:

```md
Published {{</* date */>}}
Updated {{</* date lastmod=true */>}}
```

`lastmod=true` uses the page's `lastmod` and falls back to `date` when no
`lastmod` is set. A page without either value gets a build warning and no
output; pass an explicit date instead.

## Date-only values

A `YYYY-MM-DD` value, or date parts without a time, produce a date-only
`datetime` attribute. A value with a time produces a full RFC 3339 timestamp:

```html
<time datetime="2026-11-26">2026-11-26</time>
<time datetime="2026-11-26T09:30:00+09:00">2026-11-26 09:30</time>
```

## Icon and tooltip

Set `icon=true` for a calendar icon, or pass an icon path or bare icon name.
`icon=false` hides an icon that `params.date.icon` would otherwise show:

{{< date date="2026-11-26" icon=true >}}
{{< date date="2026-11-26" icon="calendar-plus" format="long" >}}

A bare name is resolved through `iconSet`, which defaults to the site icon set:

```md
{{</* date date="2026-11-26" icon="calendar" iconSet="tabler" */>}}
```

`title=true` adds the ISO 8601 timestamp as a native tooltip; a string sets a
custom tooltip:

{{< date date="2026-11-26T09:30:00+09:00" format="long" title=true >}}

## Parameters

| Name | Description |
| --- | --- |
| positional date | First positional argument, an alias for `date`. |
| `date`, `value`, `datetime` | Date or date-time string. ISO 8601 is recommended; `time.AsTime` accepts its usual layouts. |
| `year`, `month`, `day` | Date parts. All three are required together, and `year` must have four digits. |
| `hour`, `minute`, `seconds` | Optional time parts; `second` is an alias for `seconds`. Default: `0`. |
| `zone` | IANA time zone name for a value without an offset. Default: `params.date.zone`, then UTC. |
| `lastmod` | Use the page's `lastmod` when no value or parts are given; falls back to `date`. |
| `format` | Preset (`date`, `datetime`, `time`, `iso`, `long`, `medium`, `short`, `full`), Go layout, or Hugo format token. Default: `params.date.format`, then `params.dateFmt`, then `2006-01-02`. |
| `icon` | `true` for the default calendar icon, `false` to hide it, or an icon path/name. Default: `params.date.icon` (no icon). |
| `iconSet` | Icon set directory for a bare `icon` name. Default: `params.date.iconSet`, then `params.icon.set`. |
| `title` | Native tooltip. `true` uses the ISO 8601 timestamp; any other value is used as-is. |
| `id`, `class` | Extra attributes on the `<time>` element. |

An unparseable value or an out-of-range date part fails the build, so a typo
cannot silently publish the wrong date.

## Site-wide defaults

```toml
[params.date]
    # Display layout or preset. Empty uses params.dateFmt.
    format = ""
    # IANA zone for a value without an offset. Empty parses it as UTC.
    zone = ""
    # Icon path or bare name. Empty hides the icon.
    icon = ""
    # Icon set for a bare name. Empty uses params.icon.set.
    iconSet = ""
    # Extra classes added to every date.
    class = ""
```

A shortcode argument always wins. `params.date.format` affects only this
shortcode; the rest of the theme keeps using `params.dateFmt`.

## Theming

The component is a single `<time>` element with an optional icon:

```css
time.date-shortcode {
    white-space: nowrap;
}

time.date-shortcode svg.date-shortcode-icon {
    vertical-align: -0.15em;
    margin-inline-end: 0.35em;
}
```

The rules live in `static/css/date.css`. Override `time.date-shortcode`, or
target the icon through `.date-shortcode-icon`, to change the spacing or the
icon alignment.
