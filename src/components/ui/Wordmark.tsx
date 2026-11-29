import { site } from '@/config/site';
import { cn } from '@/lib/cn';

/** Текстовая часть логотипа: «AI» градиентом знака, остальное — обычным цветом. */
export function Wordmark({ className }: { className?: string }) {
  const rest = site.name.replace(/^AI/, '');
  return (
    <span className={cn('nx-display font-bold', className)}>
      <span className="nx-wm-ai">AI</span>
      {rest}
    </span>
  );
}
