# joeeeemamaa · dev portfolio

Terminal-style portfolio built with [Astro](https://astro.build), hosted free on GitHub Pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Add a project

Drop a Markdown file in `src/content/projects/`. The file name becomes the URL and the `ls` name.

```md
---
title: My Project
tagline: One line shown in the list.
category: games        # games | web | veilnet
stack: [Godot, GDScript]
repo: https://github.com/Joeeeemamaa/my-project
private: false         # true shows "source private" instead of the link
status: active         # active | done | prototype | school
featured: false        # true puts it on the home page
order: 50              # lower comes first
---

Longer write-up in Markdown.
```

## Deploy

The site is meant to live in a public repo named `Joeeeemamaa.github.io`.
Push to `main`, then in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
`.github/workflows/deploy.yml` builds and publishes on every push.
