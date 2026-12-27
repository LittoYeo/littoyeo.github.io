# Images to make

Put the finished files in this folder. Delete this note once they're all added.

| Image | Suggested filename | Dimensions | Format | Notes |
|---|---|---|---|---|
| Favicon | `favicon.svg` | Square, e.g. 512×512 artboard | SVG | Displays as small as 16×16, so keep it very simple |
| Apple touch icon | `apple-touch-icon.png` | 180×180 | PNG | Solid background, no transparency or rounded corners (iOS rounds them). Leave about 20px of padding around the mark |
| Header logo | `logo.svg`, or reuse `favicon.svg` | Square, shown at about 24×24 | SVG | Needs to be readable on both white and dark grey (`#181818`) |
| Link preview image | `preview.png` | 1200×630 | PNG or JPG | Keep text and the mark near the centre, as some apps crop the edges. Aim for under 300 KB |

If SVG isn't possible, make the mark as a 512×512 transparent PNG, to be resized to 48×48 for the favicon and header logo.

Design the square mark first, then reuse it in the touch icon and preview image.

## Tarot cards

Put these in a `tarot` folder inside this one (`assets/tarot/`). There are 79 images: 78 card fronts and one shared back.

| Image | Suggested filename | Dimensions | Format | Notes |
|---|---|---|---|---|
| Card fronts (78) | Card name in lowercase with hyphens, e.g. `the-fool.webp`, `ace-of-wands.webp` | 700×1200, portrait | WebP for detailed art, SVG for simple line art | Card names are listed in `_data/tarot_cards.yml` |
| Card back | `back.webp` | 700×1200, portrait | Same as the fronts | Should look the same upside down, so it doesn't give away a reversed card |

- **File size:** aim for under 100 KB each, so a ten-card reading loads quickly on phones.
- **Edges:** fill the whole rectangle with square corners, as the site rounds them. Keep important details at least 60px from the edges.
- **Reversed and sideways cards:** no extra versions needed, as the site can rotate the same image.
- **Names:** leave them off the art, or treat them as decoration. Cards are only 64–75px wide on most phones in the Celtic Cross, so the site shows the name as text.
- **Detail:** use simple, bold shapes, as fine detail disappears at that size.
- **Overlap:** in the Celtic Cross and Crossed three-card, the second card covers the middle of the first.

Start with the back and two or three fronts to see how they look on the site. The site doesn't show card images yet, so it needs a small update first, including giving every card the same proportions (7:12).
