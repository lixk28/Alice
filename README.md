# Hugo Alice

*MistY's OWN* hugo theme for blogging.

## Installation

First, clone this theme to the `themes` directory of your hugo site:
```
git clone https://github.com/lixk28/Alice.git themes/Alice
```

Second, set `Alice` as your site theme in `config.toml`:
```
theme = "Alice"
```

## Icons

Alice uses [Lucide](https://lucide.dev) by default through the `lucide-static` npm package. Icons are stroke SVGs referenced with `<use>` at render time, so they inherit the surrounding text color; the theme does not use icon sprites.

```bash
hugo mod npm pack   # consolidates the theme's Node dependencies
npm install
```

`hugo mod npm pack` includes `lucide-static`, so a module-based site needs no extra step. If you cloned the theme instead of importing it as a Hugo module, install the icons in your site root (`npm install lucide-static`) so the theme's `module.mounts` can read them.

The theme's `config.toml` mounts `node_modules/lucide-static/icons` at `assets/svg/lucide`. Use a Lucide name directly:

```toml
[menu.main.params.icon]
    path = "svg/lucide/house.svg"
```

or in a shortcode:

```go-html-template
{{< icon name="check" >}}
{{< icon path="svg/lucide/triangle-alert.svg" >}}
```

The default icon set is `lucide` (`params.icon.set`), so `name="check"` resolves `svg/lucide/check.svg`. Browse the full set at [lucide.dev/icons](https://lucide.dev/icons).

### Tabler Icons (optional)

[Tabler Icons](https://github.com/tabler/tabler-icons) are available as an optional set through `@tabler/icons`. Install it separately:

```bash
npm install @tabler/icons
```

Select it with `set="tabler"` or `set="tabler-filled"`:

```go-html-template
{{< icon name="home" set="tabler" >}}
```

The theme mounts `node_modules/@tabler/icons/icons/outline` at `assets/svg/tabler` and `.../filled` at `assets/svg/tabler-filled`. Tabler is MIT-licensed.

### Google Material Icons (optional)

Google's [Material Design Icons](https://github.com/google/material-design-icons) can be used as an optional set. Install the SVG package:

```bash
npm install @material-design-icons/svg
```

Pick a style with `set`:

```go-html-template
{{< icon name="home" set="material" >}}           filled
{{< icon name="home" set="material-outlined" >}}  outlined
```

Available sets: `material` (filled), `material-outlined`, `material-round`, `material-sharp`, and `material-two-tone`. Set `params.icon.set` to use one by default. Material is Apache-2.0 licensed.

Every rendered icon carries `icon-set-<set>`; the built-in sets' fill/stroke live in `static/css/icon.css`, and a custom asset set adds one paint rule for its `icon-set-<set>` class. A site can still use its own SVGs by placing them under `assets/` or `static/` (both referenced with `<use>`, source `viewBox` and paint kept), then passing the path. Another icon set needs a `module.mounts` entry under `assets/svg/<set>`; add a paint rule for its set class only if you want to override the source paint. Alice does not build or merge icon sprites; site-specific icon overrides are up to the site.

Lucide is ISC-licensed, Tabler is MIT-licensed, and Material Design Icons are Apache-2.0 licensed; each npm package ships its own license files.

## Documentation

Coming soon... It's a ton...

Now only *part* of the "Authoring Shortcodes" section is documented.

Build documentation locally:
```
hugo server --source=docs
```

Then go to `http://localhost:1313`.

## Contribution

New features: Please draft a proposal first before sending your PR.

Bugs: Bug fixes are always welcome. If you find a bug, fire an issue, I will fix it tomorrow.

## License

Hugo-Alice is licensed under the [DBADPL](https://dbad-license.org/).
