import { getStarboy, loadArtwork, starboy } from './catalog.js';
import { drawBackdrop, drawCard } from './render.js';

const canvas = document.getElementById('showcase');
const background = document.getElementById('showcase-backdrop');
const stage = canvas.parentElement;
const scene = document.getElementById('next');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const readout = ['x', 'y', 'z'].map(axis => document.getElementById('pose-' + axis));
const pose = [10, -17, -8];
let frame;

function updateScroll() {
  if (frame || motion.matches) return;
  frame = requestAnimationFrame(() => {
    const cardProgress = Math.min(1, Math.max(0, scrollY / Math.max(280, stage.offsetHeight * .95)));
    stage.style.setProperty('--card-slide', (cardProgress * 16) + '%');
    const angles = [-22, 38, 13].map(degrees => cardProgress * degrees);
    ['tilt', 'turn', 'roll'].forEach((axis, index) => {
      stage.style.setProperty('--card-' + axis, angles[index] + 'deg');
      readout[index].textContent = ['X', 'Y', 'Z'][index] + ' ' + angles[index].toFixed(1) + '\u00b0';
    });
    const bounds = scene.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)));
    scene.style.setProperty('--slide-forward', (progress * 32 - 13) + 'vw');
    scene.style.setProperty('--slide-back', (-progress * 32 - 3) + 'vw');
    frame = null;
  });
}

window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();

drawBackdrop(background, null);
drawCard(canvas, starboy, null, pose, { transparent: true });
const existing = await loadArtwork(starboy.art);
const track = existing ? starboy : await getStarboy().catch(() => starboy);
const artwork = existing || await loadArtwork(track.art);
drawBackdrop(background, artwork);
drawCard(canvas, track, artwork, pose, { transparent: true });
