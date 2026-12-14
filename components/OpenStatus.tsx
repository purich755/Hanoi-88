'use client';
import { useEffect, useState } from 'react';
import { facts } from '@/lib/facts';

// Статус по уфимскому времени (UTC+5), считается в браузере. До гидратации строка пустая,
// место под неё зарезервировано в вёрстке.
export function ufaNow(d = new Date()) {
  const ufa = new Date(d.getTime() + (d.getTimezoneOffset() + 300) * 60000);
  return ufa.getHours() + ufa.getMinutes() / 60;
}

export default function OpenStatus({ className }: { className?: string }) {
  const [t, setT] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setT(ufaNow());
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  if (t === null) return <span className={className} />;
  const open = t >= facts.open && t < facts.close;
  const soon = open && facts.close - t <= 1;
  const text = open
    ? soon ? `Открыто, но до закрытия меньше часа` : 'Сейчас открыто, заходите'
    : `Сейчас закрыто, откроемся в ${facts.open}:00`;
  return (
    <span className={className} style={{ color: open ? 'var(--st-open, var(--herb))' : 'var(--st-closed, var(--lacquer-deep))', fontWeight: 700 }}>
      {text}
    </span>
  );
}
