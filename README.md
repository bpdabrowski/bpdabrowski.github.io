# Personal site

Brendyn Dabrowski's site, live at <https://bpdabrowski.github.io/>.

Three static pages: `index.html` (home), `about/index.html` and `resume/index.html`. They share `css/styles.css`, which has the screen and print styles. No build step and no JavaScript. GitHub Pages publishes the `main` branch.

## Regenerate the PDF

The downloadable PDF is printed from the resume page. After changing the content, run this from the repo folder:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --virtual-time-budget=10000 --print-to-pdf="$PWD/Brendyn-Dabrowski-Resume.pdf" "file://$PWD/resume/index.html"
```

Check that it still fits on one page.

`resume.html` only redirects to the resume page, so older links keep working.

The `resume-site/` folder forwards links from the old address, `bpdabrowski.github.io/resume-site/`.
