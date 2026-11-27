const API = 'https://itunes.apple.com/';
let sequence = 0;

export const starboy = {
  id: 1440870375,
  title: 'Starboy',
  artist: 'The Weeknd',
  duration: 230453,
  link: 'https://music.apple.com/us/song/1440870375',
  art: 'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b5/92/bb/b592bb72-52e3-e756-9b26-9f56d08f47ab/16UMGIM67864.rgb.jpg/1000x1000bb.jpg',
};

function catalog(endpoint, parameters) {
  return new Promise((resolve, reject) => {
    const callback = 'glasoCatalog' + ++sequence;
    const script = document.createElement('script');
    const url = new URL(endpoint, API);
    url.search = new URLSearchParams({ country: 'US', ...parameters, callback });
    script.src = url.href;
    const finish = (error, data) => {
      clearTimeout(timeout);
      delete window[callback];
      script.remove();
      if (error) reject(error);
      else resolve(data?.results ?? []);
    };
    window[callback] = data => finish(null, data);
    script.onerror = () => finish(new Error('Catalog connection failed'));
    const timeout = setTimeout(() => finish(new Error('Catalog request timed out')), 8000);
    document.head.append(script);
  });
}

function normalize(row) {
  return {
    id: row.trackId,
    title: row.trackName,
    artist: row.artistName,
    duration: row.trackTimeMillis || 0,
    link: row.trackViewUrl,
    art: row.artworkUrl100,
  };
}

export async function searchSongs(query) {
  const rows = await catalog('search', { term: query, media: 'music', entity: 'song', limit: '10' });
  return rows.filter(row => row.kind === 'song' && row.trackName && row.artistName).map(normalize);
}

export async function getStarboy() {
  const rows = await catalog('lookup', { id: String(starboy.id), entity: 'song' });
  return { ...normalize(rows.find(row => row.trackId === starboy.id) ?? {}), ...starboy,
    art: rows.find(row => row.trackId === starboy.id)?.artworkUrl100 || starboy.art };
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.src = url;
    image.decode().then(() => resolve(image), reject);
  });
}

export async function loadArtwork(path) {
  if (!path) return null;
  const large = path.replace(/\/\d+x\d+bb\.(jpg|png)(?=\?|$)/, '/1000x1000bb.$1');
  try {
    return await loadImage(large);
  } catch {
    return large === path ? null : loadImage(path).catch(() => null);
  }
}
