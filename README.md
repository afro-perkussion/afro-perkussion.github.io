
# Afrikanische Perkussion – statische Website

Recreation of https://www.afro-perkussion.de/ with [Zola](https://www.getzola.org/).

## Requirements

Zola 0.23 or newer (built and tested with 0.23.6). The 0.23 line uses Tera 2
components instead of the old shortcodes.

## Local preview

```sh
zola serve
```

Open http://127.0.0.1:1111. Zola rebuilds on file changes.

## Build

```sh
zola build
```

The finished site is in `public/`. Upload that directory to the web root.

## Layout

```
config.toml            Site title, description, navigation ([[extra.nav]])
content/               One Markdown file per page; the filename is the URL
templates/
  base.html            Page frame, banner, head
  index.html           Homepage (root section)
  page.html            All other pages
  404.html             Not-found page
  components.html      `image` component (float, max width, caption)
  partials/nav.html    Navigation incl. mobile toggle
sass/style.scss        Palette, layout, nav, content styles
static/css/pure-min.css  Vendored Pure CSS 3.1.0 (no CDN requests)
static/images/         Images copied from the old site
```

## Editing

- Add a page: drop `content/<slug>.md` with `+++ title = "..." +++` front matter.
  The URL becomes `/<slug>/`. Add it to the menu in `config.toml` if needed.
- Images: `{{< image src="images/foo.jpg" alt="..." class="right" width={360} caption="..." />}}`
  Classes: `left`, `right`, `center` (or omit for full width).
- Colors and spacing: Sass variables at the top of `sass/style.scss`.

## Notes

- No JavaScript. The mobile menu is a hidden checkbox plus `<label>`; the
  desktop dropdown opens on hover/focus.
- There is no contact form (a static site cannot process one). `/kontakt/`
  shows phone and e-mail with a `mailto:` button.
- The `Datenschutzerklärung` still has a paragraph about a contact form,
  inherited word-for-word from the old site. Update it if that matters legally.
- Navigation labels and URLs are unchanged (`/aktuelle-workshops-2017/` etc.).
- `zola check` reports three dead external links, all present on the old site:
  `hamana.de` (connection error), `karlschule-rastatt.de/...` (404) and the
  `trommelei.de` article (404).
- The banner GIF is 960×198 and is clipped to 198 px, matching the old theme.
