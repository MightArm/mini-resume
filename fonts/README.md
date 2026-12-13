# fonts/

This directory contains the self-hosted Vazirmatn variable font used by the site.

- `Vazirmatn-variable.woff2` — official variable web font, weight range 100–900.
- `OFL.txt` — SIL Open Font License for the font.

The font is committed so a fresh clone and the Vercel deployment render Latin and Persian text correctly. `style.css` references it through `@font-face` with `font-display: swap` and a system-font fallback stack.

## Updating the font

Download the official variable web font from the Vazirmatn repository:

https://github.com/rastikerdar/vazirmatn

The web font file is located at:

`fonts/webfonts/Vazirmatn[wght].woff2`

Direct raw URL:

https://raw.githubusercontent.com/rastikerdar/vazirmatn/master/fonts/webfonts/Vazirmatn%5Bwght%5D.woff2

Replace `Vazirmatn-variable.woff2` with that file, keeping the same name. Keep `OFL.txt` alongside it.
