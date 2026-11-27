<div align="center">
  <img src="docs/logo.png" width="76" height="76" alt="Glaso glass icon">
  <h1>Glaso</h1>
  <p>Turn any song into a glass music card.</p>
  <a href="https://glaso.ashyyhere.workers.dev/studio"><img alt="Open Studio" src="https://img.shields.io/badge/Open%20Studio-242626?style=for-the-badge"></a>
  <a href="https://glaso.ashyyhere.workers.dev/"><img alt="Visit Glaso" src="https://img.shields.io/badge/Visit%20Glaso-5C605E?style=for-the-badge"></a>
  <p><a href="#export-previews">Previews</a> · <a href="#studio-controls">Studio controls</a> · <a href="#local-development">Development</a> · <a href="#deployment">Deployment</a></p>
</div>

## Export previews

**Starboy / The Weeknd** · Exported from Studio and resized for this README.

| Album backdrop | Transparent PNG |
| :---: | :---: |
| <img src="docs/previews/starboy-background.jpg" width="350" alt="Starboy glass card with its album-colored backdrop"> | <img src="docs/previews/starboy-transparent.png" width="350" alt="Starboy glass card with transparent space around it"> |
| Background on | Background off |

On the [homepage](https://glaso.ashyyhere.workers.dev/), the Starboy card rotates as you scroll. The animation respects your reduced-motion preference.

## Studio controls

| Control | What it does |
| --- | --- |
| **Find a song** | Search by song or artist, then select a result to load its cover art. |
| **Tilt / Turn / Rotation** | Drag the card to tilt and turn it, or use the sliders to set each axis. **Reset angles** returns all three to zero. |
| **Background** | Keep the album-colored backdrop or turn it off for transparency. The preview checkerboard stays out of the PNG. |
| **PNG size** | Choose **1080 × 1080**, **2160 × 2160**, or **3072 × 3072**. |
| **Download PNG** | Save your card at the selected size with its current pose and background setting. |

## Local development

Use **Node.js 22 or newer**. Glaso runs without installing dependencies or setting up API keys.

```sh
npm run dev
```

Open [localhost:4173](http://127.0.0.1:4173). Song search and cover art need an internet connection.

| Command | Result |
| --- | --- |
| `npm test` | Checks perspective projection, catalog filtering, and the artwork fallback. |
| `npm run build` | Copies the static site to `dist/`. |

<details>
<summary>Project structure</summary>

| Path | What lives there |
| --- | --- |
| `public/index.html` and `public/home.js` | Homepage, Starboy showcase, and scroll-driven perspective |
| `public/studio.html` and `public/app.js` | Search, card controls, preview, and PNG export |
| `public/render.js` | Shared Canvas 2D renderer for the preview and export |
| `public/catalog.js` | US iTunes catalog search and Apple CDN artwork |
| `public/404.html` | Custom page for missing routes |
| `scripts/` | Local server, build script, and tests |
| `wrangler.jsonc` | Cloudflare deployment and route handling |

</details>

## Deployment

The live site runs on **Cloudflare Workers Static Assets**. Wrangler serves `public/`, routes `/studio` to the editor, and serves the custom 404 page for missing routes.

From an account with access to the Worker:

```sh
npx wrangler deploy
```

## Credits

Glaso by **ashyyhere**. Song metadata comes from the US iTunes catalog. Cover art belongs to its respective rights holders, including the featured [Starboy cover](https://music.apple.com/us/album/starboy/1440870373). The playback symbols are part of the card artwork.
