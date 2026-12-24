#!/usr/bin/env node
/* Measures the visible ink of logo files (SVG or PNG) and prints JSON.
   Coordinates are on a canvas 1000 units wide.   node tools/measure-logo.js logo.svg [...]   Needs Playwright. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const MIME = { '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), out = {};
  for (const f of process.argv.slice(2)) {
    let src = fs.readFileSync(f), svg = path.extname(f).toLowerCase() === '.svg', ratio = null;
    if (svg) {
      const t = src.toString('utf8'), tag = t.match(/<svg\b[^>]*>/)[0], vb = tag.match(/viewBox="([^"]+)"/);
      const at = n => parseFloat((tag.match(new RegExp('\\s' + n + '="([\\d.]+)')) || [])[1]);
      const d = vb ? vb[1].trim().split(/[\s,]+/).map(Number).slice(2) : [at('width'), at('height')];
      if (!(d[0] > 0 && d[1] > 0)) { out[f] = { error: 'no viewBox or size' }; continue }
      ratio = d[1] / d[0];
      if (/<text\b/.test(t)) out[f] = { text: true };
    }
    const r = await p.evaluate(async ([u, ratio]) => {
      const im = new Image(); im.src = u; await im.decode();
      const W = 1600, H = Math.round(W * (ratio || im.naturalHeight / im.naturalWidth)), c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, W, H);
      const d = x.getImageData(0, 0, W, H).data; let a = W, b = H, e = -1, g = -1, sum = 0, n = 0;
      for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) { const k = (y * W + i) * 4; if (d[k + 3] > 24) { if (i < a) a = i; if (i > e) e = i; if (y < b) b = y; if (y > g) g = y; sum += .2126 * d[k] + .7152 * d[k + 1] + .0722 * d[k + 2]; n++ } }
      const s = 1000 / W, q = v => Math.round(v * s * 10) / 10;
      return { img: [0, 0, 1000, q(H)], box: n ? [q(a), q(b), q(e - a + 1), q(g - b + 1)] : null, opaque: [0, W - 1, (H - 1) * W, H * W - 1].every(k => d[k * 4 + 3] > 250), light: n ? sum / n / 255 : 0 };
    }, [`data:${MIME[path.extname(f).toLowerCase()] || 'image/png'};base64,` + src.toString('base64'), ratio]);
    out[f] = Object.assign(out[f] || {}, r);
  }
  await b.close(); console.log(JSON.stringify(out));
})().catch(e => { console.error(e.message); process.exit(1) });
