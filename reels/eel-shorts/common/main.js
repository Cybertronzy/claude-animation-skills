// The grain stands still on purpose: moving grain made a 7-minute file over 1 GB.
// ---------- upright compositor (1080x1920) for Shorts cut from a long film: hook title on frame one, captions at y 1345 ----------
const canvas = document.getElementById('c'); canvas.width = W; canvas.height = H; const out = canvas.getContext('2d');
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
SHOTS.forEach((s, i) => { s.end = SHOTS[i + 1] ? SHOTS[i + 1].start : FILM_END; });
const DUR = FILM_END, TOTAL_FRAMES = Math.round(DUR * FPS);
const grain = [0, 1, 2, 3].map(k => { const g = document.createElement('canvas'); g.width = g.height = 256; const gc = g.getContext('2d'), d = gc.createImageData(256, 256), R = rng(k + 11); for (let i = 0; i < d.data.length; i += 4) { const v = R(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v > .5 ? 255 : 0; d.data[i + 3] = Math.abs(v - .5) * 9; } gc.putImageData(d, 0, 0); return g; });
const BUG = new Image(); BUG.src = '../../common/bug.png'; window.ASSETS_READY = new Promise(r => { BUG.onload = BUG.onerror = r; });
const vig = layer('vig', W, H, c => { const g = c.createRadialGradient(540, 900, 560, 540, 960, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,25,.34)'); c.fillStyle = g; c.fillRect(0, 0, W, H); });
const CHUNKS = (() => { const ph = []; WORDS.forEach((w, i) => { const p = WORDS[i - 1]; if (!p || p.line !== w.line || /[.,?!:;]$/.test(p.w)) ph.push([]); ph[ph.length - 1].push(w); }); const ch = []; ph.forEach(P => { let n = Math.ceil(P.length / 4), G; for (; ; n++) { G = []; for (let k = 0; k < n; k++) G.push(P.slice(Math.round(k * P.length / n), Math.round((k + 1) * P.length / n))); if (n >= P.length || G.every(g => g.map(w => w.w).join(' ').length <= 28)) break; } G.filter(g => g.length).forEach(g => ch.push({ text: g.map(w => w.w).join(' '), s: g[0].s, e: g[g.length - 1].e })); }); ch.forEach((c, i) => { const n = ch[i + 1]; c.e = n && n.s - c.e < .5 ? n.s : c.e + .3; }); return ch; })();
const capText = s => s.toLowerCase().replace(/[-\u2013\u2014]/g, ' ').replace(/\u2019/g, "'").replace(/\.(?!\d)/g, '').replace(/[^\p{L}\p{N}%'. ]/gu, '').replace(/\s+/g, ' ').trim();
const capHot = w => /[\d%]/.test(w) || (window.PUNCH || []).includes(w), CAP_Y = 1345, CAP_SIZE = 78, CAP_MAXW = 900;
function drawCaption(ctx, t, from = 0) {
  const c = CHUNKS.find(c => t >= c.s && t < c.e); if (!c || c.s < from - .01) return; const words = capText(c.text).split(' ').filter(Boolean); if (!words.length) return;
  const sc = .86 + .14 * backOut(clamp((t - c.s) / .1)); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(W / 2, CAP_Y); ctx.scale(sc, sc);
  let size = CAP_SIZE, ws, gap, total; const ms = () => { ctx.font = `700 ${size}px Poppins`; ws = words.map(w => ctx.measureText(w).width); gap = size * .3; total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1); }; ms(); if (total > CAP_MAXW) { size = Math.floor(size * CAP_MAXW / total); ms(); }
  for (const pass of [0, 1]) { let x = -total / 2; words.forEach((w, i) => { text(ctx, w, x + ws[i] / 2, pass ? 0 : 4, size, capHot(w) ? '#FFD166' : '#fff', '#111', pass ? 0 : 17, 'Poppins', 700); x += ws[i] + gap; }); } ctx.restore();
}
// the hook, on screen from the very first frame (it is also the thumbnail)
function hookTitle(ctx, t) { const h = window.HOOK; if (!h || t > h.until + .3) return; const o = easeIn(clamp((t - h.until) / .3)); id(ctx); ctx.save(); ctx.translate(540, (h.y || 330) - o * 700); ctx.rotate(-.025); const k = 1 + .05 * (1 - backOut(clamp(t / .25))); ctx.scale(k, k); let y = 0; h.lines.forEach(([s, col]) => { ctx.font = '700 100px Poppins'; const z = Math.min(h.max || 170, 100 * 920 / ctx.measureText(s).width); y += z * .56; text(ctx, s, 0, y, z, col || '#fff', INK, z * .2, 'Poppins', 700); y += z * .56; }); ctx.restore(); }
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
  if (BUG.complete && BUG.naturalWidth) { const w = 300, h = w * BUG.naturalHeight / BUG.naturalWidth; out.globalAlpha = .9; out.drawImage(BUG, W - w - 30, 56, w, h); out.globalAlpha = 1; }
  hookTitle(out, t); if (!window.NOCAP) drawCaption(out, t, window.HOOK ? (HOOK.cap || HOOK.until) : 0); // no captions while the hook title is up: one thing to read at a time
}
window.renderFrame = renderFrame; window.TOTAL_FRAMES = TOTAL_FRAMES; window.DUR = DUR; window.grab = (q = .93) => canvas.toDataURL('image/jpeg', q);
