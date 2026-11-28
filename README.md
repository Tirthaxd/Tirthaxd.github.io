# Anindya Chanda Tirtha — Academic Portfolio

Source code for my academic website, hosted free on GitHub Pages at
**https://tirthaxd.github.io/**

Photonics & semiconductor researcher · B.Sc. in EEE, MIST · Prospective Ph.D. student in Optics & Photonics (Fall 2027).

---

## Publish / update the site

All files sit in one folder (no sub-folders), so uploading is a single drag-and-drop:

1. Open the repository **Tirthaxd/Tirthaxd.github.io** on GitHub → **Add file → Upload files**.
2. Unzip the download, open the folder, press **Ctrl+A** (Mac: **Cmd+A**) and drag all files into the browser.
3. Click **Commit changes**. Files with the same name are replaced.
4. **Settings → Pages**: Source *Deploy from a branch*, Branch `main`, folder `/ (root)`.
5. After 1–2 minutes open **https://tirthaxd.github.io/** (press Ctrl+F5 to bypass the browser cache).

Direct links: `#about`, `#cv`, `#publications`, `#certificates`, `#contact`.

---

## Updating content

Everything is plain HTML — no build step is needed for text changes.

| What to change | Where |
|---|---|
| Text on any page (CV entries, about, contact) | `index.html` |
| Project case-study pop-ups, certificate captions, chart data | `main.js` |
| Colours, glow, card style, animation look | `theme.css` (colour variables at the top) |
| Typewriter lines, ticker keywords, click effects | `fx.js` |
| Images / certificates | the `.webp` files (keep the same file name to replace one) |
| Downloadable CV | replace `Anindya_Chanda_Tirtha_CV.pdf` and `cv1.webp`–`cv3.webp` |

Edit a file directly on GitHub (pencil icon → *Commit changes*) and the live site updates in about a minute.

### Only if you add *new* Tailwind classes

The styles are pre-compiled into `style.css`. If you use a Tailwind class
that does not already appear anywhere in the site, rebuild the CSS (needs Node.js):

```bash
npm install
npm run build      # or: npm run watch  while editing
```

---

## Files

```
index.html          all five pages (About, CV, Publications & Projects, Certificates, Contact)
404.html            "page not found" page
style.css           compiled Tailwind CSS (generated - do not edit by hand)
theme.css           photonics/electronics visual theme (plain CSS, edit freely)
fx.js               animations: PCF lattice hero, circuit/laser background, click effects, scroll reveal
main.js             page switching, search, charts, lightbox, project data
chart.umd.js        Chart.js 4.4.1 (local copy)
*.webp              portrait, paper figures, certificates, CV page previews
Anindya_Chanda_Tirtha_CV.pdf
input.css           Tailwind source + custom styles
tailwind.config.js  theme colours and fonts
```

© Anindya Chanda Tirtha. All rights reserved.
