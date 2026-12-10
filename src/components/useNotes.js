import { useEffect } from 'react';

// The orange handwritten notes ("Your Health, Our Priority", "We're here to help!", ...) "write"
// themselves in from left to right when scrolled into view, underline themselves, then sway softly.
// Visible by default: hidden only once this has run. Skipped for people who turn motion off.
export default function useNotes() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    // a fully hidden note can't be "seen" by the browser, so watch its container instead
    const notes = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (notes.get(e.target) || []).forEach((n) => { n.dataset.note = 'in'; });
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -25% 0px' });
    document.querySelectorAll('.note').forEach((n) => {
      const box = n.parentElement;
      n.dataset.note = 'wait';
      notes.set(box, [...(notes.get(box) || []), n]);
      io.observe(box);
    });
    return () => io.disconnect();
  }, []);
}
