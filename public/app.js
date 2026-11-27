import { getStarboy, loadArtwork, searchSongs, starboy } from './catalog.js';
import { drawCard } from './render.js';

const find = id => document.getElementById(id);
const preview = find('preview');
const query = find('query');
const results = find('results');
const searchStatus = find('search-status');
const exportStatus = find('export-status');
const exportButton = find('export');
const backgroundToggle = find('background');
let transparent = false;
const sliders = ['tilt-x', 'tilt-y', 'spin'].map(find);
let selection = { track: starboy, artwork: null };
let selectionVersion = 0;
let clearingSearch;
let searchVersion = 0;
let renderFrame;
let exporting = false;
let loadingArtwork = true;

function angles() {
  return sliders.map(slider => Number(slider.value));
}

function renderPreview() {
  cancelAnimationFrame(renderFrame);
  renderFrame = requestAnimationFrame(() => drawCard(preview, selection.track, selection.artwork, angles(), { transparent }));
}

function updateAngles() {
  sliders.forEach(slider => {
    find(slider.id + '-value').value = slider.value + '°';
    slider.setAttribute('aria-valuetext', slider.value + ' degrees');
  });
  renderPreview();
}

function updateSelection(track, artwork) {
  selection = { track, artwork };
  find('current-song').textContent = track.title + ' / ' + track.artist;
  preview.setAttribute('aria-label', 'Glass card for ' + track.title + ' by ' + track.artist);
  const link = find('track-link');
  link.hidden = !track.link;
  if (track.link) link.href = track.link;
  renderPreview();
}

function updateExportButton() {
  exportButton.disabled = loadingArtwork || exporting;
}

async function selectSong(track) {
  const version = ++selectionVersion;
  loadingArtwork = true;
  updateExportButton();
  updateSelection(track, null);
  exportStatus.textContent = 'Loading artwork…';
  const artwork = await loadArtwork(track.art);
  if (version !== selectionVersion) return;
  updateSelection(track, artwork);
  exportStatus.textContent = artwork ? '' : 'Artwork unavailable. You can download with the placeholder.';
  loadingArtwork = false;
  updateExportButton();
}

function showResults(tracks) {
  const fragment = document.createDocumentFragment();
  for (const track of tracks) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'result';
    const image = document.createElement('img');
    image.alt = '';
    image.loading = 'lazy';
    if (track.art) image.src = track.art;
    const copy = document.createElement('span');
    const title = document.createElement('strong');
    title.textContent = track.title;
    const artist = document.createElement('small');
    artist.textContent = track.artist;
    copy.append(title, artist);
    button.append(image, copy);
    button.addEventListener('click', () => {
      ++searchVersion;
      clearTimeout(clearingSearch);
      query.value = track.title;
      query.focus({ preventScroll: true });
      results.replaceChildren();
      searchStatus.textContent = 'Selected ' + track.title + ' by ' + track.artist + '.';
      selectSong(track);
    });
    item.append(button);
    fragment.append(item);
  }
  results.replaceChildren(fragment);
}

function scheduleSearch(delay) {
  clearTimeout(clearingSearch);
  const version = ++searchVersion;
  const term = query.value.trim();
  results.replaceChildren();
  searchStatus.textContent = term.length === 1 ? 'Enter at least two characters.' : '';
  if (term.length < 2) return;
  clearingSearch = setTimeout(async () => {
    searchStatus.textContent = 'Searching…';
    try {
      const tracks = await searchSongs(term);
      if (version !== searchVersion) return;
      showResults(tracks);
      searchStatus.textContent = tracks.length ? tracks.length + ' results' : 'No songs found. Try a title and artist.';
    } catch {
      if (version !== searchVersion) return;
      searchStatus.textContent = 'Search is unavailable. Please try again.';
    }
  }, delay);
}

query.addEventListener('input', () => scheduleSearch(450));
find('search-form').addEventListener('submit', event => {
  event.preventDefault();
  scheduleSearch(0);
});
sliders.forEach(slider => slider.addEventListener('input', updateAngles));
find('reset').addEventListener('click', () => {
  sliders.forEach(slider => { slider.value = 0; });
  updateAngles();
});

backgroundToggle.addEventListener('click', () => {
  transparent = !transparent;
  backgroundToggle.setAttribute('aria-checked', String(!transparent));
  backgroundToggle.textContent = transparent ? 'Off' : 'On';
  preview.classList.toggle('transparent', transparent);
  renderPreview();
});

let drag;
preview.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, pose: angles() };
  preview.setPointerCapture(event.pointerId);
});

preview.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const sensitivity = 90 / preview.clientWidth;
  const next = [
    drag.pose[0] - (event.clientY - drag.y) * sensitivity,
    drag.pose[1] + (event.clientX - drag.x) * sensitivity,
  ];
  next.forEach((value, index) => { sliders[index].value = Math.round(value); });
  updateAngles();
});

preview.addEventListener('lostpointercapture', () => { drag = null; });

exportButton.addEventListener('click', async () => {
  if (loadingArtwork || exporting) return;
  exporting = true;
  updateExportButton();
  exportStatus.textContent = 'Rendering PNG…';
  const { track, artwork } = selection;
  const pose = angles();
  const options = { transparent };
  const dimension = Number(find('format').value);
  try {
    // Yield a frame so the status paints before rendering at full resolution.
    await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = dimension;
    drawCard(canvas, track, artwork, pose, options);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('PNG encoding failed');
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = track.title.normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60);
    link.href = url;
    link.download = (slug || 'music-card') + '-glaso.png';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    exportStatus.textContent = 'PNG ready · ' + dimension + ' × ' + dimension;
  } catch {
    exportStatus.textContent = 'Could not export the PNG. Try a smaller size.';
  } finally {
    exporting = false;
    updateExportButton();
  }
});

updateExportButton();
updateAngles();
const track = starboy;
const localArt = await loadArtwork(track.art);
const resolvedTrack = localArt ? track : await getStarboy().catch(() => track);
const artwork = localArt || await loadArtwork(resolvedTrack.art);
if (!selectionVersion) {
  updateSelection(resolvedTrack, artwork);
  loadingArtwork = false;
  updateExportButton();
}
