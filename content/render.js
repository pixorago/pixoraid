#!/usr/bin/env node
/* Renders content/posts.js to 1080x1350 PNGs. Run from the repo root:  node content/render.js [outDir]
   Header, headline and footer positions are the ones measured in brand.js (post). */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const posts = require('./posts.js'), out = process.argv[2] || 'content/2027-01', total = posts.length + posts.next.length;
const uri = (f, m) => `data:${m};base64,` + fs.readFileSync(f).toString('base64');
const svg = f => uri(f, 'image/svg+xml');
const e = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const face = (n, w, f, r = '') => `@font-face{font-family:'${n}';font-weight:${w};src:url(${uri('assets/fonts/' + f + '.woff2', 'font/woff2')})${r}}`;
const AR = ';unicode-range:U+20-22,U+27-29,U+2C-2E,U+3A-3B,U+AB,U+BB,U+600-6FF,U+2010-2014,U+FB50-FEFF';
const css = [[500, 'Medium'], [700, 'Bold'], [800, 'ExtraBold']].map(([w, n]) => face('Cairo', w, 'Cairo-' + n, AR)).join('') + [[500, 'Medium'], [600, 'SemiBold'], [700, 'Bold']].map(([w, n]) => face('Poppins', w, 'Poppins-' + n)).join('') + `
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;overflow:hidden;background:#141414;color:#fff;font:500 31px/50px Cairo,Poppins;direction:rtl;position:relative}
body::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 38% at 50% 72%,rgba(244,209,63,.10),rgba(244,209,63,.045) 50%,transparent)}
body>*{position:absolute}.n{left:97px;top:92px;font:500 23px/34px Poppins;letter-spacing:3.1px;color:#7f7f7f;direction:ltr}
.wm{width:162.5px;right:92.8px;top:94.3px}.l{right:97px;top:254px;font-weight:700;font-size:30px;line-height:50px;color:#f4d13f;display:flex;align-items:center;gap:20px}.l::after{content:"";width:56px;height:3px;background:#f4d13f}
.h{right:97px;top:303.7px;font-weight:800;white-space:nowrap;line-height:1.417}.h b{display:block;font-weight:800;color:#f4d13f}
.en{right:97px;font:600 28px/42px Poppins;color:#9a9a9a;direction:ltr;white-space:nowrap}.body{right:97px;width:700px;color:#d6d6d6}
.f{right:97px;top:1231px;font-weight:700;font-size:22.2px;line-height:42px;color:#9a9a9a}.fe{left:97px;top:1243px;font:500 16.5px/24px Poppins;letter-spacing:6.75px;color:#707070;direction:ltr}
.v{left:97px;right:97px;bottom:160px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}.t{height:250px;border-radius:40px;background:#202020;display:grid;place-items:center;overflow:hidden;position:relative;box-shadow:0 18px 40px rgba(0,0,0,.4)}
.t.w{background:#fff}.t img{width:300px}.sw{position:absolute;inset:0;display:flex;direction:ltr}.sw i{height:100%}
.ty{display:flex;align-items:baseline;gap:44px;direction:ltr;font-size:120px;line-height:200px}.ty span{font-family:Poppins;font-weight:700}.ty em{font-style:normal;font-weight:800;color:#f4d13f}
.row{display:grid;grid-template-columns:86px 190px 1fr;direction:ltr;align-items:center;height:106px;border-top:1px solid rgba(244,209,63,.2)}.row i{font:700 38px/1 Poppins;color:#f4d13f}.row u{text-decoration:none;font:500 15px/1 Poppins;letter-spacing:3px;color:#7f7f7f}.row p{direction:rtl;line-height:42px}.row b{display:block;font-weight:800;font-size:33px}.row small{font-size:25px;color:#bdbdbd}
.c{position:relative;background:#202020;border-radius:36px;box-shadow:0 18px 40px rgba(0,0,0,.4);display:flex;align-items:center}.c::before{content:"";position:absolute;right:0;top:24px;bottom:24px;width:7px;border-radius:7px;background:#f4d13f}
.ck{height:116px;padding:0 44px;gap:32px;font-weight:700;font-size:33px}.ck+.ck{margin-top:20px}.ck i{width:46px;height:46px;border:3px solid #f4d13f;border-radius:14px;flex:none}
.bar{display:flex;gap:14px;margin-bottom:36px}.bar i{flex:1;height:10px;border-radius:9px;background:#3a3a3a}.bar i:first-child{background:#f4d13f}
.q{height:130px;padding:0 48px;font-weight:800;font-size:42px}.lk{height:36px;position:relative}.lk::before{content:"";position:absolute;left:70px;top:0;bottom:0;border-left:3px dotted #f4d13f}.lk::after{content:"";position:absolute;left:64px;top:11px;width:14px;height:14px;border-radius:50%;background:#f4d13f}
.src{font-weight:800;font-size:46px;line-height:66px;margin-bottom:28px}.cm{display:block;padding:32px 48px 34px}.cm+.cm{margin-top:24px}.cm small{display:block;font-weight:700;font-size:26px;line-height:44px;color:#9a9a9a}.cm p{font:600 34px/50px Poppins;direction:ltr;text-align:left;margin-top:6px}.cm.off{box-shadow:none;background:transparent;border:2px solid #3a3a3a}.cm.off::before{display:none}.cm.off p{color:#9a9a9a}.cm.on small{color:#f4d13f}
.wr{height:112px;padding:0 48px;justify-content:space-between}.wr+.wr{margin-top:20px}.wr b{font-weight:800;font-size:40px}.pill{border:1.5px solid rgba(244,209,63,.6);border-radius:60px;font-weight:700;font-size:25px;line-height:44px;padding:4px 26px}`;
const visual = {
  system: () => `<div class="grid"><div class="t"><img src="${svg('assets/logo.svg')}"></div><div class="t" style="border:2px solid #3a3a3a"><div class="sw"><i style="flex:66;background:#141414"></i><i style="flex:29;background:#202020;border-left:2px solid #3a3a3a"></i><i style="flex:14;background:#f4d13f"></i><i style="flex:8;background:#fff"></i></div></div><div class="t"><div class="ty"><span>Aa</span><em>أب</em></div></div><div class="t"><svg viewBox="-98 -34 995 468" width="400"><rect x="-98" y="-34" width="995" height="468" fill="#f4d13f" opacity=".12"/><rect x="35" y="99" width="730" height="201" fill="#202020" stroke="#f4d13f" stroke-width="2.5" stroke-dasharray="9 8"/><image href="${svg('assets/logo.svg')}" x="15" y="79" width="770" height="243"/></svg></div></div>`,
  list: p => p.items.map((x, i) => `<div class="row"><i>0${i + 1}</i><u>${x[2]}</u><p><b>${x[0]}</b><small>${x[1]}</small></p></div>`).join(''),
  checks: p => p.items.map(x => `<div class="c ck"><i></i>${x}</div>`).join(''),
  stage: p => `<div class="bar">${'<i></i>'.repeat(6)}</div>` + p.items.map(x => `<div class="c q">${x}</div>`).join('<div class="lk"></div>'),
  compare: () => `<div class="src">«ابنِ علامة يتعرّف عليها الناس.»</div><div class="c cm off"><small>مترجمة حرفياً</small><p>Build a mark that people get to know.</p></div><div class="c cm on"><small>مكتوبة</small><p>Build a brand people recognize.</p></div>`,
  written: p => p.items.map(x => `<div class="c wr"><b>${x[0]}</b><span class="pill">${x[1]} كتابةً</span></div>`).join('')
};
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); let bad = 0;
  await Promise.all(posts.map(async p => {
    const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
    await pg.setContent(`<html lang="ar"><style>${css}</style><div class="n">${p.id} / ${total}</div><img class="wm" src="${svg('assets/wordmark.svg')}"><div class="l">${e(p.label)}</div><div class="h" style="font-size:84px">${e(p.a)}<b>${e(p.b)}</b></div><div class="en">${e(p.en)}</div>${p.body ? `<div class="body">${e(p.body)}</div>` : ''}<div class="v">${visual[p.visual](p)}</div><div class="f">بيكسورا · وكالة رقمية</div><div class="fe">DIGITAL AGENCY</div>`);
    const issues = await pg.evaluate(async () => {
      await document.fonts.ready; const q = s => document.querySelector(s), h = q('.h'), o = []; let s = 84;
      while (h.offsetWidth > 886 && s > 72) h.style.fontSize = --s + 'px';
      if (h.offsetWidth > 886) o.push('headline too wide');
      let y = h.offsetTop + h.offsetHeight + 34; q('.en').style.top = y + 'px'; y += 42;
      if (q('.en').offsetWidth > 886) o.push('English line too wide');
      const bd = q('.body'); if (bd) { bd.style.top = y + 8 + 'px'; y += 8 + bd.offsetHeight; if (bd.offsetHeight > 100) o.push('body over two lines') }
      if (q('.v').offsetTop < y + 24) o.push('visual overlaps text by ' + (y + 24 - q('.v').offsetTop));
      document.querySelectorAll('.v *').forEach(n => { if (n.scrollWidth > n.clientWidth + 2 && n.clientWidth) o.push('overflow ' + n.className) });
      return { s, gap: q('.v').offsetTop - y, o };
    });
    await pg.screenshot({ path: path.join(out, `pixora-${p.id}.png`) });
    console.log(p.id, 'headline', issues.s, 'gap', Math.round(issues.gap), issues.o.join('; ') || 'ok'); bad += issues.o.length;
  }));
  await b.close(); process.exit(bad ? 1 : 0);
})();
