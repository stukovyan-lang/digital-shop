import { useId } from 'react';
import { cn } from '@/lib/cn';

export type AccordionItem = { id: string; q: string; a: string };

/**
 * Нативные <details>/<summary>: ответы в серверном HTML без hidden, работает без JS.
 * Общий name — открыт один пункт за раз (exclusive accordion; старые браузеры просто
 * разрешат несколько). Подходит и для серверных, и для клиентских компонентов.
 */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const name = useId();
  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {items.map((it) => (
        <details key={it.id} name={name} className="nx-glass group rounded-nx-18">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold [&::-webkit-details-marker]:hidden">
            <span>{it.q}</span>
            <span
              aria-hidden
              className="shrink-0 text-xl text-pink-t transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="nx-acc-body px-5 pb-5 text-muted">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
