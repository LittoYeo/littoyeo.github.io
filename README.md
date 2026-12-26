# littoyeo.github.io

Source for my personal site, a blog built with [Jekyll](https://jekyllrb.com/), for hosting on GitHub Pages.

## Structure

- `index.markdown`: homepage, which lists blog posts
- `tarot.markdown`, `games.markdown`, `about.markdown`: the other tabs
- `_data/navigation.yml`: header tabs, in order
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

The address comes from the filename, so this example would be at `/title/`. Avoid renaming a post once it's published, as that breaks links to it.

If you add a time to `date`, include Sydney's current offset (`+1000`, or `+1100` during daylight saving), or the post can get the wrong date. For example: `2026-01-31 18:30:00 +1100`.

Jekyll skips posts dated in the future by default.

## Planned

- Tarot readings on the Tarot page
- Games on the Games page
- My links
