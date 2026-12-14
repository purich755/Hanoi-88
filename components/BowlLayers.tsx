// Слои фо-бо, нарисованные в манере ботанического рисунка цветами палитры.
// Состав — строго из описания «Фо-бо» в меню на Картах:
// «говядина, рисовая лапша, свежие ростки сои, лук, зелень, говяжий бульон».
import type { ReactNode } from 'react';

const r2 = (n: number) => Math.round(n * 100) / 100;

function noodlePaths() {
  const out: string[] = [];
  for (let i = 0; i < 11; i++) {
    const y0 = 34 + i * 12.5;
    let d = `M18 ${y0}`;
    for (let x = 18; x <= 182; x += 8) {
      const y = y0 + Math.sin((x + i * 23) / 13) * 6 + Math.sin((x * 0.7 + i * 11) / 21) * 4;
      d += ` L${x} ${r2(y)}`;
    }
    out.push(d);
  }
  return out;
}

const Broth = () => (
  <svg viewBox="0 0 200 200">
    <defs>
      <radialGradient id="gBroth" cx="42%" cy="38%" r="70%">
        <stop offset="0" stopColor="#e2ae5e" />
        <stop offset="0.55" stopColor="#c98a3e" />
        <stop offset="1" stopColor="#a8652a" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="84" fill="url(#gBroth)" />
    <circle cx="100" cy="100" r="84" fill="none" stroke="#7e4a1c" strokeOpacity=".35" strokeWidth="2" />
    <g fill="#f3d9a0" fillOpacity=".75">
      <circle cx="70" cy="72" r="7" /><circle cx="84" cy="64" r="3.5" /><circle cx="128" cy="86" r="5" />
      <circle cx="118" cy="132" r="8" /><circle cx="76" cy="124" r="4" /><circle cx="140" cy="116" r="3" />
      <circle cx="98" cy="96" r="2.6" /><circle cx="60" cy="100" r="2.8" />
    </g>
    <path d="M52 64c14-16 34-24 54-22" fill="none" stroke="#fff3d8" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const Noodles = () => {
  const ps = noodlePaths();
  return (
    <svg viewBox="0 0 200 200">
      <defs><clipPath id="cNoodle"><circle cx="100" cy="100" r="80" /></clipPath></defs>
      <g clipPath="url(#cNoodle)" fill="none" strokeLinecap="round">
        {ps.map((d, i) => <path key={'u' + i} d={d} stroke="#c3a172" strokeWidth="7.5" />)}
        {ps.map((d, i) => <path key={'o' + i} d={d} stroke="#f8efdf" strokeWidth="4.6" />)}
      </g>
    </svg>
  );
};

const Beef = () => (
  <svg viewBox="0 0 200 200">
    {[
      { t: 'translate(64 74) rotate(-24)', s: 1 },
      { t: 'translate(126 70) rotate(18)', s: 0.92 },
      { t: 'translate(98 130) rotate(-6)', s: 1.08 },
    ].map((b, i) => (
      <g key={i} transform={`${b.t} scale(${b.s})`}>
        <path d="M-46 -8c8-20 40-28 66-20s34 22 26 36-34 24-60 18-40-16-32-34Z" fill="#8c3a29" />
        <path d="M-46 -8c8-20 40-28 66-20s34 22 26 36-34 24-60 18-40-16-32-34Z" fill="none" stroke="#5e2216" strokeWidth="2" />
        <path d="M-30 -4c12-6 26-4 38 2M-20 10c14-4 30-2 44 4M4 -16c8 0 16 4 22 8" fill="none" stroke="#d58b6e" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

const Sprouts = () => (
  <svg viewBox="0 0 200 200">
    {[
      'M36 120c20-30 56-44 96-40', 'M44 72c34 6 62 28 84 64', 'M70 150c10-40 36-74 80-92', 'M30 96c40-8 82 0 132 26',
      'M92 40c6 40 0 82-18 122', 'M120 160c-14-34-12-74 10-110', 'M58 54c30 20 52 50 64 94',
    ].map((d, i) => (
      <g key={i} fill="none" strokeLinecap="round">
        <path d={d} stroke="#c9bb92" strokeWidth="7" />
        <path d={d} stroke="#f5edd6" strokeWidth="4.4" />
      </g>
    ))}
    <g fill="#d9a032" stroke="#9b6c16" strokeWidth="1.2">
      <ellipse cx="34" cy="122" rx="7" ry="5" transform="rotate(-50 34 122)" />
      <ellipse cx="42" cy="71" rx="7" ry="5" transform="rotate(10 42 71)" />
      <ellipse cx="68" cy="153" rx="7" ry="5" transform="rotate(-70 68 153)" />
      <ellipse cx="28" cy="96" rx="7" ry="5" transform="rotate(-10 28 96)" />
      <ellipse cx="92" cy="37" rx="7" ry="5" transform="rotate(80 92 37)" />
      <ellipse cx="121" cy="163" rx="7" ry="5" transform="rotate(70 121 163)" />
      <ellipse cx="56" cy="52" rx="7" ry="5" transform="rotate(35 56 52)" />
    </g>
  </svg>
);

const Onion = () => (
  <svg viewBox="0 0 200 200">
    <g fill="none">
      {[[70, 76, 30], [70, 76, 21], [70, 76, 12], [132, 120, 26], [132, 120, 17], [132, 120, 9]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} stroke="#cbbfa4" strokeWidth="6.5" />
          <circle cx={x} cy={y} r={r} stroke="#fbf6ec" strokeWidth="4" />
        </g>
      ))}
    </g>
    <g fill="#a9c77f" stroke="#3e6b3a" strokeWidth="3.4">
      {[[128, 58], [150, 76], [112, 84], [58, 136], [82, 152], [44, 112], [100, 112], [160, 150], [94, 46]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 8 : 6.5} />
      ))}
    </g>
  </svg>
);

const leaf = 'M0 0C16-22 50-26 70 0C50 26 16 22 0 0Z';
const Herbs = () => (
  <svg viewBox="0 0 200 200">
    {[
      [30, 90, -30, 1], [62, 50, 20, 0.9], [96, 100, -70, 1.1], [104, 60, 40, 0.85], [56, 132, 10, 0.95], [120, 128, -20, 1],
    ].map(([x, y, rot, sc], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}>
        <path d={leaf} fill={i % 2 ? '#4f7f44' : '#3e6b3a'} />
        <path d="M2 0H66M20 0l10-8M20 0l10 8M38 0l10-8M38 0l10 8" stroke="#8fb072" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </g>
    ))}
  </svg>
);

export type Layer = { id: string; label: string; art: ReactNode; angle: number; side: 'l' | 'r'; spin: number };

export const layers: Layer[] = [
  { id: 'broth', label: 'говяжий бульон', art: <Broth />, angle: 180, side: 'l', spin: -28 },
  { id: 'noodles', label: 'рисовая лапша', art: <Noodles />, angle: -128, side: 'l', spin: 22 },
  { id: 'beef', label: 'говядина', art: <Beef />, angle: -58, side: 'r', spin: -34 },
  { id: 'sprouts', label: 'ростки сои', art: <Sprouts />, angle: 0, side: 'r', spin: 30 },
  { id: 'onion', label: 'лук', art: <Onion />, angle: 58, side: 'r', spin: -24 },
  { id: 'herbs', label: 'зелень', art: <Herbs />, angle: 128, side: 'l', spin: 36 },
];
