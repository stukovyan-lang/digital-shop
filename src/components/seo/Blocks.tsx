import type { ReactNode } from 'react';
import { Accordion } from '@/components/ui/Accordion';
import type { QA } from '@/data/seo';

/** Серверные блоки для SEO-контента: заголовок секции, списки, таблица фактов, FAQ. */
export function Block({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="nx-glass rounded-nx-24 p-6 sm:p-8">
      <h2 id={id} className="nx-display text-lg font-bold sm:text-xl">
        {title}
      </h2>
      <div className="mt-4 grid gap-3 text-muted">{children}</div>
    </section>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="grid list-none gap-3 p-0">
      {items.map((s, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden
            className="nx-display grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
            style={{ background: 'var(--nx-grad)' }}
          >
            {i + 1}
          </span>
          <span className="pt-0.5">{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid list-disc gap-2 pl-5 marker:text-pink-t">
      {items.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ul>
  );
}

export function FactTable({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="border-b border-line text-left">
          <th scope="col" className="py-2 pr-4 font-semibold text-ink">
            {head[0]}
          </th>
          <th scope="col" className="py-2 font-semibold text-ink">
            {head[1]}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, v], i) => (
          <tr key={i} className="border-b border-line last:border-0">
            <th scope="row" className="py-2 pr-4 text-left font-normal">
              {k}
            </th>
            <td className="py-2 font-semibold text-ink">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function QAList({ items }: { items: QA[] }) {
  return <Accordion items={items.map((it, i) => ({ id: String(i), ...it }))} />;
}
