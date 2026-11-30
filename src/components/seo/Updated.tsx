const fmt = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** «Обновлено 30 ноября 2026». date — 'YYYY-MM-DD'. */
export function Updated({ date, className }: { date: string; className?: string }) {
  return (
    <p className={className ?? 'text-sm text-muted'}>
      Обновлено <time dateTime={date}>{fmt.format(new Date(`${date}T00:00:00Z`))}</time>
    </p>
  );
}
