import { LOGO_MARK, LOGO_WORD } from '@/lib/brand-vectors';

// Настоящий логотип «Ханой 88» — вектор из банкетного меню владельца. Цвет — currentColor.
export function Logo({ className, title = 'Ханой 88' }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="0 0 171 40.3" role="img" aria-label={title}>
      <path fill="currentColor" fillRule="evenodd" d={LOGO_MARK} />
      <path fill="currentColor" fillRule="evenodd" d={LOGO_WORD} />
    </svg>
  );
}

/** Только миска с палочками. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 39.4 40.2" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={LOGO_MARK} />
    </svg>
  );
}
