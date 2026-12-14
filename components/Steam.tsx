import s from './Steam.module.css';

// Пар над миской: три полупрозрачных завитка, только transform + opacity.
// С prefers-reduced-motion завитки стоят на месте.
export default function Steam({ className }: { className?: string }) {
  return (
    <svg className={`${s.steam} ${className ?? ''}`} viewBox="0 0 300 320" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <g fill="none" stroke="#fbf5ea" strokeLinecap="round">
        <path className={s.w1} d="M92 300c-26-38 30-62 6-104s26-66 4-110" strokeWidth="16" />
        <path className={s.w2} d="M156 306c-30-44 34-70 6-118s30-72 2-124" strokeWidth="20" />
        <path className={s.w3} d="M214 298c-22-34 26-56 6-94s22-58 2-96" strokeWidth="14" />
      </g>
    </svg>
  );
}
