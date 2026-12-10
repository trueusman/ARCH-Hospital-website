import { useEffect, useRef, useState } from 'react';

// Plays a Lottie animation (JSON file in public/lottie/) without ever getting in the site's way:
// - nothing loads until it is about to scroll into view, and the player code is fetched separately
// - `poster` (a still picture) shows straight away; the animation fades in over it once it is ready
// - offline, slow (8s timeout) or missing/broken file → the poster simply stays (or `fallback`, or nothing)
// - it pauses when off screen, and stands still for people who turn motion off
const TIMEOUT_MS = 8000;

export default function Lottie({ src, poster, alt = '', className = '', fallback = null, label }) {
  const box = useRef(null);
  const [state, setState] = useState('wait'); // wait → ready | failed

  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setState('failed'); return undefined; }
    let anim = null, cancelled = false, started = false;
    const ctrl = new AbortController();
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const start = async () => {
      started = true;
      if (navigator.onLine === false) { setState('failed'); return; }
      const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
      try {
        const [{ default: lottie }, data] = await Promise.all([
          import('lottie-web/build/player/lottie_svg'),
          fetch(src, { signal: ctrl.signal }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
        ]);
        if (cancelled) return;
        anim = lottie.loadAnimation({
          container: el, renderer: 'svg', loop: true, autoplay: !still, animationData: data,
          rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true },
        });
        anim.addEventListener('data_failed', () => setState('failed'));
        if (still) anim.goToAndStop(Math.floor(anim.totalFrames / 2), true);
        setState('ready');
      } catch {
        if (!cancelled) setState('failed');
      } finally {
        clearTimeout(timer);
      }
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) start();
      if (anim && !still) (e.isIntersecting ? anim.play() : anim.pause());
    }, { rootMargin: '200px' });
    io.observe(el);

    return () => { cancelled = true; ctrl.abort(); io.disconnect(); anim?.destroy(); };
  }, [src]);

  const img = poster ? <img className="lt-poster" src={poster} alt={alt} loading="lazy" decoding="async" /> : null;
  if (state === 'failed' && !poster) return fallback;
  return (
    <div className={'lottie ' + className + (state === 'ready' ? ' is-ready' : '') + (poster ? ' has-poster' : '')}>
      {img}
      {state !== 'failed' && (
        <div
          ref={box}
          className="lt-anim"
          role={label ? 'img' : undefined}
          aria-label={label}
          aria-hidden={label ? undefined : true}
        />
      )}
    </div>
  );
}
