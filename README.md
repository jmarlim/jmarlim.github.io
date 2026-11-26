# jmarlim.github.io

Personal portfolio of **Jenil Mar Lim**, Data Analyst. Live at <https://jmarlim.github.io/>.

This is a plain static site: HTML, CSS and a little vanilla JavaScript. There is no build step and nothing to install, so GitHub Pages serves it exactly as it is.

## Structure

```
index.html          Home: hero, about, skills, portfolio
credentials.html    Education, certifications, awards
blog.html           Blog posts (with Facebook post embeds)
404.html            Not-found page (also redirects old Home.html / Blogs.html links)
assets/css/style.css
assets/js/main.js   Dark mode, mobile menu, portfolio filters, image lightbox
assets/img/         Optimized images
favicon.svg, robots.txt, sitemap.xml, .nojekyll
```

## Publish on GitHub Pages

1. Push these files to the root of the `jmarlim.github.io` repository (branch `main`).
2. On GitHub, open **Settings → Pages**, set **Source** to *Deploy from a branch*, then pick `main` and `/ (root)`.
3. The site goes live at `https://jmarlim.github.io/` within a minute or two.

The old Google Sites export in `DRAFT/` and `PUBLISHED/` is no longer used. You can delete those folders once you're happy with the new site.

## Common edits

- **Add a project:** in `index.html`, copy one `<article class="project">…</article>` block inside `<div class="projects">`.
  Set `data-tags` to any of `tableau`, `powerbi` or `award` so the filter buttons work. For several screenshots, separate the paths in `data-images` with `|`.
- **Add a certificate:** copy an `<article class="cert">` block in `credentials.html`.
- **Images:** put them in `assets/img/`. Aim for 1600 px wide or less, saved as JPG at about 80% quality.
- **Colors:** change the variables at the top of `assets/css/style.css` (navy and amber by default).
- After adding pages, add them to `sitemap.xml` too.

## Preview locally

```bash
python -m http.server 8000
# then open http://localhost:8000
```
