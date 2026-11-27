const SIZE = 840;
const WIDTH = 410;
const HEIGHT = 536;
const INSET = 18;
const PANEL_WIDTH = WIDTH + INSET * 2;
const PANEL_HEIGHT = HEIGHT + INSET * 2;

function rounded(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

function cover(ctx, image, x, y, width, height) {
  const factor = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const w = image.naturalWidth * factor;
  const h = image.naturalHeight * factor;
  ctx.drawImage(image, x + (width - w) / 2, y + (height - h) / 2, w, h);
}

function light(ctx, x, y, radius, color) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
  glow.addColorStop(0, color);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function backdrop(ctx, art, scale) {
  ctx.fillStyle = '#230e17';
  ctx.fillRect(0, 0, SIZE, SIZE);
  if (art) {
    ctx.save();
    ctx.globalAlpha = .86;
    ctx.filter = `blur(${70 * scale}px) saturate(1.25)`;
    cover(ctx, art, -150, -150, 1140, 1140);
    ctx.restore();
  }
  light(ctx, 120, 160, 650, '#f66a4249');
  light(ctx, 705, 698, 570, '#6043ae74');
  const shade = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  shade.addColorStop(0, '#160b1600');
  shade.addColorStop(.67, '#12091629');
  shade.addColorStop(1, '#100a14ba');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, SIZE, SIZE);
}

function fitText(ctx, text, x, y, width) {
  if (ctx.measureText(text).width <= width) {
    ctx.fillText(text, x, y);
    return;
  }
  const chars = Array.from(text);
  while (chars.length && ctx.measureText(chars.join('') + '…').width > width) chars.pop();
  ctx.fillText(chars.join('') + '…', x, y);
}

