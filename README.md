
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
config.toml            Site title, description, language, build flags
content/               One Markdown file per page; the filename is the URL
data/nav.toml          Main menu: ordered list of name/url (+ optional children)
templates/
  base.html            Page frame, banner, head
  index.html           Homepage (root section)
  page.html            All other pages
  404.html             Not-found page
  partials/nav.html    Navigation incl. mobile toggle, reads data/nav.toml
sass/style.scss        Palette, layout, nav, content styles
static/css/pure-min.css  Vendored Pure CSS 3.1.0 (no CDN requests)
static/images/         Images copied from the old site
static/admin/          Sveltia CMS: index.html, config.yml, preview.js (/admin/)
```

## Editing

- Add a page: drop `content/<slug>.md` with `+++ title = "..." +++` front matter.
  The URL becomes `/<slug>/`. Add it to the menu in `data/nav.toml` if needed.
- Menu: edit `data/nav.toml`. Order in the file is order in the menu; a link
  item with `children` becomes a dropdown. Every `url` starts with `/`. Comments
  in that file survive hand edits but not a save from the CMS, which rewrites it.
- Images are plain Markdown, `![Alt text](/images/foo.jpg)`. On normal pages
  (`templates/page.html`) every image floats right at 42% of the text column
  and the text wraps around it; the homepage banner keeps the full width.
  Layout lives in `sass/style.scss` (`.post.page .entry-content img`), so there
  is nothing to set per image. Always write a real alt text – it is the only
  description an image has. A one-off exception is a src selector, e.g.
  `.post.page .entry-content img[src$="portrait.jpg"] { float: left; }`.
  Every image clears preceding floats, so two images in a row stack below each
  other on the right instead of one being squeezed into the space beside the
  other.
  For a caption, put a plain `<figure>` with an `<img>` and a `<figcaption>`
  into the Markdown, with no `class` or `style` attributes. A bare figure is
  what Sveltia's rich text editor keeps intact across a save; the stylesheet
  handles it by element (`figure`), floating it at the same 42% with the
  caption underneath. Change width or float in that rule, not on the figure
  itself.
  Paths are root-relative (`/`), never bare relative – pages live one level
  deep, so `images/foo.jpg` would resolve to `/kontakt/images/foo.jpg`.
- Colors and spacing: Sass variables at the top of `sass/style.scss`.

## Editing content with Sveltia CMS

`/admin/` serves [Sveltia CMS](https://sveltiacms.app/), a Git-based editor for
these Markdown files and for `data/nav.toml`. It is a plain static folder
(`static/admin/`), so it ships with every build and needs no server code.

One thing must be set before it can commit to GitHub: the repository in
`static/admin/config.yml`.

```yaml
backend:
  name: github
  repo: <user-or-org>/<repo>   # currently a placeholder
  branch: main
```

Sign-in methods, cheapest first:

- **Personal access token** – works as soon as the repo name is set. Click
  "Sign In with Token" and paste a token with write access to the repository.
  Fine for one or two editors.
- **GitHub OAuth** – deploy [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth)
  (a Cloudflare Worker) and add `base_url: https://<worker-url>` to the backend
  block. Use this for editors who shouldn't handle tokens.

Netlify's Git Gateway is not supported by Sveltia, so `netlify.toml` stays as it
is; Netlify only has to keep building the site on push.

### Editing locally

Run `zola serve`, open http://127.0.0.1:1111/admin/ in a Chromium-based browser
(Firefox and Safari lack the File System Access API) and pick the project folder
when asked. The CMS then writes to `content/`, `data/nav.toml` and
`static/images/` directly and `zola serve` rebuilds on save. No sign-in is
needed for this, and the placeholder `repo` value is fine locally.

### What the CMS can and cannot do

- Collections cover `content/*.md` plus the homepage `content/_index.md`
  (`index_file`). Front matter is TOML with `+++` delimiters, matching Zola.
- **Navigation** edits `data/nav.toml` as a singleton: a reorderable list of
  label/address pairs, each with an optional list of sub-items. The `url` field
  rejects values that do not start with `/`.
- The body field opens in rich text mode. A plain `<figure>` with an `<img>`
  and a `<figcaption>` survives Sveltia's rich text round-trip; `class` or
  `style` attributes on it may not, which is why figures stay attribute-free.
  Raw Markdown is one toolbar toggle away when exact markup matters.
- The preview pane is enabled. `static/admin/preview.js` registers the built
  `/style.css` and a preview template that repeats the wrapper markup of
  `page.html` (`.page-frame` → `.content-area` → `.post` → `.entry-content`), so
  the site's typography, link colours, image floats and captions apply. Banner
  and nav are left out on purpose; for a true rendering use `zola serve`.
- New pages get their filename at creation, checked against `[a-z0-9-]` because
  the filename is the URL. Add the URL under **Navigation** afterwards.
- Deleting pages and renaming existing files are disabled: both break inline
  links and the image shortcodes.
- `preview_path: '/{{slug}}/'` gives saved pages a "View on live site" link built
  from `site_url`. The homepage `index_file` gets none. The same option is what
  would let Sveltia record old paths in `aliases` on a rename, which Zola turns
  into redirect pages – renames stay blocked, so that path is currently unused.
- Uploads go to `static/images/` and are referenced as `/images/…`.

## Notes

- Every URL in the templates is root-relative (`/style.css`, `/images/…`), so a
  build works on any host, port or preview domain. The nav's active state comes
  from `current_path`. `base_url` in `config.toml` is still required, but only
  feeds `<link rel="canonical">` and `sitemap.xml`.
- No JavaScript on the public pages (the `/admin/` CMS is the one exception).
  The mobile menu is a hidden checkbox plus `<label>`; the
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
