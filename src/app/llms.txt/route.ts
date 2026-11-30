import { PH } from '@/config/placeholders';
import { site } from '@/config/site';
import { allFaq } from '@/data/faq';
import { guides } from '@/data/guides';
import { categories, products } from '@/data/products';
import { categorySeo, productSeo } from '@/data/seo';

/** /llms.txt — короткая карта сайта в Markdown для AI-ассистентов (llmstxt.org). */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.tagline}`,
    '',
    'Товары выдаются автоматически или через менеджера в Telegram (способ указан на странице товара). Для заказа нужны только данные получателя: Telegram username, логин Steam, email или username Discord.',
    '',
    ...categories.flatMap((c) => [
      `## ${categorySeo[c.id].h1}`,
      '',
      ...products
        .filter((p) => p.category === c.id)
        .map(
          (p) =>
            `- [${p.name}](${u(`/product/${p.slug}`)}): ${productSeo[p.slug]?.description ?? p.description}`,
        ),
      '',
    ]),
    '## Гайды',
    '',
    ...guides.map((g) => `- [${g.h1}](${u(`/guides/${g.slug}`)}): ${g.description}`),
    '',
    '## FAQ',
    '',
    ...allFaq.map((f) => `- ${f.q} ${f.a}`),
    `- Подробнее: ${u('/faq')}`,
    '',
    '## О магазине',
    '',
    `- [О магазине и контакты](${u('/about')})`,
    `- Поддержка в Telegram: ${site.supportUrl === '#' ? PH.SUPPORT : site.supportUrl}`,
    `- ${site.disclaimer}`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
