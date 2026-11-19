# LM-SCM 2027 website

Static site for the LM-SCM 2027 congress, hosted by the Department of Industrial Engineering, Istanbul University-Cerrahpaşa. Plain HTML and CSS, no build step.

## Structure

- `index.html`, `call-for-papers.html`, `dates.html`, `committees.html`, `submission.html`, `registration.html`, `venue.html`, `contact.html`: one file per page.
- `assets/css/style.css`: all styling. Colours are defined at the top under `:root`.
- `assets/js/site.js`: the header menu and footer, shared by every page. Edit the `NAV` list there to change the menu.

## Editing

Items that are not decided yet are marked with `<span class="tba">To be announced</span>`. Search the project for `tba` to find them all, and replace each with the real information once it is known.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Push these files to the `main` branch of a repository named `lmscm2027.github.io` owned by a GitHub account or organization named `lmscm2027`. The site is then served at https://lmscm2027.github.io.
