// Превью вариантов текстового логотипа (не часть сайта). node gen.mjs → options.html
import { writeFileSync } from 'node:fs';
const F = '../../../src/assets/fonts/';
const defs = `<svg width="0" height="0" style="position:absolute"><defs>
<linearGradient id="l" x1="95" y1="22" x2="30" y2="178" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F0F6FF"/><stop offset="18%" stop-color="#3B82F6"/><stop offset="58%" stop-color="#1D4ED8"/><stop offset="100%" stop-color="#1E3A8A"/></linearGradient>
<linearGradient id="r" x1="100" y1="22" x2="170" y2="178" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#2563EB"/><stop offset="35%" stop-color="#4C1D95"/><stop offset="72%" stop-color="#86198F"/><stop offset="100%" stop-color="#BE185D"/></linearGradient>
<linearGradient id="f" x1="100" y1="30" x2="112" y2="110" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#090D16" stop-opacity=".58"/><stop offset="100%" stop-color="#3B0764" stop-opacity="0"/></linearGradient></defs></svg>`;
const mark = (h, extra = '') => `<svg viewBox="32 22 136 156" height="${h}" width="${(h * 136) / 156}" fill="none" style="display:block;flex:none;${extra}"><path d="M100 22 C126 66 152 120 168 178 C144 138 122 110 98 94 C98 68 99 44 100 22 Z" fill="url(#r)"/><path d="M100 22 C108 48 112 76 108 102 C104 99 101 96 98 94 C98 68 99 44 100 22 Z" fill="url(#f)"/><path d="M100 22 C74 66 48 120 32 178 C56 138 78 110 100 95 C101 68 101 44 100 22 Z" fill="url(#l)"/></svg>`;
const GR = 'background:linear-gradient(100deg,#4F8DF7,#9B6BF2 55%,#F0488B);-webkit-background-clip:text;background-clip:text;color:transparent';
// h — высота знака, fs — кегль
const lock = {
  A: (h, fs) => `<div class="lock" style="gap:${h * 0.38}px">${mark(h)}<span class="w" style="font-size:${fs}px">AIveyan</span></div>`,
  B: (h, fs) => `<div class="lock" style="gap:${fs * 0.06}px">${mark(h * 0.92, `margin-right:${fs*0.04}px`)}<span class="w" style="font-size:${fs}px">Iveyan</span></div>`,
  C: (h, fs) => `<div class="lock" style="gap:${h * 0.38}px">${mark(h)}<span class="w" style="font-size:${fs}px"><span style="${GR}">AI</span>veyan</span></div>`,
};
const names = { A: 'A · знак + «AIveyan»', B: 'B · знак вместо первой «A»', C: 'C · «AI» градиентом знака' };
const css = `
@font-face{font-family:U;src:url(${F}unbounded-latin-800-normal.woff);font-weight:800;unicode-range:U+0000-00FF}@font-face{font-family:U;src:url(${F}unbounded-cyrillic-800-normal.woff);font-weight:800;unicode-range:U+0400-04FF}
*{box-sizing:border-box}body{margin:0;background:#07060D;color:#F4F2FF;font-family:U,sans-serif}
.w{font-family:U;font-weight:800;letter-spacing:-.02em;line-height:1}
.lock{display:flex;align-items:center}
.bgp{background:radial-gradient(700px 500px at 90% -10%,rgba(59,130,246,.35),transparent 60%),radial-gradient(700px 500px at 0% 10%,rgba(255,46,136,.32),transparent 60%),#07060D}
.cap{font:600 14px system-ui;color:#A8A3C2;margin:0 0 10px 4px}
.hdr{display:flex;align-items:center;justify-content:space-between;height:64px;padding:0 18px;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
.nav{display:flex;gap:28px;font:500 14px system-ui;color:#A8A3C2}
.btns{display:flex;gap:8px}.b{font:600 14px system-ui;padding:11px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.12)}
.b.p{background:linear-gradient(100deg,#E0106F,#2563EB);border:0}
.og{width:1200px;height:630px;padding:72px;display:flex;flex-direction:column;justify-content:space-between}
`;
const header = (k) => `<div style="margin-bottom:26px"><p class="cap">${names[k]}</p><div class="hdr">${lock[k](30, 19)}<div class="nav"><span>Каталог</span><span>FAQ</span></div><div class="btns"><span class="b">Кабинет</span><span class="b p">Корзина · 0</span></div></div></div>`;
const og = (k) => `<div><p class="cap" style="font-size:22px">${names[k]}</p><div class="og bgp" style="transform-origin:0 0;border-radius:24px">${lock[k](64, 36)}<div><div class="w" style="font-size:84px;line-height:1.05">Пополняй и подписывайся</div></div></div></div>`;
writeFileSync('header.html', `<!doctype html><meta charset=utf-8><style>${css}body{padding:28px;width:1240px}</style>${defs}${['A','B','C'].map(header).join('')}`);
writeFileSync('og.html', `<!doctype html><meta charset=utf-8><style>${css}body{padding:24px;width:1248px}</style>${defs}${['A','B','C'].map(og).join('<div style="height:26px"></div>')}`);
