// Генерирует иконки сайта из знака (design/logo). Запуск: node scripts/make-icons.mjs
// Для маленьких размеров (≤48 px) используется «утолщённая» версия знака: обводка того же градиента,
// иначе тонкие кончики крыльев пропадают.
import { writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const BG = '#07060D';
const defs = `<defs>
<linearGradient id="l" x1="95" y1="22" x2="30" y2="178" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#F0F6FF"/><stop offset="18%" stop-color="#3B82F6"/><stop offset="58%" stop-color="#1D4ED8"/><stop offset="100%" stop-color="#1E3A8A"/></linearGradient>
<linearGradient id="r" x1="100" y1="22" x2="170" y2="178" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#2563EB"/><stop offset="35%" stop-color="#4C1D95"/><stop offset="72%" stop-color="#86198F"/><stop offset="100%" stop-color="#BE185D"/></linearGradient>
<linearGradient id="f" x1="100" y1="30" x2="112" y2="110" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#090D16" stop-opacity="0.58"/><stop offset="100%" stop-color="#3B0764" stop-opacity="0"/></linearGradient>
</defs>`;
const R = 'M100 22 C126 66 152 120 168 178 C144 138 122 110 98 94 C98 68 99 44 100 22 Z';
const F = 'M100 22 C108 48 112 76 108 102 C104 99 101 96 98 94 C98 68 99 44 100 22 Z';
const L = 'M100 22 C74 66 48 120 32 178 C56 138 78 110 100 95 C101 68 101 44 100 22 Z';

/** quadrat 200×200: фон, знак по центру. markH — высота знака в единицах 200; thick — обводка */
const icon = ({ markH, thick, radius }) => {
  const s = markH / 156;
  const tx = 100 - 100 * s; // центр знака по x = 100
  const ty = 100 - 100 * s; // центр по y = 100 (знак 22..178)
  const stroke = thick
    ? (c) => ` stroke="url(#${c})" stroke-width="${thick}" stroke-linejoin="round"`
    : () => '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${defs}
<rect width="200" height="200" rx="${radius}" fill="${BG}"/>
<g transform="translate(${tx} ${ty}) scale(${s})">
<path d="${R}" fill="url(#r)"${stroke('r')}/>
<path d="${F}" fill="url(#f)"/>
<path d="${L}" fill="url(#l)"${stroke('l')}/></g></svg>`;
};

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer();

// вкладка браузера: утолщённая версия, знак крупно
const small = icon({ markH: 150, thick: 9, radius: 44 });
writeFileSync('src/app/icon.svg', small);

// apple-touch-icon и иконки манифеста: знак с отступами на #07060D, без скруглений (ОС скруглит сама)
const big = icon({ markH: 112, thick: 0, radius: 0 });
mkdirSync('public/icons', { recursive: true });
writeFileSync('src/app/apple-icon.png', await png(big, 180));
writeFileSync('public/icons/icon-192.png', await png(big, 192));
writeFileSync('public/icons/icon-512.png', await png(big, 512));

// favicon.ico (PNG внутри ICO) для Safari и старых клиентов: 16 + 32
const sizes = [16, 32];
const imgs = await Promise.all(sizes.map((s) => png(small, s)));
const head = Buffer.alloc(6 + 16 * imgs.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(imgs.length, 4);
let off = head.length;
imgs.forEach((b, i) => {
  const o = 6 + i * 16;
  head[o] = sizes[i];
  head[o + 1] = sizes[i];
  head.writeUInt16LE(1, o + 4);
  head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(b.length, o + 8);
  head.writeUInt32LE(off, o + 12);
  off += b.length;
});
writeFileSync('src/app/favicon.ico', Buffer.concat([head, ...imgs]));

// превью для проверки читаемости (не коммитится)
mkdirSync('/tmp/icon-check', { recursive: true });
for (const s of [16, 32, 48]) writeFileSync(`/tmp/icon-check/small-${s}.png`, await png(small, s));
for (const s of [16, 32, 48])
  writeFileSync(
    `/tmp/icon-check/flat-${s}.png`,
    await png(icon({ markH: 150, thick: 0, radius: 44 }), s),
  );
