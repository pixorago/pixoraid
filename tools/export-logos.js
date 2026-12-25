#!/usr/bin/env node
/* Renders the SVG logos to transparent PNG and vector PDF in assets/exports/.
   Run from the repo root, then rebuild the downloads:
     node tools/export-logos.js && python3 tools/guide.py pack
   Needs Playwright with Chromium. */
const { chromium } = require('playwright'), fs = require('fs');
const NAMES = ['logo', 'logo-dark', 'wordmark', 'wordmark-dark'], W = 2400;
(async () => {
  fs.mkdirSync('assets/exports', { recursive: true });
  const b = await chromium.launch();
  await Promise.all(NAMES.filter(n => fs.existsSync(`assets/${n}.svg`)).map(async n => {
    const svg = fs.readFileSync(`assets/${n}.svg`, 'utf8').replace(/<metadata>[\s\S]*?<\/metadata>/, '');
    const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number), H = Math.round(W * h / w);
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.setContent(`<style>@page{margin:0;size:${w}px ${h}px}html,body{margin:0;background:transparent}svg{display:block;width:100vw;height:auto}@media print{svg{width:${w}px;height:${h}px}}</style>` + svg.slice(svg.indexOf('<svg')));
    await p.screenshot({ path: `assets/exports/${n}.png`, omitBackground: true });
    await p.pdf({ path: `assets/exports/${n}.pdf`, width: w + 'px', height: h + 'px', printBackground: true, pageRanges: '1' });
    console.log('exported', n, W + 'x' + H);
  }));
  // fingerprints of the source SVGs, so guide.py check can tell when the exports are out of date
  const src = {};
  for (const n of NAMES) if (fs.existsSync(`assets/${n}.svg`)) src[n] = require('crypto').createHash('sha256').update(fs.readFileSync(`assets/${n}.svg`)).digest('hex');
  fs.writeFileSync('assets/exports/source.json', JSON.stringify(src, null, 2) + '\n');
  await b.close();
})();
