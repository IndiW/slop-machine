import * as THREE from 'three';

// Procedural brushed-metal roughness & bump texture
export function createBrushedMetalTexture(direction = 'horizontal', contrast = 0.25) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);

  const lines = 900;
  for (let i = 0; i < lines; i++) {
    const v = 128 + (Math.random() - 0.5) * 255 * contrast;
    const c = Math.max(0, Math.min(255, Math.round(v)));
    ctx.strokeStyle = `rgba(${c},${c},${c},0.45)`;
    ctx.lineWidth = 0.5 + Math.random() * 1.4;
    ctx.beginPath();
    if (direction === 'horizontal') {
      const y = Math.random() * 512;
      ctx.moveTo(0, y);
      ctx.lineTo(512, y + (Math.random() - 0.5) * 2);
    } else {
      const x = Math.random() * 512;
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (Math.random() - 0.5) * 2, 512);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// Subtle hammered/pebbled cast-iron bump texture for cabinet enamel
export function createEnamelGrainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const val = 120 + Math.floor(Math.random() * 18);
    img.data[i] = val;
    img.data[i + 1] = val;
    img.data[i + 2] = val;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

// Rich dark walnut wood grain texture for the pedestal table
export function createWoodTableTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1b120e';
  ctx.fillRect(0, 0, 1024, 1024);

  for (let y = 0; y < 1024; y += 2) {
    const wave = Math.sin(y * 0.025) * 8 + Math.sin(y * 0.09) * 3;
    const tone = 24 + Math.sin(y * 0.06 + wave * 0.1) * 7 + (Math.random() - 0.5) * 4;
    const r = Math.max(12, Math.min(48, Math.round(tone * 1.15)));
    const g = Math.max(8, Math.min(34, Math.round(tone * 0.78)));
    const b = Math.max(6, Math.min(26, Math.round(tone * 0.6)));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y, 1024, 2.5);
  }

  // Subtle plank seams
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let y = 256; y < 1024; y += 256) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// Vintage backlit "SLOP MACHINE" marquee glass artwork
export function createMarqueeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');

  // Warm illuminated cream-to-amber vintage backlit glass gradient
  const bg = ctx.createRadialGradient(512, 185, 40, 512, 192, 540);
  bg.addColorStop(0, '#fff7dc');
  bg.addColorStop(0.55, '#f4dca0');
  bg.addColorStop(0.92, '#c88c3a');
  bg.addColorStop(1, '#8c551a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 384);

  // Subtle sunburst rays behind headline
  ctx.save();
  ctx.translate(512, 192);
  ctx.fillStyle = 'rgba(255, 255, 240, 0.16)';
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const a1 = (i / 24) * Math.PI * 2;
    const a2 = ((i + 0.42) / 24) * Math.PI * 2;
    ctx.arc(0, 0, 620, a1, a2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Outer Art-Deco double border
  ctx.strokeStyle = '#6c1614';
  ctx.lineWidth = 10;
  roundRect(ctx, 24, 24, 976, 336, 28);
  ctx.stroke();

  ctx.strokeStyle = '#9a6318';
  ctx.lineWidth = 3;
  roundRect(ctx, 38, 38, 948, 308, 20);
  ctx.stroke();

  // Decorative corner diamonds
  const corners = [
    [66, 66],
    [958, 66],
    [66, 318],
    [958, 318],
  ];
  ctx.fillStyle = '#8b1e1b';
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 11);
    ctx.lineTo(cx + 11, cy);
    ctx.lineTo(cx, cy + 11);
    ctx.lineTo(cx - 11, cy);
    ctx.closePath();
    ctx.fill();
  }

  // Top eyebrow banner
  ctx.fillStyle = '#6c1614';
  ctx.font = '700 22px "DM Sans", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('★   AUTOMATED   IDEA   DISPENSER   ★', 512, 82);

  // Main title "SLOP MACHINE" with vintage drop shadow & gold bevel
  ctx.save();
  ctx.font = '900 106px "Oswald", "Impact", "Arial Narrow", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Extruded dark shadow
  ctx.fillStyle = '#360a08';
  ctx.fillText('SLOP MACHINE', 518, 198);
  ctx.fillStyle = '#5e1410';
  ctx.fillText('SLOP MACHINE', 515, 195);

  // Main crimson-gold gradient fill
  const titleGrad = ctx.createLinearGradient(0, 130, 0, 240);
  titleGrad.addColorStop(0, '#c62822');
  titleGrad.addColorStop(0.48, '#921814');
  titleGrad.addColorStop(1, '#580d0b');
  ctx.fillStyle = titleGrad;
  ctx.fillText('SLOP MACHINE', 512, 192);

  // Crisp gold outline highlight
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#f9e3a8';
  ctx.strokeText('SLOP MACHINE', 512, 192);
  ctx.restore();

  // Bottom sub-strip
  ctx.fillStyle = '#5c1411';
  roundRect(ctx, 232, 274, 560, 44, 8);
  ctx.fill();

  ctx.fillStyle = '#fdecc2';
  ctx.font = '700 21px "DM Sans", "Helvetica Neue", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('PULL LEVER  •  THREE REELS  •  ZERO STANDARDS', 512, 297);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Engraved brass belly plaque under the reels
