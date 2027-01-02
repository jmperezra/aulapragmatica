# Aula Pragmática

Static site, with no database or build step. Every push to `main` publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

| To change | Edit |
| --- | --- |
| Home photos | `index.html` + `images/home` |
| Posts | `content/posts/*.md` + `content/index.js` |
| Projects | `content/projects/*.md` + `content/index.js` |
| Awards | `content/awards.js` |
| Talks | `content/talks.js` + `images/talks` |
| Press | `content/news.js` |
| About | `content/about.md` |
| Privacy policy | `content/privacy.md` |
| Site name, menu, license, social links | `js/config.js` |
| Colors | `css/theme.css` |
| Page titles and intros | `*.html` |

Image paths always start from the root of the site: `images/posts/photo.jpg`.

## Preview on your computer

Markdown files only load from a web server. In this folder, run:

    python3 -m http.server 8000

Then open http://localhost:8000
