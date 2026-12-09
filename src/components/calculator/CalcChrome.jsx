import { useEffect, useState } from 'react';
import { CONFIG } from '../../config.js';
import { cx } from '../../lib/format.js';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';

/**
 * Header halaman kalkulator.
 * floating=false: menempel di atas, selalu putih (halaman kalkulator biasa)
 * floating=true : melayang di atas hero 3D, berubah putih setelah halaman digulir
 */
export function CalcHeader({ floating = false }) {
  const [scrolled, setScrolled] = useState(!floating);

  useEffect(() => {
    if (!floating) return;
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [floating]);

  return (
    <header
      className={cx(
        'top-0 z-60 transition-[background-color,box-shadow] duration-350 ease-out',
        floating ? 'fixed inset-x-0' : 'sticky border-b border-line-soft',
        scrolled &&
          (floating
            ? 'bg-white/90 shadow-[0_1px_0_#e8ebf4,0_12px_30px_-24px_rgba(10,14,60,.4)] backdrop-blur-[14px] backdrop-saturate-[1.3]'
            : 'bg-white/90 backdrop-blur-[14px] backdrop-saturate-[1.3]')
      )}
    >
      <div
        className={cx(
          'mx-auto flex max-w-[calc(1240px_+_2*max(5vw,16px))] items-center justify-between gap-4 px-page',
          floating ? 'h-[72px]' : 'h-16'
        )}
      >
        {floating ? (
          <>
            <Logo href="#beranda" size="text-[30px] max-xs:text-[27px]" />
            <Button href="#kalkulator" variant="main" size="nav">
              <Icon name="calc" className="size-[18px]" />
              Mulai hitung
            </Button>
          </>
        ) : (
          <>
            <Logo href="#kalkulator" label="Terbaix, ke awal kalkulator" size="text-[27px]" />
            <span className="inline-flex items-center gap-2 rounded-full bg-chip px-3.5 py-2 text-[13.5px] font-[650] text-navy">
              <Icon name="calc" className="size-[18px]" />
              Kalkulator cat
            </span>
          </>
        )}
      </div>
    </header>
  );
}

export function CalcFooter() {
  return (
    <footer className="relative z-4 bg-mist px-page pb-8 max-md:pb-28">
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-2 border-t border-line pt-5 text-[13px] text-muted">
        <span>© {new Date().getFullYear()} Terbaix.</span>
        <span>
          Daya sebar teoritis {CONFIG.dayaSebar[0]}–{CONFIG.dayaSebar[1]} m²/kg per lapis. Hasil kalkulator bersifat estimasi.
        </span>
      </div>
    </footer>
  );
}
