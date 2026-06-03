# Opulenza Reserve — Static HTML/CSS/JS + Bootstrap 5

A faithful conversion of the original React + Tailwind project into a plain
**HTML / CSS / JavaScript + Bootstrap 5** static site.

Same colors, fonts, animations, structure and look & feel.

## Quick Start

Open `index.html` directly in a browser, **or** serve the folder with any
static server:

```bash
# from inside this folder
python3 -m http.server 8000
# then open http://localhost:8000
```

Hosting: drop the entire folder on Netlify, Vercel, GitHub Pages,
any web host, or open from disk — there is no build step.

## Pages

| File                          | Purpose                              |
|-------------------------------|--------------------------------------|
| `index.html`                  | Landing — hero, tenets, atmosphere, threshold modal |
| `lobby.html`                  | Members lobby — dispatches, quick access |
| `communities.html`            | Communities index (4 circles)        |
| `communities-cigar.html`      | Cigar Society community page         |
| `communities-horology.html`   | Horology Circle community page       |
| `communities-whiskey.html`    | Whiskey Reserve community page       |
| `communities-yacht.html`      | Yacht Coterie community page         |
| `auctions.html`               | Auction room — lot list              |
| `auction-lot.html?id=…`       | Lot detail with live bidding terminal |
| `experiences.html`            | Curated experiences                   |
| `trade.html`                  | Private Exchange landing              |
| `trade-category.html?c=…`     | 7-step asset-listing wizard           |
| `concierge.html`              | Concierge desk + service grid         |
| `vault.html`                  | Legacy vault drawers                  |
| `profile.html`                | Member of record                      |
| `invitations.html`            | Invitations inbox                     |

`?c=` values: `cigars`, `whiskey`, `watches`, `yachts`.
`?id=` values: `patek-2499`, `macallan-1926`, `northern-sloop-78`, `cohiba-behike`.

## Stack

- **Bootstrap 5.3.3** via CDN (grid + utilities only — visual identity is custom)
- **Google Fonts**: Playfair Display, Cormorant Garamond, Inter
- **Vanilla JS** — no build tools, no bundlers, no framework
- All custom tokens live in `assets/css/style.css` (ported from `src/styles.css`)
- Auction bidding simulation + Trade wizard logic in `assets/js/main.js`

## Folder Layout

```
opulenza-static/
├── index.html
├── lobby.html
├── … (16 pages total)
└── assets/
    ├── css/style.css       ← all design tokens + components
    ├── js/main.js          ← lots data, bidding, wizard, modal
    └── images/             ← all hero/community imagery
```

## Notes on fidelity

- Color palette uses the original `oklch()` values — identical to the React
  version. Any browser that supports oklch (all evergreen browsers) renders
  the same gold, obsidian, emerald, burgundy, sapphire tones.
- Glass / glow-border / shimmer-text / smoke / particles animations are all
  ported one-to-one from `src/styles.css`.
- Tailwind classes like `glass`, `glass-gold`, `glow-border`, `gold-divider`,
  `text-gold-gradient`, `shimmer-text`, `eyebrow` are kept as identical class
  names in `style.css` so the markup stays expressive.
- Bootstrap's grid / spacing utilities replace Tailwind's responsive utilities.
