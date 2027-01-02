# littoyeo.github.io

Source for How Do I Put This ...?, my personal site and blog, built with [Jekyll](https://jekyllrb.com/), for hosting on GitHub Pages.

## Structure

- `index.markdown`: homepage introduction
- `blog.markdown`: the Blog tab, which lists every post
- `tarot.markdown`, `games.markdown`, `about.markdown`: the other tabs
- `tarot/`: a page for each tarot spread, linked from the Tarot tab
- `games/`: a folder for each game, linked from the Games tab
- `_data/navigation.yml`: header tabs, in order, with the descriptions shown on the homepage
- `_posts/`: blog posts
- `_layouts/`, `_includes/`: page templates (no theme is used)
- `.github/workflows/deploy.yml`: builds and publishes the site
- `assets/style.css`: site styles
- `404.html`: not-found page
- `_config.yml`: site settings
- `Gemfile`: Ruby dependencies

## Run locally

You need Ruby and Bundler (`gem install bundler`).

```bash
bundle install
bundle exec jekyll serve
```

Then open <http://127.0.0.1:4000>. Restart the server after changing `_config.yml`, as it isn't reloaded automatically.

Search uses [Pagefind](https://pagefind.app/), which indexes the built site. To search post text locally, build the index in a second terminal while the server is running (you need Node.js):

```bash
npx pagefind@1.6.0 --site _site
```

Without it, local search covers only titles, subtitles and tags.

## Deploy

Pushing to `main` runs a GitHub Actions workflow that builds the site and search index, then publishes them to GitHub Pages. The repository's Pages source must be set to "GitHub Actions".

## Add a post

Create a file in `_posts/` named `YYYY-MM-DD-title.markdown`, starting with:

```yaml
---
layout: post
title: "My post title"
subtitle: "An optional short summary"
date: 2026-01-31
tags: [first tag, second tag]
---
```

The address comes from the filename, so this example would be at `/title/`. See [Post addresses](#post-addresses) for more.

If you add a time to `date`, include Sydney's current offset (`+1000`, or `+1100` during daylight saving), or the post can get the wrong date. For example: `2026-01-31 18:30:00 +1100`.

Jekyll skips posts dated in the future by default.

## How it works

### Homepage

- The heading is the site's name, set by `title` in `_config.yml`. The same setting is used in the header, page titles, link previews and RSS feed.
- The introduction is in `index.markdown`.
- The site header is left out here (see `_layouts/default.html`), so the cards are the way to the other pages.
- The cards come from `_data/navigation.yml`. Change a tab's `description` there, such as when it's no longer coming soon.
- The three newest posts are listed automatically (`limit` in `_layouts/home.html`).
- The blog used to be at `/`, so old links such as `/?tag=coffee` are sent on to `/blog/`.

### Posts

- **Optional fields:** `subtitle` and `tags` can be left out. The subtitle is also the post's description in search engines and link previews; without one, the first paragraph is used.
- **Dates:** the site uses Sydney time (`timezone` in `_config.yml`). A time without an offset is read as UTC, which can move a post to the next day.
- **Future posts:** a post dated in the future doesn't appear by itself on that day. It needs a new deploy, by pushing or by running the workflow from the Actions tab.
- **Headings:** start sections at `##`, as the title is already the page's H1.

### Post addresses

A post's address is its filename without the date and extension. The title isn't used, so you can change it without breaking links. This is set by `permalink: /:title/` in `_config.yml`, where `:title` means the name in the filename.

| File in `_posts/` | Address |
|---|---|
| `2026-01-31-my-first-post.markdown` | `/my-first-post/` |
| `2026-01-31-my-first-post.md` | `/my-first-post/` |
| `2026-01-31-My-Coffee-Post.markdown` | `/My-Coffee-Post/` |
| `2026-01-31-with spaces.markdown` | `/with-spaces/` |

Use lowercase words joined by hyphens: capitals are kept, and `/my-coffee-post/` wouldn't find `/My-Coffee-Post/`.

To choose a different address for one post, add one of these lines at the top of the file:

| Line | Address |
|---|---|
| `slug: brief` | `/brief/` |
| `permalink: /recipes/pancakes/` | `/recipes/pancakes/` |

Things to avoid:

- **Two posts with the same name**, even with different dates. `2026-01-10-update.markdown` and `2026-02-10-update.markdown` both want `/update/`, and only one is published there.
- **A post named after a tab.** `2026-01-31-tarot.markdown` would replace the Tarot page.
- **Renaming a published post.** The old address stops working, and nothing redirects to the new one. Changing only the date in the filename is safe.

For the first two, Jekyll prints a "Conflict" warning but still builds the site, so check the output of `jekyll serve` before pushing.

### Post layout

| Window width | Layout |
|---|---|
| 1152px and up (`72rem`) | Headings on the left, post in the centre, date and tags on the right |
| Below 1152px | Post only, with the date and tags under the title |
| 640px and below (`40rem`) | As above, and the header tabs collapse into a menu |

These widths are in `assets/style.css`. The left column is built by the script in `_layouts/post.html`:

- It lists every heading in the post and highlights the current one. A post without headings has no left column.
- The progress bar, word count and reading time show only if the post is at least two screens tall (`MIN_SCREENS`).
- Reading time assumes 200 words a minute. Words are counted by spaces, so counts are far too low for languages such as Chinese and Japanese.
- At the bottom of the page the last heading is always highlighted, even if the one before it was clicked.

### Tags and search

- Tags link to the Blog page with `?tag=`, and searches use `?q=`, so both can be shared as links. They can be combined, and tags ignore capital letters.
- The filtering script is in `_layouts/blog.html`. Everything runs in the browser.
- Only the title, subtitle, tags and text of posts are indexed (`data-pagefind-body` in `_layouts/post.html`), not the other pages.
- Results are ranked, and only the first 20 are shown (`MAX_RESULTS`).
- The Pagefind version is set in both `.github/workflows/deploy.yml` and this README. Update them together.

### Tarot

- The three-card choices and their positions are in `_data/tarot_three_card.yml`. Each has its own link, such as `/tarot/three-card/?spread=mind-body-spirit`.
- The Celtic Cross positions are in `_data/tarot_celtic_cross.yml`. The layout in `assets/style.css` depends on their order.
- The 78 cards and their meanings are in `_data/tarot_cards.yml`. Each card has an equal chance of being upright or reversed.
- Cards are drawn at random in the browser by the script in `_includes/tarot-reading.html`, which both spreads use. Nothing is saved, so reloading draws new cards.

### Games

- Each game is a folder in `games/` with its own `index.html`, published at an address such as `/games/door/`. It doesn't use the site's layouts, and has its own styles.
- To add a game, copy its folder in and add a card to `games.markdown`.
- Games keep the site's header, so people can leave at any time. To add it, give the game's `index.html` front matter, load `assets/style.css` before the game's own styles, and put `{% include header.html %}` at the top of the body. `games/door/` shows how, including a "Back to all games" link and undoing the site's styles inside the game.
- `games/door/` is a copy of [it's a(door)able](https://github.com/ncase/door) by Nicky Case, from [my fork](https://github.com/LittoYeo/door). The code and art are public domain. The sounds have their own licences, listed in `games/door/README.md`.
- Changes from the original: the jazz music and social media links are removed, the Patreon button names Nicky Case, and the link to send uses this site's address (`GAME_URL` in `games/door/js/game.js`, and the `og:` tags in `games/door/index.html`). It also has the site's header, shrinks to fit the space below it, and leaves keys it doesn't need (such as Tab and browser shortcuts) to the browser.

### Footer

The header is in `_includes/header.html`, with its menu script. It's on every page except the homepage, including the games.

The footer is in `_layouts/default.html`, so it's on every page except the games. It links to the RSS feed and to the GitHub profile set by `github_username` in `_config.yml`.

The email address on the About page is set by `email` in `_config.yml`.

### Colours

The site uses a palette called Coastal, set at the top of `assets/style.css`. The `--coastal-` variables are the palette itself. The ones below them (`--text`, `--link` and so on) choose which colour each part of the site uses in light and dark mode, and the rest of the stylesheet only uses those. Coral is for decoration, such as the line under the current tab, as it's too pale for text in light mode.

### Header tabs

To add a tab, create a page with a `permalink` and list it in `_data/navigation.yml`.

### Deploying

- The live site uses the versions in `Gemfile.lock`, so any Jekyll plugin works, and local builds match.
- If a deploy fails, the last working version stays up.
- The stylesheet link gets a new version number on every build, so browsers don't keep using old styles. GitHub Pages still lets browsers keep a page for 10 minutes.
- The repository is public, including drafts and old versions of files. Don't commit anything private.

## Planned

- My links
