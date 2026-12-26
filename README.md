# littoyeo.github.io

Source for my personal site, a blog built with [Jekyll](https://jekyllrb.com/), for hosting on GitHub Pages.

## Structure

- `index.markdown`: homepage, which lists blog posts
- `about.markdown`: About page
- `_posts/`: blog posts
- `_layouts/`: page templates (no theme is used)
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
date: 2026-01-31 12:00:00 +1000
categories: example
---
```

Jekyll skips posts dated in the future by default.

## Planned

- A homepage with a Tarot reading section and my links, alongside the blog
