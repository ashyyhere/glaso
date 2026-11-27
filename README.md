<p><img src="docs/logo.png" width="72" height="72" alt="Glaso glass icon"></p>

# Glaso

Glaso turns a song and its album artwork into a glass music card. Search the music catalog, tilt the card in 3D, and export a square PNG with the album-colored backdrop or with transparency.

[Visit Glaso](https://glaso.ashyyhere.workers.dev/) · [Open Studio](https://glaso.ashyyhere.workers.dev/studio)

## Export previews

Both examples were exported from Studio using **Starboy** by **The Weeknd**. The preview files are resized for this README.

| Background on | Background off |
| --- | --- |
| <img src="docs/previews/starboy-background.jpg" width="340" alt="Starboy glass card with the album-colored backdrop"> | <img src="docs/previews/starboy-transparent.png" width="340" alt="Starboy glass card with transparent space around it"> |

The [homepage](https://glaso.ashyyhere.workers.dev/) also has a Starboy showcase that changes perspective as you scroll. Its motion follows the browser's reduced-motion preference.

## Make a card

1. Open [Studio](https://glaso.ashyyhere.workers.dev/studio) and search for a song or artist. Select a result to load its artwork automatically.
2. Drag the preview to tilt or turn it. The **Tilt**, **Turn**, and **Rotation** controls let you set each axis independently. **Reset angles** returns all three to zero.
3. Leave **Background** on to keep the album-colored backdrop, or switch it off for a transparent export. The checkerboard in Studio shows transparency and does not appear in the PNG.
4. Choose **1080 × 1080**, **2160 × 2160**, or **3072 × 3072** and select **Download PNG**.

## Run locally

Use Node.js 22 or newer. No package installation or API key is required.

```sh
npm run dev
```

Open [localhost:4173](http://127.0.0.1:4173). Live search and artwork loading need an internet connection.

```sh
npm test
npm run build
```

The tests cover perspective projection, catalog filtering, and the artwork fallback. The build copies the static site to `dist/`.

## Project structure

| Path | What it does |
| --- | --- |
| `public/index.html`, `public/home.js` | Homepage, Starboy showcase, and scroll-driven perspective |
| `public/studio.html`, `public/app.js` | Song search UI, card controls, preview, and PNG downloads |
| `public/render.js` | Shared Canvas 2D renderer for glass, artwork, perspective, and export |
| `public/catalog.js` | Search against the US iTunes catalog and load artwork from Apple's CDN |
| `public/404.html` | Custom page for missing routes |
| `scripts/` | Local server, build script, and tests |
| `wrangler.jsonc` | Cloudflare Workers static assets and route handling |

Glaso renders the card in the browser. The player symbols are visual elements on the exported card. Song results link to Apple Music.

## Deployment

The live project runs on **Cloudflare Workers Static Assets**. Wrangler serves `public/`, exposes Studio at `/studio`, and uses the custom 404 page for missing routes.

From an account with access to the Worker:

```sh
npx wrangler deploy
```

## Credits

Glaso by **ashyyhere**. Song metadata and cover art belong to their respective rights holders. The featured cover is from [Starboy on Apple Music](https://music.apple.com/us/album/starboy/1440870373).