function glyph(ctx, x, y, type) {
  ctx.save();
  ctx.translate(x, y);
  if (type === 'back') ctx.scale(-1, 1);
  if (type === 'play') {
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = '#292231';
  } else {
    ctx.fillRect(8, -8, 3, 16);
  }
  ctx.beginPath();
  ctx.moveTo(type === 'play' ? -5 : -8, -8);
  ctx.lineTo(type === 'play' ? 9 : 7, 0);
  ctx.lineTo(type === 'play' ? -5 : -8, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function clock(milliseconds) {
  const seconds = Math.floor(milliseconds / 1000);
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

function panel(track, art, scale) {
  const surface = document.createElement('canvas');
  surface.width = Math.ceil(PANEL_WIDTH * scale);
  surface.height = Math.ceil(PANEL_HEIGHT * scale);
  const ctx = surface.getContext('2d');
  ctx.scale(surface.width / PANEL_WIDTH, surface.height / PANEL_HEIGHT);
  ctx.translate(INSET, INSET);
  ctx.save();
  rounded(ctx, 0, 0, WIDTH, HEIGHT, 41);
  ctx.clip();
  ctx.fillStyle = '#201725a8';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  if (art) {
    ctx.globalAlpha = .48;
    ctx.filter = `blur(${35 * scale}px) saturate(1.4)`;
    cover(ctx, art, -110, -85, WIDTH + 220, HEIGHT + 190);
    ctx.filter = 'none';
    ctx.globalAlpha = 1;
  }
  const glass = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  glass.addColorStop(0, '#ffffff85');
  glass.addColorStop(.26, '#fff8f42b');
  glass.addColorStop(.63, '#1f16243c');
  glass.addColorStop(1, '#0c091664');
  ctx.fillStyle = glass;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  const reflection = ctx.createRadialGradient(9, 10, 2, 18, 18, 320);
  reflection.addColorStop(0, '#ffffff70');
  reflection.addColorStop(.31, '#ffffff18');
  reflection.addColorStop(1, '#ffffff00');
  ctx.fillStyle = reflection;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.restore();

  const edge = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  edge.addColorStop(0, '#fff');
  edge.addColorStop(.22, '#fff9');
  edge.addColorStop(.51, '#fff2');
  edge.addColorStop(.85, '#fff7');
  edge.addColorStop(1, '#fff2');
  rounded(ctx, 1.2, 1.2, WIDTH - 2.4, HEIGHT - 2.4, 40);
  ctx.strokeStyle = edge;
  ctx.lineWidth = 2.4;
  ctx.stroke();
  rounded(ctx, 5, 5, WIDTH - 10, HEIGHT - 10, 36);
  ctx.strokeStyle = '#ffffff3c';
  ctx.lineWidth = .8;
  ctx.stroke();

  ctx.save();
  ctx.shadowColor = '#100b1a8f';
  ctx.shadowBlur = 27 * scale;
  ctx.shadowOffsetY = 9 * scale;
  rounded(ctx, 47, 32, 316, 316, 20);
  ctx.fillStyle = '#341d33';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.clip();
  if (art) cover(ctx, art, 47, 32, 316, 316);
  else {
    const placeholder = ctx.createLinearGradient(47, 32, 363, 348);
    placeholder.addColorStop(0, '#8f2924');
    placeholder.addColorStop(1, '#282244');
    ctx.fillStyle = placeholder;
    ctx.fillRect(47, 32, 316, 316);
    ctx.strokeStyle = '#ffffff48';
    ctx.lineWidth = 2;
    for (let radius = 36; radius < 146; radius += 12) {
      ctx.beginPath();
      ctx.arc(205, 190, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();

  ctx.fillStyle = '#fff';
  ctx.font = '700 31px Arial, sans-serif';
  fitText(ctx, track.title, 37, 395, 336);
  ctx.fillStyle = '#f7ebf8d5';
  ctx.font = '18px Arial, sans-serif';
  fitText(ctx, track.artist, 38, 422, 334);
  rounded(ctx, 38, 446, 334, 4, 2);
  ctx.fillStyle = '#ffffff40';
  ctx.fill();
  const elapsed = Math.floor(track.duration * .29);
  rounded(ctx, 38, 446, 97, 4, 2);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillText(clock(elapsed), 38, 466);
  ctx.textAlign = 'right';
  ctx.fillText(clock(track.duration), 372, 466);
  glyph(ctx, 127, 496, 'back');
  glyph(ctx, 205, 496, 'play');
  glyph(ctx, 283, 496, 'next');
  return surface;
}

export function project(x, y, [tilt, turn, rotation]) {
  const [a, b, c] = [tilt, turn, rotation].map(degrees => degrees * Math.PI / 180);
  const up = y * Math.cos(a);
  const depth = y * Math.sin(a);
  const across = x * Math.cos(b) + depth * Math.sin(b);
  const z = depth * Math.cos(b) - x * Math.sin(b);
  const perspective = 950 / (950 - z);
  return [
    (across * Math.cos(c) - up * Math.sin(c)) * perspective + SIZE / 2,
    (across * Math.sin(c) + up * Math.cos(c)) * perspective + SIZE / 2,
  ];
}

function meshTriangle(ctx, image, source, target) {
  const [[x0, y0], [x1, y1], [x2, y2]] = source;
  const [[u0, v0], [u1, v1], [u2, v2]] = target;
  const a = (u1 - u0) / (x1 - x0);
  const b = (v1 - v0) / (x1 - x0);
  const c = (u2 - u0) / (y2 - y0);
  const d = (v2 - v0) / (y2 - y0);
  const center = [(u0 + u1 + u2) / 3, (v0 + v1 + v2) / 3];
  ctx.save();
  ctx.beginPath();
  target.forEach(([x, y], index) => {
    const dx = x - center[0];
    const dy = y - center[1];
    const extend = 1 + .85 / Math.hypot(dx, dy);
    ctx[index === 0 ? 'moveTo' : 'lineTo'](center[0] + dx * extend, center[1] + dy * extend);
  });
  ctx.closePath();
  ctx.clip();
  ctx.transform(a, b, c, d, u0 - a * x0 - c * y0, v0 - b * x0 - d * y0);
  ctx.drawImage(image, 0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  ctx.restore();
}

export function drawBackdrop(canvas, artwork) {
  const ctx = canvas.getContext('2d');
  const scale = canvas.width / SIZE;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  backdrop(ctx, artwork, scale);
}

export function drawCard(canvas, track, artwork, angles, { transparent = false } = {}) {
  const ctx = canvas.getContext('2d');
  const scale = canvas.width / SIZE;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  if (transparent) ctx.clearRect(0, 0, SIZE, SIZE);
  else backdrop(ctx, artwork, scale);
  const image = panel(track, artwork, scale);
  const layer = document.createElement('canvas');
  layer.width = canvas.width;
  layer.height = canvas.height;
  const layerCtx = layer.getContext('2d');
  layerCtx.scale(scale, scale);
  layerCtx.globalCompositeOperation = 'copy';
  const divisions = canvas.width > 1000 ? 15 : 10;
  const stepX = PANEL_WIDTH / divisions;
  const stepY = PANEL_HEIGHT / divisions;
  const coordinate = (x, y) => project(x - PANEL_WIDTH / 2, y - PANEL_HEIGHT / 2, angles);
  for (let row = 0; row < divisions; row++) {
    for (let column = 0; column < divisions; column++) {
      const x = column * stepX;
      const y = row * stepY;
      const topLeft = [x, y];
      const topRight = [x + stepX, y];
      const bottomLeft = [x, y + stepY];
      const bottomRight = [x + stepX, y + stepY];
      for (const triangle of [[topLeft, topRight, bottomLeft], [bottomRight, bottomLeft, topRight]]) {
        meshTriangle(layerCtx, image, triangle, triangle.map(([px, py]) => coordinate(px, py)));
      }
    }
  }
  ctx.save();
  ctx.shadowColor = '#0b06129c';
  ctx.shadowBlur = 50 * scale;
  ctx.shadowOffsetY = 30 * scale;
  ctx.drawImage(layer, 0, 0, SIZE, SIZE);
  ctx.restore();
}
