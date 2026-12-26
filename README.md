# Numo

Site of Numo, product design studio: https://designwithnumo.com

Next.js 16 static export, published to GitHub Pages on every push to `main`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

- `app/content.ts`: all copy, also used by the metadata and structured data.
- `app/globals.css`: styles and the color rule (black, white, one coral accent).
- `scripts/prepare-images.mjs`: grades the photos and writes the AVIF and WebP files.
- `output/photos-2026/prompts.md`: prompts used to generate the photos.
