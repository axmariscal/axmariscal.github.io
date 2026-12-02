# Alejandro Mariscal | Portfolio

Source for [axmariscal.com](https://axmariscal.com), a hand-coded portfolio for a Web & GTM engineer.

## Stack
- Plain HTML, CSS, and JavaScript (no build step)
- Hosted on GitHub Pages, custom domain via `CNAME`
- Remix Icon (CDN) and Roboto (Google Fonts)

## Structure
- `index.html`: home page (hero, about, tools, impact, projects, experience, contact)
- `asi.html`, `per.html`, `bloom.html`: project case studies
- `style.css`: all styling; the dark theme with a restrained rose accent is the default and the light theme is the base
- `script.js`: theme toggle, mobile menu, clock, scroll effects, analytics click events
- `404.html`, `sitemap.xml`, `robots.txt`: site basics
- `assets/`: images, icons, manifest, and the downloadable resume PDF

## Analytics
Click events (resume download, email, LinkedIn, GitHub, case studies, live sites) are pushed to `window.dataLayer`
with the event name `portfolio_click`. Add a Google Tag Manager container snippet to the `<head>` marked in each page to start collecting them.

## Run locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.
