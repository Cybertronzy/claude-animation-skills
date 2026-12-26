// The grain stands still on purpose: moving grain made a 7-minute file over 1 GB.
// ---------- wide-screen compositor (1920x1080, long films): shots, transitions, chapter titles, captions, grade ----------
const canvas = document.getElementById('c'); canvas.width = W; canvas.height = H; const out = canvas.getContext('2d');
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
SHOTS.forEach((s, i) => { s.end = SHOTS[i + 1] ? SHOTS[i + 1].start : FILM_END; });
const DUR = FILM_END, TOTAL_FRAMES = Math.round(DUR * FPS);
const grain = [0, 1, 2, 3].map(k => { const g = document.createElement('canvas'); g.width = g.height = 256; const gc = g.getContext('2d'), d = gc.createImageData(256, 256), R = rng(k + 11); for (let i = 0; i < d.data.length; i += 4) { const v = R(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v > .5 ? 255 : 0; d.data[i + 3] = Math.abs(v - .5) * 9; } gc.putImageData(d, 0, 0); return g; });
const BUG = new Image(); BUG.src = 'bug.png'; window.ASSETS_READY = new Promise(r => { BUG.onload = BUG.onerror = r; });
const vig = layer('vig', W, H, c => { c.setTransform(1, 0, 0, .62, 0, 205); const g = c.createRadialGradient(960, 540, 620, 960, 540, 1240); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,25,.36)'); c.fillStyle = g; c.fillRect(0, -600, W, 2400); });
const CHUNKS = (() => { const ph = []; WORDS.forEach((w, i) => { const p = WORDS[i - 1]; if (!p || p.line !== w.line || /[.,?!:;]$/.test(p.w)) ph.push([]); ph[ph.length - 1].push(w); }); const ch = []; ph.forEach(P => { let n = Math.ceil(P.length / 4), G; for (; ; n++) { G = []; for (let k = 0; k < n; k++) G.push(P.slice(Math.round(k * P.length / n), Math.round((k + 1) * P.length / n))); if (n >= P.length || G.every(g => g.map(w => w.w).join(' ').length <= 28)) break; } G.filter(g => g.length).forEach(g => ch.push({ text: g.map(w => w.w).join(' '), s: g[0].s, e: g[g.length - 1].e })); }); ch.forEach((c, i) => { const n = ch[i + 1]; c.e = n && n.s - c.e < .5 ? n.s : c.e + .3; }); return ch; })();
const capText = s => s.toLowerCase().replace(/[-\u2013\u2014]/g, ' ').replace(/\u2019/g, "'").replace(/\.(?!\d)/g, '').replace(/[^\p{L}\p{N}%'. ]/gu, '').replace(/\s+/g, ' ').trim();
const capHot = w => /[\d%]/.test(w) || (window.PUNCH || []).includes(w), CAP_Y = 988, CAP_SIZE = 64, CAP_MAXW = 1500;
function drawCaption(ctx, t) {
  const c = CHUNKS.find(c => t >= c.s && t < c.e); if (!c) return; const words = capText(c.text).split(' ').filter(Boolean); if (!words.length) return;
  const sc = .86 + .14 * backOut(clamp((t - c.s) / .1)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, CAP_Y); ctx.scale(sc, sc);
  ctx.font = `700 ${CAP_SIZE}px Poppins`; const ws = words.map(w => ctx.measureText(w).width), gap = CAP_SIZE * .3, total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  for (const pass of [0, 1]) { let x = -total / 2; words.forEach((w, i) => { text(ctx, w, x + ws[i] / 2, pass ? 0 : 3, CAP_SIZE, capHot(w) ? '#FFD166' : '#fff', '#111', pass ? 0 : 15, 'Poppins', 700); x += ws[i] + gap; }); } ctx.restore();
}
// chapter title: slides in over the first moments of a chapter, out before the voice starts
function chapterCard(ctx, t) { const c = (window.CHAPTERS || []).find(c => t >= c.s && t < c.e); if (!c) return; const a = backOut(clamp((t - c.s) / .3)), b = easeIn(clamp((t - c.e + .28) / .28)); id(ctx); ctx.save(); ctx.translate(lerp(-1100, 0, a) - b * 1200, 0); ctx.translate(110, 830); ctx.rotate(-.025); ctx.fillStyle = 'rgba(20,8,30,.4)'; ctx.font = '700 104px Poppins'; const w = Math.max(ctx.measureText(c.title).width, 420) + 110; ctx.fillRect(14, -88, w, 200); rrect(ctx, 0, -168, 400, 96, [22, 22, 0, 0]); fillStroke(ctx, '#d81e3a', 10); text(ctx, c.tab, 200, -118, 52, '#fff', INK, 0); rrect(ctx, 0, -100, w, 196, 14); fillStroke(ctx, '#f3e3bd', 11); text(ctx, c.title, 55, 4, 104, '#2b2350', INK, 0, 'Poppins', 700, 'left'); ctx.restore(); }
function renderShot(ctx, i, t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.save(); SHOTS[i].draw(ctx, t - SHOTS[i].start, t); ctx.restore(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
function renderFrame(f) {
  const t = Math.min(f / FPS, DUR - 1e-3); let i = SHOTS.findIndex(s => t >= s.start && t < s.end); if (i < 0) i = t < SHOTS[0].start ? 0 : SHOTS.length - 1; const s = SHOTS[i], T = .22; id(out); out.globalAlpha = 1;
  const inn = s.tr, nx = SHOTS[i + 1], o = nx && nx.tr; let dx = 0, bl = 0;
  if (o === 'whip' && t > s.end - T) { const p = easeIn((t - s.end + T) / T); dx = -p * 620; bl = p * 340; } if (inn === 'whip' && i && t < s.start + T) { const p = 1 - easeOut((t - s.start) / T); dx = p * 620; bl = p * 340; }
  if (bl > 3) { renderShot(bctx, i, t); for (let k = 0; k < 9; k++) { out.globalAlpha = 1 / (k + 1); const x = dx + (k / 8 - .5) * bl; out.drawImage(buf, x, 0); if (x > 0) out.drawImage(buf, x - W, 0); else out.drawImage(buf, x + W, 0); } out.globalAlpha = 1; }
  else renderShot(out, i, t);
  if (i && inn === 'fade' && t < s.start + .5) { renderShot(bctx, i - 1, s.start - 1e-3); id(out); out.globalAlpha = 1 - ease((t - s.start) / .5); out.drawImage(buf, 0, 0); out.globalAlpha = 1; }
  if (i && inn === 'wave' && t < s.start + .6) { const p = ease((t - s.start) / .6); renderShot(bctx, i - 1, s.start - 1e-3); id(out); const x0 = lerp(-160, W + 160, p), P = () => { out.beginPath(); out.moveTo(W + 400, -20); for (let y = -20; y <= H + 20; y += 30) out.lineTo(x0 + Math.sin(y * .016 + t * 9) * 70 + Math.sin(y * .04) * 20, y); out.lineTo(W + 400, H + 20); out.closePath(); }; out.save(); P(); out.clip(); out.drawImage(buf, 0, 0); out.restore(); P(); out.lineWidth = 46; out.strokeStyle = '#eafcff'; out.stroke(); }
  id(out); out.drawImage(vig, 0, 0); const g = grain[0]; for (let x = 0; x < W; x += 256) for (let y = 0; y < H; y += 256) out.drawImage(g, x, y);
  if (BUG.complete && BUG.naturalWidth) { const w = 250, h = w * BUG.naturalHeight / BUG.naturalWidth; out.globalAlpha = .8 * clamp(t / .4); out.drawImage(BUG, W - w - 26, H - h - 20, w, h); out.globalAlpha = 1; }
  chapterCard(out, t); drawCaption(out, t);
}
window.renderFrame = renderFrame; window.TOTAL_FRAMES = TOTAL_FRAMES; window.DUR = DUR; window.grab = (q = .93) => canvas.toDataURL('image/jpeg', q);
