// Zero-dependency browser player & downloader for the 4m 30s (270s) Span Showdown explainer.
// Automatically uses a pre-rendered span-showdown.mp4 if deployed alongside index.html;
// otherwise plays and exports the exact 11-scene 1280x720 HD canvas explainer.

const SCENES = [
  { id: 'title', label: '1. Title', durationMs: 10000, caption: 'Math Project' },
  {
    id: 'whatIsProject',
    label: '2. Project',
    durationMs: 20000,
    caption: 'A card game that teaches vectors, span, and linear independence.',
  },
  {
    id: 'vectorsScalars',
    label: '3. Vectors',
    durationMs: 30000,
    caption: 'A vector has x and y steps; scalars stretch, shrink, or flip it.',
  },
  {
    id: 'linearCombination',
    label: '4. Combo',
    durationMs: 40000,
    caption: 'A linear combination: scale each card, then add them tip-to-tail.',
  },
  {
    id: 'span',
    label: '5. Span',
    durationMs: 30000,
    caption: 'The span is every point you can reach — two non-parallel vectors span the whole plane.',
  },
  {
    id: 'parallelCards',
    label: '6. Parallel',
    durationMs: 35000,
    caption: 'Parallel cards are linearly dependent and span only a line — off-line is NO, on-line is YES.',
  },
  {
    id: 'howToPlay',
    label: '7. Rules',
    durationMs: 30000,
    caption: 'Look at the goal and cards, choose YES or NO, enter scalars, and press Check.',
  },
  {
    id: 'scoringDifficulty',
    label: '8. Scoring',
    durationMs: 25000,
    caption: 'Earn +1 to +3 points per round across 3 levels while protecting your 3 lives.',
  },
  {
    id: 'helpSystem',
    label: '9. Help',
    durationMs: 20000,
    caption: 'Learn as you play with How to Play, Tutorial, Glossary, and staged Hints.',
  },
  {
    id: 'gameplay',
    label: '10. Gameplay',
    durationMs: 15000,
    caption: 'Drop a screen recording into public/gameplay.mp4 and toggle useRecordedGameplay in config.ts.',
  },
  {
    id: 'summaryEnd',
    label: '11. End',
    durationMs: 15000,
    caption: 'Linear combinations, span, and independence — play now at span-showdown.vercel.app.',
  },
];

const TOTAL_MS = SCENES.reduce((acc, s) => acc + s.durationMs, 0); // 270,000 ms (4:30)

const COLORS = {
  bg: '#0a1020',
  surface: '#111a33',
  border: '#25355e',
  blue: '#5cb8ff',
  gold: '#ffc94d',
  green: '#6ee7a8',
  red: '#f87171',
  text: '#ffffff',
  muted: '#9db0d1',
};

