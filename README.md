# 英伦十记 · British Chronicles

A quiet, book-like web edition of *英伦十记* (*Ten Essays on Britain*) and its postscript *不列颠之梦* (*A Dream of Britannia*) — tracing ten years across Great Britain from Oxford to the Scottish Highlands.

- **Live Site:** https://saturnvoyage.github.io/british-chronicles/
- **Author:** Hilda Xiao (Originally published on WeChat: 兔博之土星漫游)
- **License:** [CC BY-NC-ND 4.0](./LICENSE) (Text & Artwork — No Modifications) · MIT License (Source Code)
- **Last Updated:** 15 Dec 2026

---

## Copyright & License

© 2026 Hilda Xiao. Originally published on WeChat Official Account「兔博之土星漫游」.  
All literary text and map artwork are licensed under [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)](https://creativecommons.org/licenses/by-nc-nd/4.0/) — sharing with attribution is permitted for non-commercial purposes; modifications and derivative works are not allowed.  
Reader source code is licensed under the MIT License. See [`LICENSE`](./LICENSE) for details.

---

## Overview

- **Chronological & Geographical Arc:** Eleven essays arranged in chronological order from south to north—Oxford, Shropshire, Birmingham & Manchester, Cambridge, London, Durham, Newcastle, Edinburgh & Glasgow, the Scottish Highlands, and the postscript.
- **Interactive Copperplate & Ink-Wash Map:** A static Great Britain plate (`public/map-gb.webp`) paired with a transparent SVG overlay for regional ink-wash hover states, vermilion anchors, and a northward journey trace.
- **Book Typography:** Mixed Chinese/Latin serif typesetting (`Noto Serif SC` & `EB Garamond`), drop caps, aligned bilingual poetry stanzas, classical end-of-chapter fleurons, paper/ink theme switching, and quiet auto-fading navigation.

---

## Project Structure

```text
british-chronicles/
├── content/                      # 11 proofread Markdown essays (01–11)
├── public/
│   ├── map-gb.webp               # Great Britain copperplate & ink-wash plate
│   ├── og-cover.png              # Open Graph share card (1200×630)
│   └── favicon.svg               # Vermilion seal favicon
├── src/
│   ├── components/
│   │   ├── CoverMap.js           # Map plate & transparent SVG region overlay
│   │   └── Reader.js             # Essay renderer, drop caps, ornaments, navigation
│   ├── data/
│   │   ├── chapters.js           # Chapter metadata & Markdown imports
│   │   └── regions.js            # Normalized SVG hitboxes & journey path
│   ├── styles/
│   │   ├── theme.css             # Paper/ink tokens & base reset
│   │   ├── cover.css             # Title page & map spread layout
│   │   └── reader.css            # Reading column, sidebar, drawer & typography
│   └── main.js                   # Hash routing, preferences & theme-color sync
├── .github/workflows/deploy.yml  # GitHub Pages auto-deployment
├── index.html
├── vite.config.js
├── LICENSE
└── README.md
```

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

