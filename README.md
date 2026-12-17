# tianhaooooo.github.io

Personal homepage of Tianhao Wu, built with Jekyll and served by GitHub Pages.

## Updating content

All homepage content lives in `_data/` — edit these files (on GitHub or locally):

| File | What it controls |
| --- | --- |
| `_data/profile.yml` | Name, photo, bio, research interests, quote, links |
| `_data/news.yml` | News list (newest first; `tag`: award / paper / milestone) |
| `_data/publications.yml` | Papers and patents (optional thumbnail `image` and `links`) |
| `_data/experience.yml` | Education, teaching, awards |

Publication thumbnails go in `images/` (for example `images/pubs/vibrun.png`), then set
`image: "/images/pubs/vibrun.png"` on that entry.

## Local preview

```bash
bundle install              # once
bundle exec jekyll serve    # then open http://localhost:4000
```

## Layout

- `index.html` – homepage sections
- `_layouts/default.html` – page shell (nav, footer)
- `_includes/pub.html` – one publication card
- `assets/css/style.css`, `assets/js/main.js` – styles and small scripts
