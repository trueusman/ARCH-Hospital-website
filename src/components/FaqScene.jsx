import { useEffect, useRef, useState } from 'react';

// Animated FAQ illustration: a doctor in a soft circle, medical icons popping in and floating
// around him, chat bubbles appearing and a progress bar filling, on a gentle loop.
// Pure CSS, so it works offline; it pauses off screen and stays still for people who turn motion off.
const I = {
  pill: <><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-30 12 12)" /><path d="m9.5 7.7 4.9 8.6" /></>,
  heart: <><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /><path d="M6.5 11.5h3l1.2-2 1.8 4 1.2-2h3.8" /></>,
  kit: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M12 10.5v6M9 13.5h6" /></>,
  dna: <><path d="M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" /><path d="M8.5 6.5h7M8.5 17.5h7M10 9.5h4M10 14.5h4" /></>,
  syringe: <><path d="m18 3 3 3M16.5 4.5l3 3M19 6l-9.5 9.5-3-3L16 3M8 14l-4.5 4.5M3 21l1.5-1.5M11.5 9.5l1.5 1.5M9.5 11.5 11 13" /></>,
  steth: <><path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v3a4 4 0 0 0 8 0v-2" /><circle cx="18" cy="12" r="2" /></>,
};
const ICONS = [
  ['pill', 40, 6], ['heart', 74, 12, true], ['kit', 7, 55], ['dna', 91, 40], ['syringe', 16, 80], ['steth', 82, 77],
];

export default function FaqScene() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={'fscene' + (on ? ' on' : '')} aria-hidden="true">
      <span className="fs-disc" />
      <span className="fs-ring" />
      {ICONS.map(([k, x, y, hot], i) => (
        <span key={k} className={'fs-ic' + (hot ? ' hot' : '')} style={{ left: x + '%', top: y + '%', '--d': i * 0.18 + 's', '--f': 3 + (i % 3) * 0.6 + 's' }}>
          <svg viewBox="0 0 24 24">{I[k]}</svg>
        </span>
      ))}
      {/* the doctor is two layers: his body, and the raised arm that lifts as he "speaks" */}
      <span className="fs-doc">
        <img src="lottie/faq-doc-body.webp" alt="" loading="lazy" decoding="async" />
        <img className="fs-arm" src="lottie/faq-doc-arm.webp" alt="" loading="lazy" decoding="async" />
      </span>
      {/* message bubbles pop out from his hand */}
      <span className="fs-msg m1"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg><i /><i /></span>
      <span className="fs-msg m2"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6Z" /></svg><i /><i /></span>
      <span className="fs-bar"><i /></span>
    </div>
  );
}
