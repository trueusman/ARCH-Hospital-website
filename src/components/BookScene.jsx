import { useEffect, useRef, useState } from 'react';

// Animated booking illustration: the calendar picture with a few light touches on top —
// the chosen date pulses and gets a tick, the clock's second hand sweeps, and a small
// "Appointment booked" note pops up now and then. Positions are % of the picture (444 x 393).
// Pure CSS, works offline, pauses off screen, stays still for people who turn motion off.
export default function BookScene() {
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
    <div ref={ref} className={'bscene' + (on ? ' on' : '')} aria-hidden="true">
      <img src="lottie/booking.webp" alt="" loading="lazy" decoding="async" />
      <span className="bs-date" />
      <span className="bs-tick"><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></span>
      <span className="bs-ring" />
      <span className="bs-hand" />
      <span className="bs-hub" />
      <span className="bs-toast"><i><svg viewBox="0 0 24 24"><path d="m6 12.5 4 4 8-9" /></svg></i>Appointment booked</span>
    </div>
  );
}
