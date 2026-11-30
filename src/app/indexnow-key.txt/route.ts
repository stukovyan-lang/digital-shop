/**
 * Ключ IndexNow (keyLocation для scripts/indexnow.mjs). Ключ — в env INDEXNOW_KEY;
 * без него 404. Сам ключ не секрет: протокол требует, чтобы он был публичным.
 */
export function GET() {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return new Response('Not found', { status: 404 });
  return new Response(key, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
