# Mighty

A plain static personal website (HTML/CSS/vanilla JS only) with a pixel-art, chill-blue theme. Light mode is the default (soft sky-paper background, deep slate ink), and a light/dark switch in the bottom corner restores the original navy theme. The site is bilingual: English is the default, and a compact **EN / FA** control switches to Persian without a page reload. Language and theme choices are saved independently in `localStorage`. No framework, no build step, no dependencies, no `package.json`. Designed to be pushed to GitHub and imported into Vercel.

## Who it's for

Right now me.

## Repository contents

- `index.html` — semantic HTML, bilingual text marked with `data-i18n` / `data-i18n-html`, translated accessibility attributes, meta/Open Graph/Twitter tags, skip link, sections ("rooms"), link buttons.
- `style.css` — light/dark pixel-art themes, quiet CSS-only pixel-space decorations in light mode, Vazirmatn `@font-face`, CSS logical properties, Persian typography/RTL refinements, mobile-first layout, `prefers-reduced-motion` support.
- `script.js` — centralized English/Persian dictionary, language toggle and persistence, pre-paint language restore support, word-by-word typewriter via `IntersectionObserver`, scroll-progress pixel heart, parallax starfield, save-point stars, optional Web Audio blip, sound toggle, music player.
- `favicon.svg` — inline-SVG pixel heart.
- `fonts/Vazirmatn-variable.woff2` — self-hosted Vazirmatn variable font (included).
- `fonts/OFL.txt` — SIL Open Font License for the font.
- `fonts/README.md` — font provenance/update notes.
- `vercel.json` — `cleanUrls` plus long-cache headers for fonts and static assets.
- `.gitignore` — OS/log/dependency files.
- `README.md` — this file.

## Languages (English / Persian)

English is the default language. The **EN / FA** button sits in the bottom corner opposite the theme switch and updates the page in place.

- The translation dictionary lives near the top of `script.js` under stable flat keys (`hero.heading`, `section.about`, etc.).
- Static copy uses `data-i18n` (plain text) or `data-i18n-html` (trusted dictionary HTML that needs `<bdi>` around Latin technical terms).
- Accessibility text uses `data-i18n-aria-label`, `data-i18n-title`, `data-i18n-alt`, and `data-i18n-placeholder`.
- The page title, meta description, Open Graph description/title, and Twitter description/title are updated when the language changes.
- The choice is stored under the `lang` key in `localStorage`; the theme uses its own `theme` key, so the two preferences never reset each other.
- A small inline script in `index.html` restores both preferences before first paint. For a saved Persian visit it also sets `lang="fa"`, `dir="rtl"`, and a short-lived no-flash guard while `script.js` applies the Persian copy.
- Switching languages does not reload the page, touch the music player, or reset sound/theme state.
- Persian text uses Vazirmatn (and a system Persian-capable fallback stack). Directional layout builds on the existing CSS logical properties; English names, URLs, domains, and acronyms are isolated with `bdi[dir="ltr"]` or `dir="ltr"` where needed. Decorative pixel art and avatars are never mirrored.
- The word-reveal system splits only on whitespace, so Persian letter joining and ZWNJ (نیم‌فاصله) stay intact. Already-revealed sections update in place; unrevealed sections receive the new language before their reveal runs.

## The font

The official Vazirmatn variable font is included at `fonts/Vazirmatn-variable.woff2` (about 109 KB) so a fresh clone and the Vercel deployment render Persian correctly. It is distributed under the SIL Open Font License; see `fonts/OFL.txt`.

To update it, download `fonts/webfonts/Vazirmatn[wght].woff2` from the official repository and replace the file, keeping the same filename:

https://github.com/rastikerdar/vazirmatn

## How to push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: MightArm personal site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## How to deploy on Vercel

1. Go to https://vercel.com and add a new project.
2. Choose "Import Git Repository" and select this repo.
3. Framework Preset: **Other** (do not pick a framework).
4. Build Command: leave empty / no build command.
5. Output Directory: leave as the root (or `.`).
6. Deploy.

Vercel serves the static files directly. `vercel.json` handles clean URLs and long cache headers for `/fonts` and static assets.

## Performance and accessibility

- The HTML, CSS, and JS together are roughly 80 KB uncompressed. The self-hosted font is about 109 KB, and the local avatar is the largest asset.
- No framework or CDN runtime dependencies; the font, icons, and images are self-hosted. The optional music player streams its tracks from the project's GitHub raw URLs.
- Semantic HTML, skip link, good heading order (`h1` → `h2`s), full keyboard navigation, visible focus states, and translated accessible names.
- Mobile first, tested from 320 px up in both languages.
- Respects `prefers-reduced-motion`: text shows immediately, parallax and animations disabled.
- Language and theme toggles are keyboard-accessible and keep their own persisted preferences.

## Music Credits

The music featured on this website belongs to its respective creators. All tracks are sourced from OpenGameArt.org.

| Track | Original Source |
|---|---|
| Nao e Undertale | [It's not Undertale](https://opengameart.org/content/its-not-undertale) |
| Blueberries | [Blueberries](https://opengameart.org/content/blueberries) |
| 8 Bit Memory | [8-bit Summer Memory](https://opengameart.org/content/8-bit-summer-memory) |

Special thanks to the artists who made these tracks available.

## License

Site code: MIT. Font: SIL Open Font License (see `fonts/OFL.txt`).
