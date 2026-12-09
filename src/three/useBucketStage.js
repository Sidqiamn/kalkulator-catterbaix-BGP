import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { clamp, prefersReducedMotion } from '../lib/format.js';
import { MODELS } from './models.js';
import { createStageController } from './stageController.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Panggung ember 3D, dipakai beranda situs lengkap dan halaman kalkulator 3D.
 *
 * @param {object} o
 * @param {React.RefObject} o.scope  elemen pembungkus (selector GSAP dicari di dalamnya)
 * @param {object} o.spots  ref elemen: wrap (sistem koordinat panggung), heroSpot (posisi ember di hero),
 *                          pin dan storySpot (opsional, posisi ember di bagian keunggulan)
 * @param {(ctl, info: {reduce: boolean}) => gsap.core.Timeline} o.buildTimeline
 *        timeline scroll yang mengisi ctl.S (pose ember) memakai titik pose ctl.P
 * @returns state + ref untuk <StageGL> dan <StageUI>
 */
export function useBucketStage({ scope, spots, buildTimeline }) {
  const stageRef = useRef(null);
  const glowRef = useRef(null);
  const glowWRef = useRef(null);
  const posterRef = useRef(null);
  const canvasHostRef = useRef(null);
  const hitRef = useRef(null);
  const ctrlRef = useRef(null);
  const ctlRef = useRef(null);
  const tlRef = useRef(null);
  const glRef = useRef('loading');

  const [gl, setGl] = useState('loading'); // 'loading' | 'ready' | 'fail'
  const [pct, setPct] = useState(0);
  const [lidOpen, setLidOpen] = useState(false);
  const [posterGone, setPosterGone] = useState(false);
  const [hint] = useState(() => (window.matchMedia('(hover: none)').matches ? 'Geser untuk memutar' : 'Seret untuk memutar'));

  const setGlState = (s) => {
    glRef.current = s;
    setGl(s);
  };

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const ctl = createStageController(
        {
          wrap: spots.wrap.current,
          stage: stageRef.current,
          heroSpot: spots.heroSpot.current,
          pin: (spots.pin || spots.wrap).current,
          storySpot: (spots.storySpot || spots.heroSpot).current,
          hit: hitRef.current,
          ctrl: ctrlRef.current,
          glow: glowRef.current,
          glowW: glowWRef.current,
          poster: posterRef.current
        },
        { reduce, onLidShown: setLidOpen, canToggleLid: () => glRef.current === 'ready' }
      );
      ctlRef.current = ctl;

      ScrollTrigger.config({ ignoreMobileResize: true });
      ctl.measure();
      ScrollTrigger.addEventListener('refreshInit', ctl.measure);
      tlRef.current = buildTimeline(ctl, { reduce });
      gsap.ticker.add(ctl.tick);

      const refresh = () => ScrollTrigger.refresh();
      if (document.readyState !== 'complete') window.addEventListener('load', refresh, { once: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);

      /* model 3D dimuat terpisah agar halaman tampil lebih dulu */
      let scene = null, dead = false, posterTimer = 0;
      const failTimer = setTimeout(() => { if (glRef.current !== 'ready') setGlState('fail'); }, 25000);
      import('./bucketScene.js')
        .then(({ createBucketScene }) => {
          if (dead) return;
          scene = createBucketScene({
            container: canvasHostRef.current,
            models: MODELS,
            getView: () => ctl.V,
            onProgress: (p) => setPct(Math.round(clamp(p, 0, 1) * 100)),
            onReady: () => {
              setGlState('ready');
              posterTimer = setTimeout(() => { ctl.markGlShown(); setPosterGone(true); }, 900);
            },
            onFail: () => setGlState('fail')
          });
          ctl.setGl(scene);
        })
        .catch((err) => {
          console.error(err);
          setGlState('fail');
        });

      return () => {
        dead = true;
        clearTimeout(failTimer);
        clearTimeout(posterTimer);
        window.removeEventListener('load', refresh);
        ScrollTrigger.removeEventListener('refreshInit', ctl.measure);
        gsap.ticker.remove(ctl.tick);
        ctl.destroy();
        if (scene) scene.dispose();
        ctlRef.current = null;
        tlRef.current = null;
      };
    },
    { scope }
  );

  return {
    refs: { stage: stageRef, glow: glowRef, glowW: glowWRef, poster: posterRef, canvasHost: canvasHostRef, hit: hitRef, ctrl: ctrlRef },
    gl,
    pct,
    lidOpen,
    posterGone,
    hint,
    tlRef,
    toggleLid: () => ctlRef.current && ctlRef.current.toggleLid()
  };
}
