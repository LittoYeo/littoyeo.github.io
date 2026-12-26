# littoyeo.github.io

Source for my personal site, a blog built with [Jekyll](https://jekyllrb.com/), for hosting on GitHub Pages.

## Structure

- `index.markdown`: homepage, which lists blog posts
- `tarot.markdown`, `games.markdown`, `about.markdown`: the other tabs
- `_data/navigation.yml`: header tabs, in order
- `_posts/`: blog posts
- `_layouts/`, `_includes/`: page templates (no theme is used)
- `search.json`: post text for the search box, generated on each build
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

## Add a post

Create a file in `_posts/` named `YYYY-MM-DD-title.markdown`, starting with:

```yaml
---
layout: post
title: "My post title"
subtitle: "An optional short summary"
date: 2026-01-31 12:00:00 +1000
categories: example
tags: [first tag, second tag]
---
```

Jekyll skips posts dated in the future by default.

## Planned

- Tarot readings on the Tarot page
- Games on the Games page
- My links
