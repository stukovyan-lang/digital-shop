import Link from 'next/link';

export type Crumb = { name: string; href: string };

/** Хлебные крошки. Последний пункт — текущая страница (без ссылки). JSON-LD — в JsonLd. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Хлебные крошки" className="text-sm text-muted">
      <ol className="flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.href} className="text-muted no-underline hover:text-white">
                    {c.name}
                  </Link>
                  <span aria-hidden>›</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
