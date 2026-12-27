# Portfolio

Source for [amhrahat.github.io/portfolio](https://amhrahat.github.io/portfolio/).

Plain HTML, CSS and a little JavaScript. There is no build step: GitHub Pages serves the `main` branch as it is. To preview a change, open `index.html` in a browser.

## Files

| File | What it is |
| --- | --- |
| `index.html` | All the content, including the project diagrams (inline SVG) |
| `style.css` | Styles. Colours are the variables at the top |
| `script.js` | Theme switch and the copy-email button. The page works without it |
| `assets/` | Photo, icons, font, and `og.jpg`, the image shown when the link is shared |
| `cv.tex` | Resume source |
| `Abdullah_Rahat_Resume.pdf` | Resume linked from the site |
| `Abdullah_Rahat_Rsume_SWE.pdf` | Same resume under its old name, so links already shared still open |

After changing `style.css` or `script.js`, raise the number in their links in `index.html` (`style.css?v=2`). Browsers keep the old file for up to 10 minutes otherwise, and returning visitors see the new page with the old styling.

## Updating the resume

1. Edit `cv.tex` and compile it with Overleaf, TeX Live or `tectonic cv.tex`.
2. Replace both PDF files with the result.
3. Make the same change in `index.html`, and update the month in the footer.

## Design notes

- **Colour.** Taken from the portrait. Leaf green marks links and actions in light mode, and the yellow of the kurta does the same in dark mode. Everything else is a green-tinted neutral.
- **Type.** Schibsted Grotesk throughout, served from `assets/` so the page makes no third-party requests. It is under the SIL Open Font License.
- **Diagrams.** Each one shows how the project's code runs. If the code changes, change the diagram.
- **Copy.** Say what was built and what it does. Only include numbers that a linked source backs up.
