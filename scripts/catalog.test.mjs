import assert from 'node:assert/strict';
import test from 'node:test';
import { loadArtwork, searchSongs } from '../public/catalog.js';

test('search encodes the query and returns only song metadata', async () => {
  globalThis.window = {};
  let removed = false;
  globalThis.document = {
    createElement: () => ({ remove: () => { removed = true; } }),
    head: {
      append(script) {
        const url = new URL(script.src);
        assert.equal(url.hostname, 'itunes.apple.com');
        assert.equal(url.searchParams.get('term'), 'AC/DC & friends');
        assert.equal(url.searchParams.get('entity'), 'song');
        queueMicrotask(() => window[url.searchParams.get('callback')]({ results: [
          { kind: 'song', trackId: 1, trackName: 'Test title', artistName: 'Test artist', trackTimeMillis: 59000 },
          { kind: 'album', trackName: 'Ignore this', artistName: 'Other artist' },
        ] }));
      },
    },
  };
  const results = await searchSongs('AC/DC & friends');
  assert.equal(results.length, 1);
  assert.equal(results[0].title, 'Test title');
  assert.equal(results[0].duration, 59000);
  assert.equal(removed, true);
  assert.deepEqual(Object.keys(window), []);
});

test('artwork retries the catalog size if higher resolution is unavailable', async () => {
  const attempts = [];
  globalThis.Image = class {
    async decode() {
      assert.equal(this.crossOrigin, 'anonymous');
      attempts.push(this.src);
      if (this.src.includes('1000x1000')) throw new Error('Unavailable');
    }
  };
  const image = await loadArtwork('https://is1-ssl.mzstatic.com/image/100x100bb.jpg');
  assert.equal(image.src, attempts[1]);
  assert.deepEqual(attempts.map(url => new URL(url).pathname), [
    '/image/1000x1000bb.jpg',
    '/image/100x100bb.jpg',
  ]);
});
