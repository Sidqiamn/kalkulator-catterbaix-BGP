import ember from '../../assets/img/ember.webp';
import { cx } from '../../lib/format.js';
import Icon from '../ui/Icon.jsx';

/**
 * Lapisan gambar panggung 3D: cahaya, poster sementara (sebelum model siap), canvas three.js.
 * Posisi lapisan ditentukan lewat className (sticky satu layar, atau absolute di dalam hero).
 */
export function StageGL({ stage, className = '' }) {
  const { refs, gl, posterGone } = stage;
  const ready = gl === 'ready';
  return (
    <div ref={refs.stage} aria-hidden="true" className={cx('pointer-events-none overflow-hidden', className)}>
      <div ref={refs.glow} className="bg-glow absolute top-0 left-0 size-[100px] origin-top-left rounded-full will-change-transform" />
      <div ref={refs.glowW} className="bg-glow-warm absolute top-0 left-0 size-[100px] origin-top-left rounded-full opacity-0 will-change-transform" />
      {!posterGone && (
        <img
          ref={refs.poster}
          src={ember}
          alt=""
          width="900"
          height="1100"
          decoding="async"
          fetchPriority="high"
          className={cx(
            'absolute top-0 left-0 h-[100px] w-auto max-w-none origin-top-left transition-opacity duration-700 will-change-transform',
            ready && 'opacity-0'
          )}
        />
      )}
      <div ref={refs.canvasHost} className={cx('absolute inset-0 transition-opacity duration-700', ready ? 'opacity-100' : 'opacity-0')} />
    </div>
  );
}

/** Lapisan kontrol: area seret untuk memutar, tombol buka tutup, petunjuk dan status memuat */
export function StageUI({ stage, className = '' }) {
  const { refs, gl, pct, lidOpen, hint, toggleLid } = stage;
  const ready = gl === 'ready';
  const failed = gl === 'fail';
  return (
    <div className={cx('pointer-events-none overflow-hidden', className)}>
      <div
        ref={refs.hit}
        tabIndex={0}
        role="group"
        aria-roledescription="model 3D"
        aria-label="Ember cat Terbaix. Seret atau tekan panah kiri dan kanan untuk memutar."
        className={cx(
          'pointer-events-auto absolute top-0 left-0 size-2.5 cursor-grab touch-pan-y rounded-[28px] [-webkit-tap-highlight-color:transparent]',
          'focus-visible:outline-2 focus-visible:outline-offset-[6px] focus-visible:outline-[#3a55e0] focus-visible:outline-dashed data-[grab=true]:cursor-grabbing',
          failed && 'hidden'
        )}
      />
      <div ref={refs.ctrl} className={cx('pointer-events-none absolute top-0 left-0 flex items-center gap-3 whitespace-nowrap', failed && 'hidden')}>
        <button
          type="button"
          aria-pressed={lidOpen}
          disabled={!ready}
          onClick={toggleLid}
          className={
            'group pointer-events-auto inline-flex min-h-11 items-center gap-[9px] rounded-full border border-ctl-line bg-white/94 pr-[18px] pl-3.5 ' +
            'text-[14.5px] leading-none font-[650] text-navy shadow-[0_10px_22px_-16px_rgba(10,14,60,.5)] backdrop-blur-[8px] ' +
            'transition-[background-color,border-color,opacity] duration-200 hover:border-[#b9c2de] hover:bg-white ' +
            'aria-pressed:border-gold disabled:opacity-0'
          }
        >
          <Icon name="lid" className="size-5 group-aria-pressed:text-gold" />
          <span>{lidOpen ? 'Tutup kembali' : 'Buka tutup'}</span>
        </button>
        <span className={cx('inline-flex items-center gap-[7px] text-[13.5px] text-[#5d6589] transition-opacity duration-400', !ready && 'opacity-0')}>
          <Icon name="rotate" className="size-[17px]" />
          {hint}
        </span>
      </div>
      <div
        role="status"
        className={cx(
          'absolute bottom-7 left-1/2 -translate-x-1/2 rounded-full border border-ctl-line bg-white/94 px-4 py-2.5 text-[13.5px] whitespace-nowrap text-navy transition-opacity duration-400',
          gl !== 'loading' && 'opacity-0'
        )}
      >
        Memuat model 3D <b>{pct}%</b>
      </div>
    </div>
  );
}