function fmtTime(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

function getSceneAt(ms) {
  let cursor = 0;
  for (let i = 0; i < SCENES.length; i += 1) {
    const s = SCENES[i];
    if (ms < cursor + s.durationMs || i === SCENES.length - 1) {
      return {
        index: i,
        scene: s,
        startMs: cursor,
        p: Math.max(0, Math.min(1, (ms - cursor) / s.durationMs)),
      };
    }
    cursor += s.durationMs;
  }
  return { index: 0, scene: SCENES[0], startMs: 0, p: 0 };
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function drawArrow(ctx, x1, y1, x2, y2, color, width = 3.5, dashed = false) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (Math.hypot(dx, dy) < 2) return;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  if (dashed) ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  if (!dashed) {
    const angle = Math.atan2(dy, dx);
    const head = 11;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawPlane(ctx, cx, cy, size, bound = 6) {
  const pad = 28;
  const half = size / 2 - pad;
  const unit = half / bound;
  const toPx = (x, y) => [cx + x * unit, cy - y * unit];

  ctx.save();
  ctx.fillStyle = COLORS.surface;
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - size / 2, cy - size / 2, size, size, 16);
  ctx.fill();
  ctx.stroke();

  for (let t = -bound; t <= bound; t += 1) {
    if (t === 0) continue;
    const [vx] = toPx(t, 0);
    const [, hy] = toPx(0, t);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(vx, cy - half);
    ctx.lineTo(vx, cy + half);
    ctx.moveTo(cx - half, hy);
    ctx.lineTo(cx + half, hy);
    ctx.stroke();
  }

  ctx.strokeStyle = '#7c90b5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - half, cy);
  ctx.lineTo(cx + half, cy);
  ctx.moveTo(cx, cy - half);
  ctx.lineTo(cx, cy + half);
  ctx.stroke();
  ctx.restore();
  return toPx;
}

function drawFrame(ctx, elapsedMs, w = 1280, h = 720) {
  const { index, scene, p } = getSceneAt(elapsedMs);

  // Background + radial glow + subtle grid
  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.45, 520);
  glow.addColorStop(0, 'rgba(92, 184, 255, 0.16)');
  glow.addColorStop(1, 'rgba(10, 16, 32, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(92, 184, 255, 0.07)';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Top scene pill
  ctx.fillStyle = 'rgba(92, 184, 255, 0.14)';
  ctx.strokeStyle = 'rgba(92, 184, 255, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(60, 38, 280, 34, 999);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = COLORS.blue;
  ctx.font = '700 15px Inter, system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`Scene ${index + 1}/${SCENES.length}: ${scene.label.slice(3)}`, 78, 60);

  if (scene.id === 'title' || scene.id === 'summaryEnd') {
    const grad = ctx.createLinearGradient(w * 0.3, 0, w * 0.7, 0);
    grad.addColorStop(0, COLORS.blue);
    grad.addColorStop(1, COLORS.gold);
    ctx.fillStyle = grad;
    ctx.textAlign = 'center';
    ctx.font = '800 74px Inter, system-ui, sans-serif';
    ctx.fillText(scene.id === 'title' ? 'Span Showdown' : 'Play it now', w / 2, h * 0.41);

    ctx.fillStyle = scene.id === 'title' ? COLORS.muted : COLORS.gold;
    ctx.font = '700 32px Inter, system-ui, sans-serif';
    ctx.fillText(
      scene.id === 'title' ? 'A Linear Algebra Card Game' : 'span-showdown.vercel.app',
      w / 2,
      h * 0.51,
    );
    if (scene.id === 'summaryEnd') {
      ctx.fillStyle = COLORS.muted;
      ctx.font = '600 22px Inter, system-ui, sans-serif';
      ctx.fillText('Linear combinations • Span • Independence — Built with React', w / 2, h * 0.59);
    }
  } else if (scene.id === 'whatIsProject' || scene.id === 'helpSystem') {
    const cards =
      scene.id === 'whatIsProject'
        ? [
            { title: 'Vectors', desc: 'Directions and steps [x, y] on the grid', color: COLORS.blue },
            { title: 'Span', desc: 'Every target reachable by combining cards', color: COLORS.gold },
            { title: 'Linear Independence', desc: 'Cards pointing in genuinely new directions', color: COLORS.green },
          ]
        : [
            { title: 'How to Play', desc: 'Walkthrough & scoring rules on first load or ? button', color: COLORS.blue },
            { title: '3-Round Tutorial', desc: 'Interactive YES, NO, and parallel-vector guidance', color: COLORS.green },
            { title: 'Glossary', desc: 'Vector, scalar, linear combination, span, independence', color: COLORS.gold },
            { title: 'Staged Hints', desc: 'Parallel check + starting scalar + worked solutions', color: COLORS.red },
          ];
    cards.forEach((c, idx) => {
      const vis = p >= idx * 0.18;
      const cols = cards.length === 3 ? 3 : 2;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cardW = cards.length === 3 ? 355 : 530;
      const cardH = cards.length === 3 ? 250 : 190;
      const startX = cards.length === 3 ? 85 : 95;
      const x = startX + col * (cardW + 25);
      const y = (cards.length === 3 ? 190 : 140) + row * (cardH + 24);

      ctx.save();
      ctx.globalAlpha = vis ? 1 : 0.22;
      ctx.fillStyle = COLORS.surface;
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = c.color;
      ctx.font = '800 26px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(c.title, x + 24, y + 58);

      ctx.fillStyle = COLORS.muted;
      ctx.font = '500 19px Inter, system-ui, sans-serif';
      ctx.fillText(c.desc, x + 24, y + 106, cardW - 48);
      ctx.restore();
    });
  } else if (scene.id === 'scoringDifficulty') {
    const rows = [
      ['Correct NO', '+1 pt', COLORS.green],
      ['Correct YES', '+2 pts', COLORS.green],
      ['3-card round', '+3 pts', COLORS.gold],
      ['Wrong answer', '−1 life (3 ♥)', COLORS.red],
      ['Hint', '−1 pt', COLORS.gold],
    ];
    rows.forEach(([label, val, col], idx) => {
      const y = 130 + idx * 78;
      ctx.fillStyle = COLORS.surface;
      ctx.strokeStyle = COLORS.border;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(100, y, 560, 62, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = COLORS.text;
      ctx.font = '700 22px Inter, system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(label, 128, y + 39);
      ctx.fillStyle = col;
      ctx.textAlign = 'right';
      ctx.font = '700 22px JetBrains Mono, monospace';
      ctx.fillText(val, 632, y + 39);
    });

    [
      ['Easy', '2 cards, never parallel', COLORS.green],
      ['Medium', 'parallel cases, no grid labels', COLORS.blue],
      ['Hard', '3 cards, larger negative scalars', COLORS.gold],
    ].forEach(([lvl, desc, col], idx) => {
      const y = 140 + idx * 116;
      ctx.fillStyle = COLORS.surface;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(710, y, 470, 92, 14);
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = col;
      ctx.font = '800 26px Inter, system-ui, sans-serif';
      ctx.fillText(lvl, 738, y + 40);
      ctx.fillStyle = COLORS.muted;
      ctx.font = '500 19px Inter, system-ui, sans-serif';
      ctx.fillText(desc, 738, y + 72);
    });
  } else if (scene.id === 'gameplay') {
    ctx.save();
    ctx.strokeStyle = COLORS.blue;
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    ctx.fillStyle = COLORS.surface;
    ctx.beginPath();
    ctx.roundRect(240, 130, 800, 450, 20);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = COLORS.text;
    ctx.textAlign = 'center';
    ctx.font = '700 30px Inter, system-ui, sans-serif';
    ctx.fillText('Insert gameplay screen recording here', w / 2, 345);
    ctx.fillStyle = COLORS.muted;
    ctx.font = '500 20px JetBrains Mono, monospace';
    ctx.fillText('public/gameplay.mp4 • 16:9 frame', w / 2, 390);
    ctx.restore();
  } else if (scene.id === 'howToPlay') {
    const steps = [
      '1. Look at the goal [-2, 4] and cards',
      '2. Choose YES or NO',
      '3. Enter scalars c₁ = 2, c₂ = 0',
      '4. Press Check → 2·[-1, 2] + 0·[0, 1] = [-2, 4] ✓',
    ];
    steps.forEach((txt, idx) => {
      const vis = p >= idx * 0.2;
      const y = 140 + idx * 96;
      ctx.save();
      ctx.globalAlpha = vis ? 1 : 0.25;
      ctx.fillStyle = COLORS.surface;
      ctx.strokeStyle = idx === 3 && vis ? COLORS.green : COLORS.blue;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(140, y, w - 280, 74, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = idx === 3 && vis ? COLORS.green : COLORS.text;
      ctx.textAlign = 'left';
      ctx.font = '700 24px Inter, system-ui, sans-serif';
      ctx.fillText(txt, 174, y + 45);
      ctx.restore();
    });
  } else {
    // Plane scenes: vectorsScalars, linearCombination, span, parallelCards
    const toPx = drawPlane(ctx, 355, 350, 430, 6);
    const [ox, oy] = toPx(0, 0);

    if (scene.id === 'vectorsScalars') {
      const [vx, vy] = toPx(2, 1);
      const [vxOnly, vyOnly] = toPx(2, 0);
      drawArrow(ctx, ox, oy, vxOnly, vyOnly, '#7c90b5', 2.5, true);
      drawArrow(ctx, vxOnly, vyOnly, vx, vy, '#7c90b5', 2.5, true);
      drawArrow(ctx, ox, oy, vx, vy, COLORS.blue, 4);
      if (p > 0.25) drawArrow(ctx, ox, oy, ...toPx(4, 2), COLORS.blue, 3.5);
      if (p > 0.5) drawArrow(ctx, ox, oy, ...toPx(1, 0.5), COLORS.green, 3.5);
      if (p > 0.75) drawArrow(ctx, ox, oy, ...toPx(-2, -1), COLORS.gold, 3.5);
    } else if (scene.id === 'linearCombination') {
      const sA = clamp01(p * 2.6);
      const sB = clamp01((p - 0.32) * 2.8);
      const shB = clamp01((p - 0.62) * 3.2);
      const tipA = [lerp(1, 2, sA), lerp(2, 4, sA)];
      const fromB = [lerp(0, 2, shB), lerp(0, 4, shB)];
      const tipB = [fromB[0] + lerp(2, 3, sB), fromB[1]];
      drawArrow(ctx, ox, oy, ...toPx(5, 4), COLORS.gold, 4);
      drawArrow(ctx, ox, oy, ...toPx(tipA[0], tipA[1]), COLORS.blue, 4);
      drawArrow(ctx, ...toPx(fromB[0], fromB[1]), ...toPx(tipB[0], tipB[1]), COLORS.green, 4);
    } else if (scene.id === 'span') {
      const [tlx, tly] = toPx(-6, 6);
      const [brx, bry] = toPx(6, -6);
      ctx.fillStyle = `rgba(92, 184, 255, ${0.06 + clamp01(p * 1.4) * 0.2})`;
      ctx.fillRect(tlx, tly, brx - tlx, bry - tly);
      for (let c1 = -2; c1 <= 2; c1 += 1) {
        for (let c2 = -2; c2 <= 2; c2 += 1) {
          const px = c1 * 1 + c2 * 2;
          const py = c1 * 2;
          if (Math.abs(px) <= 5.5 && Math.abs(py) <= 5.5) {
            const [dx, dy] = toPx(px, py);
            ctx.fillStyle = COLORS.gold;
            ctx.beginPath();
            ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      drawArrow(ctx, ox, oy, ...toPx(1, 2), COLORS.blue, 4);
      drawArrow(ctx, ox, oy, ...toPx(2, 0), COLORS.blue, 4);
    } else if (scene.id === 'parallelCards') {
      const [lx1, ly1] = toPx(-3, -6);
      const [lx2, ly2] = toPx(3, 6);
      ctx.save();
      ctx.strokeStyle = COLORS.gold;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(lx1, ly1);
      ctx.lineTo(lx2, ly2);
      ctx.stroke();
      ctx.restore();
      drawArrow(ctx, ox, oy, ...toPx(1, 2), COLORS.blue, 4);
      drawArrow(ctx, ox, oy, ...toPx(-2, -4), COLORS.blue, 4);
      if (p < 0.55) {
        drawArrow(ctx, ox, oy, ...toPx(3, -1), COLORS.gold, 4);
      } else {
        drawArrow(ctx, ox, oy, ...toPx(-1, -2), COLORS.green, 4);
      }
    }

    // Side notes
    ctx.textAlign = 'left';
    ctx.fillStyle = COLORS.text;
    ctx.font = '800 32px Inter, system-ui, sans-serif';
    ctx.fillText(scene.label.slice(3), 640, 200);
    ctx.font = '600 22px JetBrains Mono, monospace';
    if (scene.id === 'vectorsScalars') {
      ctx.fillStyle = COLORS.blue;
      ctx.fillText('v = [2, 1]   2v = [4, 2] (stretch)', 640, 270);
      ctx.fillStyle = COLORS.green;
      ctx.fillText('0.5v = [1, 0.5] (shrink)', 640, 320);
      ctx.fillStyle = COLORS.gold;
      ctx.fillText('-v = [-2, -1] (flip)', 640, 370);
    } else if (scene.id === 'linearCombination') {
      ctx.fillStyle = COLORS.muted;
      ctx.fillText('c₁·a + c₂·b = goal', 640, 270);
      ctx.fillStyle = COLORS.blue;
      ctx.fillText('2·[1, 2] + 1.5·[2, 0]', 640, 320);
      ctx.fillStyle = COLORS.green;
      ctx.fillText('[2, 4] + [3, 0] = [5, 4] ✓', 640, 370);
    } else if (scene.id === 'span') {
      ctx.fillStyle = COLORS.gold;
      ctx.fillText('The span is every point you can reach', 640, 270);
      ctx.fillStyle = COLORS.blue;
      ctx.fillText('Non-parallel a, b → whole plane ℝ²', 640, 320);
    } else if (scene.id === 'parallelCards') {
      ctx.fillStyle = COLORS.blue;
      ctx.fillText('det [[1, -2], [2, -4]] = 0 (dependent)', 640, 265);
      ctx.fillStyle = p < 0.55 ? COLORS.red : COLORS.green;
      ctx.fillText(
        p < 0.55 ? 'goal [3, -1] off line → NO ✕' : 'goal [-1, -2] on line → YES ✓',
        640,
        320,
      );
    }
  }

  // Bottom caption bar
  ctx.fillStyle = 'rgba(10, 16, 32, 0.92)';
  ctx.strokeStyle = COLORS.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(60, h - 88, w - 120, 54, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = COLORS.text;
  ctx.font = '600 20px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(scene.caption, w / 2, h - 55);
}

// DOM Wiring
const staticVideo = document.getElementById('static-mp4');
const canvasPlayer = document.getElementById('canvas-player');
const canvas = document.getElementById('explainer-canvas');
const ctx = canvas.getContext('2d');
const playBtn = document.getElementById('play-toggle');
const restartBtn = document.getElementById('restart-btn');
const scrubber = document.getElementById('scrubber');
const timeDisplay = document.getElementById('time-display');
const scenePills = document.getElementById('scene-pills');
const downloadBtn = document.getElementById('download-btn');
const downloadLabel = document.getElementById('download-label');
const stopSaveBtn = document.getElementById('stop-save-btn');
const exportStatus = document.getElementById('export-status');
const exportText = document.getElementById('export-text');
const exportFill = document.getElementById('export-fill');

let elapsedMs = 0;
let playing = true;
let lastTick = performance.now();
let mp4Url = null;
let cachedDownload = null;
let activeRecorder = null;

// Build scene jump pills
const pillButtons = SCENES.map((s) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'scene-pill';
  btn.textContent = s.label;
  btn.addEventListener('click', () => {
    let target = 0;
    for (const item of SCENES) {
      if (item.id === s.id) break;
      target += item.durationMs;
    }
    elapsedMs = target;
    drawFrame(ctx, elapsedMs);
    syncUi();
  });
  scenePills.appendChild(btn);
  return { id: s.id, btn };
});

function syncUi() {
  scrubber.value = String(Math.round(elapsedMs));
  timeDisplay.textContent = `${fmtTime(elapsedMs)} / ${fmtTime(TOTAL_MS)}`;
  playBtn.textContent = elapsedMs >= TOTAL_MS ? '↻ Replay' : playing ? '⏸ Pause' : '▶ Play';
  const cur = getSceneAt(elapsedMs).scene.id;
  for (const item of pillButtons) {
    item.btn.classList.toggle('is-active', item.id === cur);
  }
}

function triggerDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function tick(now) {
  const dt = now - lastTick;
  lastTick = now;
  if (playing && !mp4Url) {
    elapsedMs = Math.min(TOTAL_MS, elapsedMs + dt);
    if (elapsedMs >= TOTAL_MS) playing = false;
    drawFrame(ctx, elapsedMs);
    syncUi();
  }
  requestAnimationFrame(tick);
}

playBtn.addEventListener('click', () => {
  if (elapsedMs >= TOTAL_MS) {
    elapsedMs = 0;
    playing = true;
  } else {
    playing = !playing;
  }
  syncUi();
});

restartBtn.addEventListener('click', () => {
  elapsedMs = 0;
  playing = true;
  drawFrame(ctx, 0);
  syncUi();
});

scrubber.addEventListener('input', (e) => {
  elapsedMs = Number(e.target.value);
  drawFrame(ctx, elapsedMs);
  syncUi();
});

downloadBtn.addEventListener('click', () => {
  if (mp4Url) {
    triggerDownload(mp4Url, 'Span-Showdown-Explainer.mp4');
    return;
  }
  if (cachedDownload) {
    triggerDownload(cachedDownload.url, cachedDownload.filename);
    return;
  }
  if (typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
    alert('Your browser does not support in-browser video recording.');
    return;
  }

  const candidates = [
    { mime: 'video/mp4;codecs=avc1', ext: 'mp4' },
    { mime: 'video/mp4', ext: 'mp4' },
    { mime: 'video/webm;codecs=vp9', ext: 'webm' },
    { mime: 'video/webm', ext: 'webm' },
  ];
  const chosen = candidates.find((c) => MediaRecorder.isTypeSupported(c.mime)) ?? {
    mime: '',
    ext: 'webm',
  };

  elapsedMs = 0;
  playing = true;
  drawFrame(ctx, 0);

  const stream = canvas.captureStream(30);
  const recorder = chosen.mime
    ? new MediaRecorder(stream, { mimeType: chosen.mime, videoBitsPerSecond: 3_500_000 })
    : new MediaRecorder(stream);
  activeRecorder = { recorder, stream };

  const chunks = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };
  recorder.onstop = () => {
    stream.getTracks().forEach((t) => t.stop());
    activeRecorder = null;
    stopSaveBtn.classList.add('hidden');
    exportStatus.classList.add('hidden');
    downloadBtn.disabled = false;

    const blob = new Blob(chunks, { type: chosen.mime || 'video/webm' });
    const url = URL.createObjectURL(blob);
    const filename = `Span-Showdown-Explainer.${chosen.ext}`;
    cachedDownload = { url, filename };
    downloadLabel.textContent = `Save Video (${(blob.size / (1024 * 1024)).toFixed(1)} MB)`;
    triggerDownload(url, filename);
  };

  downloadBtn.disabled = true;
  stopSaveBtn.classList.remove('hidden');
  exportStatus.classList.remove('hidden');
  recorder.start(250);

  const monitor = setInterval(() => {
    if (!activeRecorder) {
      clearInterval(monitor);
      return;
    }
    const pct = Math.round((elapsedMs / TOTAL_MS) * 100);
    exportText.textContent = `Recording video (${fmtTime(elapsedMs)} / ${fmtTime(TOTAL_MS)})… ${pct}%`;
    exportFill.style.width = `${pct}%`;
    if (elapsedMs >= TOTAL_MS && recorder.state === 'recording') {
      recorder.stop();
    }
  }, 200);
});

stopSaveBtn.addEventListener('click', () => {
  if (activeRecorder && activeRecorder.recorder.state === 'recording') {
    activeRecorder.recorder.stop();
  }
});

// Check if a pre-rendered MP4 exists at span-showdown.mp4 or public-site/span-showdown.mp4
async function detectRenderedMp4() {
  for (const candidate of ['span-showdown.mp4', 'public-site/span-showdown.mp4']) {
    try {
      const res = await fetch(candidate, { method: 'HEAD' });
      if (res.ok && res.headers.get('content-type')?.startsWith('video/')) {
        mp4Url = candidate;
        staticVideo.src = candidate;
        staticVideo.classList.remove('hidden');
        canvasPlayer.classList.add('hidden');
        const bytes = Number(res.headers.get('content-length'));
        const mbText = Number.isFinite(bytes) && bytes > 0 ? ` (${(bytes / (1024 * 1024)).toFixed(1)} MB)` : '';
        downloadLabel.textContent = `Download Video (MP4)${mbText}`;
        return;
      }
    } catch {
      // Fall back to canvas player
    }
  }
}

detectRenderedMp4();
drawFrame(ctx, 0);
syncUi();
requestAnimationFrame(tick);
