import { useRef } from 'react';
import { gsap } from 'gsap';
import { cx } from '../../lib/format.js';
import { useBucketStage } from '../../three/useBucketStage.js';
import { StageGL, StageUI } from '../three/BucketStage.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { HeroSection } from './Hero.jsx';

/* jarak scroll selama hero tertahan, dan seberapa jauh kalkulator naik menutupi hero */
export const PIN_LVH = 80;
export const OVERLAP_LVH = 30;

function ScrollCue({ ready }) {
  return (
    <div data-scroll-cue="" className="pointer-events-none absolute bottom-7 left-1/2 z-3 -translate-x-1/2 max-lg:hidden">
      <span
        className={cx(
          'inline-flex items-center gap-2 text-[13.5px] font-semibold whitespace-nowrap text-[#5d6589] transition-opacity duration-500',
          ready ? 'opacity-100' : 'opacity-0'
        )}
      >
        <Icon name="down" className="size-[18px] animate-bounce" />
        Gulir untuk membuka tutupnya
      </span>
    </div>
  );
}

/**
 * Hero halaman kalkulator 3D. Hero tertahan selama PIN_LVH saat digulir:
 * ember berputar satu putaran, kamera naik dan tutupnya terbuka,
 * lalu kalkulator naik menutupi hero.
 */
export default function CalcHero3D() {
  const wrapRef = useRef(null);
  const heroRef = useRef(null);
  const spotRef = useRef(null);

  const stage = useBucketStage({
    scope: wrapRef,
    spots: { wrap: heroRef, heroSpot: spotRef },
    buildTimeline: ({ S, P }, { reduce }) => {
      const io = 'power2.inOut';
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: wrapRef.current, start: 'top top', end: 'bottom bottom', scrub: reduce ? true : 0.7, invalidateOnRefresh: true }
      });
      tl.fromTo(S, { yaw: -0.32, hero: 1 }, { yaw: -0.32 - Math.PI * 2, hero: 0, ease: io, duration: 1 }, 0)
        .fromTo(
          S,
          { cx: () => P.hero.cx, cy: () => P.hero.cy, size: () => P.hero.size, elev: 0.17, glow: 0.55 },
          { cx: () => P.open.cx, cy: () => P.open.cy, size: () => P.open.size, elev: 0.62, glow: 1, ease: io, duration: 0.5 },
          0.12
        )
        .fromTo(S, { lid: 0 }, { lid: 1, ease: 'power1.inOut', duration: 0.4 }, 0.22)
        .fromTo('[data-scroll-cue]', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.1 }, 0)
        .set({}, {}, 1);
      return tl;
    }
  });

  return (
    <div ref={wrapRef} data-gl={stage.gl} className="relative" style={{ height: `${100 + PIN_LVH}lvh` }}>
      <HeroSection
        sectionRef={heroRef}
        spotRef={spotRef}
        className="sticky top-0 h-lvh"
        actions={
          <Button href="#kalkulator" variant="main" className="max-sm:flex-auto">
            <Icon name="calc" />
            Mulai hitung
          </Button>
        }
        below={<ScrollCue ready={stage.gl === 'ready'} />}
      >
        <StageGL stage={stage} className="absolute inset-0 z-1" />
        <StageUI stage={stage} className="absolute inset-0 z-3" />
      </HeroSection>
    </div>
  );
}
