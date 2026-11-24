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

The repository is https://github.com/lmscm2027/lmscm2027.github.io. GitHub Pages deploys from the `main` branch (root folder), so every push to `main` updates the live site within a minute or two:

https://lmscm2027.github.io/

## Congress information workbook

`content/LM-SCM-2027-info.xlsx` holds the congress details (dates, committees, fees, speakers and so on) as tables to fill in. It is listed in `.gitignore`, so it is not published. The pages are updated from it by hand: fill in the yellow cells, then copy the values into the matching pages. Grey rows are format examples and are not real data.
