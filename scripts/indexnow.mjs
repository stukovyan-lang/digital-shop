#!/usr/bin/env node
/**
 * IndexNow: отправляет URL из sitemap в api.indexnow.org (оттуда — Bing, Яндекс и др.).
 * Запускать после прод-деплоя: `npm run indexnow` (или `npm run deploy:prod`).
 *
 * Env: INDEXNOW_KEY (8–128 символов [a-zA-Z0-9-]), SITE_URL (по умолчанию https://aiveyan.com).
 * Ничего не отправляет, если на живом сайте robots.txt закрыт (Disallow: / для *) —
 * то есть пока NEXT_PUBLIC_ALLOW_INDEXING не включён в Production.
 */
const site = (process.env.SITE_URL ?? 'https://aiveyan.com').replace(/\/$/, '');
const key = process.env.INDEXNOW_KEY;
const dry = process.argv.includes('--dry-run');

if (!key) {
  console.log('indexnow: INDEXNOW_KEY не задан — пропускаю');
  process.exit(0);
}

const robots = await fetch(`${site}/robots.txt`).then((r) => r.text());
if (/User-Agent:\s*\*\s*\nDisallow:\s*\/\s*$/im.test(robots) && !/Allow:\s*\//i.test(robots)) {
  console.log('indexnow: сайт закрыт от индексации (robots.txt) — пропускаю');
  process.exit(0);
}

const remoteKey = await fetch(`${site}/indexnow-key.txt`).then((r) => (r.ok ? r.text() : ''));
if (remoteKey.trim() !== key) {
  console.error('indexnow: /indexnow-key.txt не совпадает с INDEXNOW_KEY (env в Vercel?)');
  process.exit(1);
}

const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const index = await fetch(`${site}/sitemap.xml`).then((r) => r.text());
// дочерние sitemap читаем с хоста SITE_URL (удобно для проверки локально/на превью)
const sub = (u) => `${site}${new URL(u).pathname}`;
const urls = (
  await Promise.all(
    locs(index).map((u) =>
      fetch(sub(u))
        .then((r) => r.text())
        .then(locs),
    ),
  )
).flat();

const body = {
  host: new URL(site).host,
  key,
  keyLocation: `${site}/indexnow-key.txt`,
  urlList: urls,
};
console.log(`indexnow: ${urls.length} URL`);
if (dry) {
  console.log(urls.join('\n'));
  process.exit(0);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
console.log(`indexnow: ответ ${res.status} ${res.statusText}`);
process.exit(res.ok ? 0 : 1);
