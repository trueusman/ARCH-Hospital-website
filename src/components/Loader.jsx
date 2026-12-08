import { useEffect, useState } from 'react';
import '../styles/loader.css';

// Heart logo in ARCH colours: blue outline, orange tick, orange heartbeat line
const HEART = 'M510 350C590 270 600 170 540 115C480 65 380 85 320 160C260 85 160 65 100 115C40 170 50 270 130 345L320 540L400 462';
const TICK = 'M335 525L400 462';
const PULSE = 'M175 310H250L280 250L315 390L350 215L380 310H465';

const MIN_TIME = 2400; // ms the animation plays at least once
const MAX_TIME = 7000; // never block the site longer than this
const SEEN_KEY = 'arch-loader-seen'; // play once per browser tab session

const alreadySeen = () => {
  try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch { return false; }
};

export default function Loader() {
  const [phase, setPhase] = useState(() => (alreadySeen() ? 'done' : 'show')); // show → hide (fading) → done

  useEffect(() => {
    if (phase === 'done') return undefined;
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode: just play every time */ }
    const start = Date.now();
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    let t1, t2;

    const finish = () => {
      clearTimeout(t1);
      t1 = setTimeout(() => {
        setPhase('hide');
        root.style.overflow = '';
        t2 = setTimeout(() => setPhase('done'), 700);
      }, Math.max(0, MIN_TIME - (Date.now() - start)));
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const safety = setTimeout(finish, MAX_TIME);

    return () => {
      window.removeEventListener('load', finish);
      clearTimeout(t1); clearTimeout(t2); clearTimeout(safety);
      root.style.overflow = '';
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === 'done') return null;

  return (
    <div className={'loader' + (phase === 'hide' ? ' hide' : '')} role="status" aria-label="Loading ARCH Hospital">
      <svg className="lheart" viewBox="0 0 640 640" aria-hidden="true">
        <path className="lh-outline" d={HEART} pathLength="1" />
        <path className="lh-tick" d={TICK} pathLength="1" />
        <path className="lh-pulse" d={PULSE} pathLength="1" />
      </svg>
      <div className="lname">ARCH <span>Hospital</span></div>
      <div className="ltag">Better Care for a Healthier Tomorrow</div>
    </div>
  );
}
