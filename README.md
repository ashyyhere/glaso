# Glaso

Glaso turns a song and its album art into a glass music card. Find a track by title or artist, adjust tilt, turn, and rotation, and download a square PNG at 1080, 2160, or 3072 pixels.

The landing page opens with Starboy by The Weeknd. Its Japanese–Swiss layout carries through to the studio, with a moving type strip, scroll reveals, and an ashyyhere signature. The site respects the browser’s reduced-motion setting.

## Run locally

Install Node.js 22 or newer. There are no dependencies to install.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Search and album artwork require internet access.

## Test and build

```sh
npm test
npm run build
```

The editor and PNG export share one Canvas 2D renderer. Live results come from the US iTunes catalog, and covers come from Apple’s artwork CDN. Glaso requests higher-resolution artwork when available. Track cards link back to Apple Music. The player symbols are part of the visual composition.

## Deploy

Host the contents of `dist/` on any static host. For GitHub Pages, select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. The included workflow tests and deploys on pushes to `main` and can be dispatched manually.

Song metadata and artwork belong to their respective owners. The [Starboy showcase](https://music.apple.com/us/album/starboy/1440870373) uses the album cover displayed by Apple Music.
