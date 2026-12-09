import { useId } from 'react';
import { CONFIG } from '../../config.js';
import { cx } from '../../lib/format.js';

/** Garis sapuan biru dan emas di bawah hero */
export function Swoosh() {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(110px,15vw,230px)] w-full"
    >
      <defs>
        <linearGradient id={`sw${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8fc2ff" stopOpacity="0" />
          <stop offset=".45" stopColor="#8fc2ff" stopOpacity=".55" />
          <stop offset="1" stopColor="#d9ecff" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id={`gd${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9b949" stopOpacity="0" />
          <stop offset=".6" stopColor="#e9b949" stopOpacity=".75" />
          <stop offset="1" stopColor="#fbe39a" />
        </linearGradient>
      </defs>
      <path d="M0,214 C380,196 860,140 1440,22 L1440,92 C900,176 420,214 0,220 Z" fill={`url(#sw${id})`} opacity=".42" />
      <path d="M-20,206 C420,186 900,126 1460,6" fill="none" stroke="rgba(19,24,92,.22)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d="M-20,218 C460,198 940,146 1460,40" fill="none" stroke={`url(#gd${id})`} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* judul, teks dan tombol hero muncul bergantian */
const rise = (d) => ({ style: { animationDelay: `${d * 90 + 120}ms` } });

const [DS_MIN, DS_MAX] = CONFIG.dayaSebar;
const FACTS = [
  [`${DS_MIN}–${DS_MAX} m²/kg`, 'daya sebar per lapis'],
  ['2 lapis', 'dijamin menutup'],
  ['½ jam', 'kering permukaan']
];

/**
 * Hero "Kalkulator kebutuhan cat": teks di kiri, tempat ember 3D (spotRef) di kanan.
 * children = lapisan panggung 3D bila panggungnya berada di dalam hero.
 */
export function HeroSection({ sectionRef, spotRef, className = '', actions, children, below, id = 'beranda' }) {
  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby="heroTitle"
      className={cx(
        'bg-hero relative grid items-center overflow-hidden px-page pt-[100px] pb-[72px] text-navy max-lg:items-start max-lg:pt-[104px] max-lg:pb-10',
        className
      )}
    >
      <div aria-hidden="true" className="bg-rays pointer-events-none absolute -top-[30%] -right-[10%] h-[150%] w-3/4" />
      <Swoosh />
      {children}
      <div className="pointer-events-none relative z-2 mx-auto grid w-full max-w-[1240px] grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] items-center gap-[clamp(24px,4vw,64px)] max-lg:grid-cols-1 max-lg:gap-3.5">
        <div className="pointer-events-auto">
          <h1
            id="heroTitle"
            {...rise(0)}
            className="animate-rise max-w-[8.8em] text-[clamp(42px,5.6vw,78px)] leading-[1.02] font-extrabold tracking-[-.03em] max-sm:text-[clamp(36px,10.4vw,46px)]"
          >
            Kalkulator kebutuhan cat
          </h1>
          <p {...rise(1)} className="animate-rise mt-[22px] max-w-[33em] text-[clamp(17px,1.35vw,19px)] leading-[1.6] text-hero-muted max-sm:mt-3.5 max-sm:text-base">
            Hitung kebutuhan cat Terbaix Hyper White dengan mudah dan akurat. Dapatkan rekomendasi jumlah kemasan yang tepat sesuai luas dan kondisi permukaan.
          </p>
          <div {...rise(2)} className="animate-rise mt-[30px] flex flex-wrap gap-3 max-sm:mt-5">
            {actions}
          </div>
          <ul {...rise(3)} className="animate-rise mt-10 flex flex-wrap gap-y-3.5 max-lg:hidden">
            {FACTS.map(([b, s]) => (
              <li key={b} className="grid gap-0.5 border-l border-[#e2e6f1] px-[26px] first:border-l-0 first:pl-0">
                <b className="font-display text-[22px] leading-[1.2] font-bold whitespace-nowrap">{b}</b>
                <span className="text-[13.5px] text-hero-soft">{s}</span>
              </li>
            ))}
          </ul>
        </div>
        <div ref={spotRef} className="relative h-[min(70svh,640px)] max-lg:h-[clamp(250px,42svh,400px)]" />
      </div>
      {below}
    </section>
  );
}
