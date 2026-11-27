import { getStarboy, loadArtwork, starboy } from './catalog.js';
import { drawCard } from './render.js';

const canvas = document.getElementById('showcase');
const scene = document.getElementById('next');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pose = [10, -17, -8];
let frame;

function updateScroll() {
  if (frame || motion.matches) return;
  frame = requestAnimationFrame(() => {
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

drawCard(canvas, starboy, null, pose);
const existing = await loadArtwork(starboy.art);
const track = existing ? starboy : await getStarboy().catch(() => starboy);
const artwork = existing || await loadArtwork(track.art);
drawCard(canvas, track, artwork, pose);