export function createBrassPlaqueTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  // Brushed antique brass background
  const grad = ctx.createLinearGradient(0, 0, 768, 192);
  grad.addColorStop(0, '#c89b44');
  grad.addColorStop(0.5, '#e2be6d');
  grad.addColorStop(1, '#a97b2c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 192);

  // Fine horizontal brush lines
  for (let i = 0; i < 220; i++) {
    ctx.strokeStyle = `rgba(255,245,210,${Math.random() * 0.14})`;
    ctx.beginPath();
    const y = Math.random() * 192;
    ctx.moveTo(0, y);
    ctx.lineTo(768, y);
    ctx.stroke();
  }

  // Engraved dark brown recessed border
  ctx.strokeStyle = '#3b2409';
  ctx.lineWidth = 6;
  roundRect(ctx, 14, 14, 740, 164, 12);
  ctx.stroke();

  // Corner screw heads
  const screws = [[36, 36], [732, 36], [36, 156], [732, 156]];
  for (const [sx, sy] of screws) {
    ctx.fillStyle = '#472c0c';
    ctx.beginPath();
    ctx.arc(sx, sy, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c59942';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(sx - 6, sy - 3);
    ctx.lineTo(sx + 6, sy + 3);
    ctx.stroke();
  }

  ctx.fillStyle = '#2d1a05';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 32px "Oswald", "Arial Narrow", sans-serif';
  ctx.fillText('MODEL 01  //  VENTURE CAPITAL GENERATOR', 384, 76);

  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillStyle = '#4a2c0a';
  ctx.fillText('TAP HOLD BUTTONS TO LOCK REELS  •  NO REFUNDS', 384, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// High-resolution mechanical reel strip CanvasTexture (12 slots around cylinder)
// Column index: 0 = Platform, 1 = Connector, 2 = Subject
export function createReelStripCanvas(reelIndex, slots) {
  const numSlots = slots.length;
  const cellW = 512;
  const cellH = 280;
  const canvas = document.createElement('canvas');
  canvas.width = cellW;
  canvas.height = cellH * numSlots;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;

  renderReelStrip(canvas, reelIndex, slots);
  texture.needsUpdate = true;

  return { canvas, texture };
}

export function renderReelStrip(canvas, reelIndex, slots) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const numSlots = slots.length;
  const cellH = canvas.height / numSlots;

  // Base warm backlit ivory paper strip
  ctx.fillStyle = '#f6eedc';
  ctx.fillRect(0, 0, W, canvas.height);

  // Subtle vertical backlit strip gradient (slightly warmer/brighter center, subtle edge vignette)
  const edgeGrad = ctx.createLinearGradient(0, 0, W, 0);
  edgeGrad.addColorStop(0, 'rgba(65, 42, 18, 0.24)');
  edgeGrad.addColorStop(0.08, 'rgba(255, 250, 236, 0.04)');
  edgeGrad.addColorStop(0.5, 'rgba(255, 252, 242, 0.14)');
  edgeGrad.addColorStop(0.92, 'rgba(255, 250, 236, 0.04)');
  edgeGrad.addColorStop(1, 'rgba(65, 42, 18, 0.24)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, W, canvas.height);

  // Subtle side registration tracks (like real printed Bally reel strips)
  ctx.fillStyle = 'rgba(130, 96, 52, 0.16)';
  ctx.fillRect(14, 0, 4, canvas.height);
  ctx.fillRect(W - 18, 0, 4, canvas.height);

  const colTag = reelIndex === 0 ? 'FORMAT' : reelIndex === 1 ? 'PROBLEM' : 'TWIST';

  for (let i = 0; i < numSlots; i++) {
    const item = slots[i];
    const y0 = i * cellH;
    const cy = y0 + cellH * 0.5;

    // Alternating super-subtle paper tint so motion feels crystal clear
    if (i % 2 === 1) {
      ctx.fillStyle = 'rgba(196, 166, 114, 0.08)';
      ctx.fillRect(0, y0, W, cellH);
    }

    // Subtle warm vintage tint on the initial PULL / THE / LEVER ready faces
    if (item.isPlaceholder) {
      ctx.fillStyle = 'rgba(181, 31, 28, 0.06)';
      ctx.fillRect(20, y0 + 10, W - 40, cellH - 20);
    }

    // Top/bottom crisp printed mechanical divider rules
    ctx.strokeStyle = 'rgba(92, 62, 30, 0.34)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(22, y0 + 1.5);
    ctx.lineTo(W - 22, y0 + 1.5);
    ctx.stroke();

    // Small diamond tick marks on left & right margin of center line
    ctx.fillStyle = reelIndex === 1 ? '#8c5618' : '#8b1e1b';
    drawDiamond(ctx, 32, cy, 5.5);
    drawDiamond(ctx, W - 32, cy, 5.5);

    // Subtle column micro-label or category badge at top of cell
    const topLabel = item.tag || colTag;
    ctx.fillStyle = item.isPlaceholder
      ? 'rgba(143, 29, 24, 0.72)'
      : reelIndex === 1
        ? 'rgba(130, 82, 24, 0.6)'
        : 'rgba(110, 42, 30, 0.54)';
    ctx.font = '700 18px "DM Sans", "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(topLabel, W / 2, y0 + 46);

    // Small decorative horizontal accent bar underneath
    const accentColor = item.accent || (reelIndex === 1 ? '#995c15' : '#8f201b');
    ctx.fillStyle = accentColor;
    ctx.fillRect(W / 2 - 28, y0 + cellH - 44, 56, 4);

    // Main word — auto-fitted bold vintage typography
    const label = item.label;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (item.isPlaceholder) {
      ctx.fillStyle = '#8f1d18';
      drawFittedText(ctx, label, W / 2, cy + 4, W - 76, 108, 52, '900', '"Oswald", "Arial Narrow", Impact, sans-serif');
    } else if (reelIndex === 1) {
      // Middle problem/domain reel: rich dark espresso ink
      ctx.fillStyle = '#1b110b';
      drawFittedText(ctx, label, W / 2, cy + 4, W - 76, 94, 42, '800', '"Oswald", "Arial Narrow", Impact, sans-serif');
    } else if (reelIndex === 0) {
      // Left mechanism reel: bold poster ink with brand-inspired deep tint
      ctx.fillStyle = item.accent || '#1c1512';
      drawFittedText(ctx, label, W / 2, cy + 4, W - 76, 96, 44, '900', '"Oswald", "Arial Narrow", Impact, sans-serif');
    } else {
      // Right twist/constraint reel: bold deep oxblood-bronze ink
      ctx.fillStyle = '#5c1812';
      drawFittedText(ctx, label.toUpperCase(), W / 2, cy + 4, W - 76, 84, 38, '800', '"Oswald", "Arial Narrow", Impact, sans-serif');
    }
  }
}

function drawFittedText(ctx, text, x, y, maxWidth, maxFontSize, minFontSize, weight, fontFamily) {
  let size = maxFontSize;
  ctx.font = `${weight} ${size}px ${fontFamily}`;
  let width = ctx.measureText(text).width;

  while (width > maxWidth && size > minFontSize) {
    size -= 3;
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    width = ctx.measureText(text).width;
  }

  // If still too wide and contains a space, split into 2 neat lines
  if (width > maxWidth && text.includes(' ')) {
    const words = text.split(' ');
    const mid = Math.ceil(words.length / 2);
    const line1 = words.slice(0, mid).join(' ');
    const line2 = words.slice(mid).join(' ');
    size = Math.min(size, 58);
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    while (
      (ctx.measureText(line1).width > maxWidth || ctx.measureText(line2).width > maxWidth) &&
      size > 32
    ) {
      size -= 2;
      ctx.font = `${weight} ${size}px ${fontFamily}`;
    }
    const lineGap = size * 0.56;
    ctx.fillText(line1, x, y - lineGap);
    ctx.fillText(line2, x, y + lineGap);
    return;
  }

  ctx.fillText(text, x, y);
}

function drawDiamond(ctx, x, y, r) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r, y);
  ctx.closePath();
  ctx.fill();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Create small glowing "HOLD" button cap texture
export function createHoldCapTexture(index, active) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = active ? '#ffbe3d' : '#352217';
  ctx.fillRect(0, 0, 256, 128);

  if (active) {
    const glow = ctx.createRadialGradient(128, 64, 10, 128, 64, 130);
    glow.addColorStop(0, '#fff5c4');
    glow.addColorStop(0.6, '#f5a623');
    glow.addColorStop(1, '#c76d08');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 256, 128);
  }

  ctx.strokeStyle = active ? '#7a3d00' : 'rgba(242,207,131,0.42)';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 236, 108);

  ctx.fillStyle = active ? '#2b1300' : '#f4e4c8';
  ctx.font = '800 44px "Oswald", "Arial Narrow", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(active ? 'HELD' : 'HOLD', 128, 55);

  ctx.font = '700 19px "DM Sans", sans-serif';
  ctx.fillStyle = active ? 'rgba(43,19,0,0.75)' : 'rgba(242,207,131,0.72)';
  ctx.fillText(`REEL ${index + 1}`, 128, 96);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Feathered radial glow sprite texture (zero hard silhouette edge)
export function createSoftGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0.0, 'rgba(255, 180, 95, 0.92)');
  grad.addColorStop(0.32, 'rgba(255, 92, 48, 0.52)');
  grad.addColorStop(0.65, 'rgba(220, 42, 24, 0.16)');
  grad.addColorStop(1.0, 'rgba(200, 25, 15, 0.0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
