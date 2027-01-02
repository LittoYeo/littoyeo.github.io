# CLAUDE.md

Personal site of LittoYeo ("How Do I Put This ...?", always written exactly like that and set by `title` in `_config.yml`), live at <https://littoyeo.github.io>: a blog, tarot readings and browser games. Built with Jekyll 4 using custom layouts (no theme), plain CSS and vanilla JavaScript. There is no JS build step, `package.json`, linter or test suite.

`README.md` is the detailed reference for how each feature behaves. Read the relevant section before changing a feature, and update it in the same change.

## Commands

```bash
bundle install
bundle exec jekyll serve              # http://127.0.0.1:4000, rebuilds on change
bundle exec jekyll build              # one-off build into _site/
```

- Restart `serve` after editing `_config.yml`.
- Full-text search needs a Pagefind index, built after Jekyll. The command is in the README's "Run locally" section. Without it, local search falls back to titles, subtitles and tags. That's expected, not a bug.
- To check a change, build and look for warnings, especially "Conflict" (two pages wanting one address; the build still succeeds). Then view the page at phone and desktop widths, in light and dark mode.

## Deploying

Pushing to `main` publishes the live site through `.github/workflows/deploy.yml`. There is no staging site.

The repository is public, so never commit anything private, including drafts.

## Where things are

- `_data/navigation.yml`: header tabs, which are also the homepage cards
- `_layouts/default.html`: shell for every page except the games (meta tags, header, footer). `home`, `blog`, `page` and `post` build on it
- `_includes/header.html`: header and menu script, shared by `default.html` and the games
- `_layouts/blog.html`: post list, with the search and tag filter script
- `_layouts/post.html`: post page, with the headings column and reading progress script
- `_includes/tarot-reading.html`: card table and drawing script, shared by both pages in `tarot/`
- `_data/tarot_*.yml`: cards, meanings and spreads
- `assets/style.css`: the only stylesheet for the site. Games load it too, for the header
- `assets/placeholder.md`: specs for images still to be made
- `games/<name>/`: standalone games with their own styles, plus the site's header

## Things that break easily

- **Links:** use `{{ '/path/' | relative_url }}` in templates and pages, and escape text output with `| escape`.
- **Post addresses** come from the filename, not the title. Don't rename a published post, as nothing redirects. Don't name a post after a tab (such as `tarot`).
- **Post dates:** a time needs Sydney's offset (`+1000`, or `+1100` in daylight saving). Without one it's read as UTC. Future-dated posts are skipped until a later deploy.
- **Post headings** start at `##`.
- **Celtic Cross:** the CSS places cards with `:nth-child`, so it depends on the order in `_data/tarot_celtic_cross.yml`.
- **Pagefind's version** is in both `deploy.yml` and `README.md`. Update them together.
- **Breakpoints** are `40rem` (menu collapses) and `72rem` (three-column posts).
- **New non-site files** at the top level, such as notes, get published unless listed under `exclude` in `_config.yml`.
- **`games/door/`** is Nicky Case's game with small changes, listed in the README. Keep the credits and sound licences, and don't restyle its code to match the site.

## Conventions

- **JavaScript:** inline in the layout or include that uses it, wrapped in an IIFE, with `var` and `function`. No frameworks or dependencies. Keep pages usable without JavaScript where possible.
- **CSS:** use the colour variables in `:root`, which handle light and dark mode through `light-dark()`. Reuse `.content`, `.cards` and `.posts` before adding new patterns.
- **Accessibility:** keep the existing level of care: ARIA labels and states, visible focus, and `hidden` for content scripts reveal.
- **Comments:** short, explaining why rather than what.
- **Wording:** Australian/British spelling ("centre", "colour"), plain and friendly, sentence case headings.
- **Every page** has a `title` (except the homepage) and a `description` in its front matter.
- **Commit messages:** one short imperative line, such as "Add post search".
