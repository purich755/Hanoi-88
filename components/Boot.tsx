'use client';
import { useEffect } from 'react';
import { loadAnim, scrollToEl } from '@/lib/anim';

// Поднимает Lenis/GSAP после загрузки и ведёт якорные ссылки сам (без scroll-behavior: smooth)
export default function Boot() {
  useEffect(() => {
    const late = () => document.body.classList.add('late');
    if (document.readyState === 'complete') late(); else addEventListener('load', late, { once: true });
    loadAnim();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href')!.slice(1);
      const el = id ? document.getElementById(id) : document.body;
      if (!el) return;
      e.preventDefault();
      scrollToEl(el);
      history.replaceState(null, '', id ? `#${id}` : location.pathname);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
