---
title: "Links"
description: "Link icons by destination type, fragment up/down, icon position, and new-tab behavior."
date: 2026-12-08T11:01:40+09:00
lastmod: 2026-12-08T11:01:40+09:00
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

`layouts/_markup/render-link.html` resolves destinations based on [Hugo’s embedded link hook](https://gohugo.io/render-hooks/links/) (with content-tree handling for `./` / `../`, and `static/` before `assets/`), then decorates them by type. Same-site absolute URLs follow `baseURL`. There is no page-level front matter switch for this hook.

## Configuration

Each link type has its own `icon` and `position` (`leading` or `trailing`). Fragment links use separate up/down icons:

```toml {title="config.toml"}
[params.link]
    [params.link.external]
        icon = "svg/lucide/external-link.svg"
        position = "trailing"
    [params.link.internal]
        icon = "svg/lucide/square-arrow-right-enter.svg"
        position = "trailing"
    [params.link.fragment]
        position = "trailing"
        [params.link.fragment.icon]
            up = "svg/lucide/corner-right-up.svg"
            down = "svg/lucide/corner-right-down.svg"
    [params.link.mail]
        icon = "svg/lucide/mail.svg"
        position = "leading"
    [params.link.tel]
        icon = "svg/lucide/phone.svg"
        position = "leading"
    [params.link.sms]
        icon = "svg/lucide/message-square-text.svg"
        position = "leading"
```

Change a path to use another SVG under `assets/` or `static/`. Matching icons go in a `span.icon-wrap.link-anchor-icon` (plus `link-anchor-icon--leading|trailing` and a type class such as `external-anchor-icon`) and are hidden from assistive technology; the link text remains the accessible name. Classification order is under [Link Resolution](#link-resolution). A missing `icon` falls back to `params.icon.placeholder` (`svg/placeholder.svg`), not a particular icon set. File downloads belong on the [`attachment`]({{< relref "docs/shortcodes/authoring-shortcodes/attachment" >}}) shortcode, not this hook.

## Attributes

A Markdown title becomes the native `title` tooltip:

````markdown
[Hugo documentation](https://gohugo.io/ "Official Hugo docs")
````

[Hugo documentation](https://gohugo.io/ "Official Hugo docs")

## Link Resolution and Categorization

Destination resolution is based on [Hugo’s built-in link render hook](https://gohugo.io/render-hooks/links/):

1. A destination that is only a fragment (like `#abc123`) becomes the current page’s published URL plus that fragment (see [Page fragments](#page-fragments)).
2. Otherwise the path is normalized with [`path.Clean`](https://gohugo.io/functions/path/clean/), then looked up with [`Page.GetPage`](https://gohugo.io/methods/page/getpage/) (on a leaf page, relative paths are relative to the **parent** section), then as a page-bundle resource, then `static/`, then `assets/`.
3. If something is found, the link uses its published URL and keeps any query string or fragment from the Markdown.
4. If nothing is found, the destination is left as written.

After the destination is resolved, the hook classifies the link for icons and `target`. Order:

1. **`mailto:`** → email
2. **`tel:`** → telephone
3. **`sms:`** → SMS
4. **Bare `#…`** → fragment (same tab; up/down icon from heading position)
5. **Absolute or protocol-relative URL** (`http(s):…` or `//host/…`) whose host matches `baseURL` **and** whose path sits under the `baseURL` path → **internal** (same tab). A different app on the same host stays external.
6. **Any other absolute or protocol-relative URL** → **external** (`target="_blank"`, new tab)
7. **Everything else** (root-relative `/…`, page-relative paths, unresolved leftovers) → **internal** (same tab)

Cross-page fragments such as `/docs/…/headings#configuration` are **internal**, not fragment: only a destination that starts with `#` gets the fragment type.

## Usage and examples

### External links

````markdown
[Hugo documentation](https://gohugo.io/)
````

[Hugo documentation](https://gohugo.io/)


### Internal links

#### Absolute paths

A path that starts with `/` is looked up from the site’s `content/` root first (pages), then in `static/`, then in `assets/`. Keep the leading slash; without it the path is treated as relative instead. Page-bundle resources cannot be reached this way; use a relative path for those (for example `./photo.webp`).

```markdown
- [To the current page](/docs/markdown-enhancements-and-render-hooks/links/)
- [To the parent section page](/docs/markdown-enhancements-and-render-hooks/)
- [To the sibling headings page](/docs/markdown-enhancements-and-render-hooks/headings)
- [To the sibling headings page + configuration fragment](/docs/markdown-enhancements-and-render-hooks/headings#configuration)
- [Same page path with mid-path dots cleaned](/docs/./markdown-enhancements-and-render-hooks/../markdown-enhancements-and-render-hooks/headings)
- [Headings with query and fragment](/docs/markdown-enhancements-and-render-hooks/headings?from=links#configuration)
- [Missing path left as written](/does-not-exist.txt)
```

- [To the current page](/docs/markdown-enhancements-and-render-hooks/links/)
- [To the parent section page](/docs/markdown-enhancements-and-render-hooks/)
- [To the sibling headings page](/docs/markdown-enhancements-and-render-hooks/headings)
- [To the sibling headings page + configuration fragment](/docs/markdown-enhancements-and-render-hooks/headings#configuration)
- [Same page path with mid-path dots cleaned](/docs/./markdown-enhancements-and-render-hooks/../markdown-enhancements-and-render-hooks/headings)
- [Headings with query and fragment](/docs/markdown-enhancements-and-render-hooks/headings?from=links#configuration)
- [Missing path left as written](/does-not-exist.txt)

When a page, a `static/` file, or an `assets/` file matches, the link uses that target’s published URL (including pretty-URL trailing slashes when the site uses them, and `relURL` for `static/` so a `baseURL` subpath still works). When nothing matches, the destination is written unchanged (no `baseURL` subpath is added).

#### Relative paths

Relative paths use [`Page.GetPage`](https://gohugo.io/methods/page/getpage/). On a leaf page they are resolved relative to the **parent** section (so `.` is the section, not this leaf). Mid-path `.` / `..` are cleaned first.

- `.` or `./` → current section
- `../` or `..` → parent of that section
- `links` or `./links` → this page
- `headings` or `./headings` → sibling under the same section

```markdown
- [Current section page](./)
- [Current section page (extra ./)](././)
- [Parent section page](../)
- [Grandparent section page (home)](../../)
- [This page](links)
- [Sibling page](headings)
- [Sibling page with ./](./headings)
- [Sibling page + fragment](headings#configuration)
- [Cousin page via parent](../markdown-enhancements-and-render-hooks/headings)
```

- [Current section page](./)
- [Current section page (extra ./)](././)
- [Parent section page](../)
- [Grandparent section page (home)](../../)
- [This page](links)
- [Sibling page](headings)
- [Sibling page with ./](./headings)
- [Sibling page + fragment](headings#configuration)
- [Cousin page via parent](../markdown-enhancements-and-render-hooks/headings)

#### Page bundle resources

A page bundle is a folder whose `index.md` owns the other files beside it. A relative path from that page is looked up as a page resource before `static/` / `assets/`.

This page is the bundle `links/index.md`, with `test.txt` next to it:

```markdown
[Page bundle example](test.txt)
```

#### Assets and static files

After pages and page-bundle resources, the hook checks `static/` then `assets/`. If the same path exists in both, the static file wins. These examples use different names under `examples/` so each side can be shown.

A file in `static/` is copied as-is. It is not a Hugo resource, so the hook tests `static/<path>` on disk (leading `/` optional), then builds the published URL with `relURL` (so a `baseURL` subpath still works). This site has `static/examples/a.txt`:

```markdown
[Static example](/examples/a.txt)
```

[Static example](/examples/a.txt)

A file in `assets/` is a global resource, used only when no `static/` file shares that path. The Markdown path matches the path under `assets/` (leading `/` optional). This site has `assets/examples/b.txt`:

```markdown
[Asset example](/examples/b.txt)
```

[Asset example](/examples/b.txt)

#### Fail on a missing page

A plain Markdown link does not fail the build when the target is missing. Prefer [`relref`](https://gohugo.io/functions/urls/relref/) (or [`ref`](https://gohugo.io/functions/urls/ref/)) when a broken internal page link should error:

````markdown
[Math]({{</* relref "docs/markdown-enhancements-and-render-hooks/math" */>}})
````

[Math]({{< relref "docs/markdown-enhancements-and-render-hooks/math" >}})

### Page fragments

While the page renders, heading positions are recorded in order. A target heading above the link uses the **up** icon; a target below it uses **down**. A fragment that matches no heading on the page also uses **down**. `#` and `#top` always use **up**.

````markdown
[Configuration](#configuration)
[Title attribute](#title-attribute)
````

[Configuration](#configuration) (up) · [Title attribute](#title-attribute) (no such heading on this page, so down)

### Mail, telephone, and SMS

```markdown
[write](mailto:nowhere@example.com)
```

[write](mailto:nowhere@example.com)

```markdown
[call](tel:+1-800-555-0123)
```

[call](tel:+1-800-555-0123)

```markdown
[text](sms:+1-800-555-0123)
```

[text](sms:+1-800-555-0123)


### Links around images

When a Markdown link wraps a block image, the image hook may add its own lightbox `<a>`. Nested anchors are invalid HTML, so this link hook strips the **inner** lightbox link and keeps the outer one. To link an image somewhere else without the lightbox, use the image `link` attribute or `{nolink=true}` — see [Images]({{< relref "docs/markdown-enhancements-and-render-hooks/images" >}}).
