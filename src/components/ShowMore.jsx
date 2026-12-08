import { useEffect, useState } from 'react';

// true on phone-size screens, updates when the screen size changes
export function useMobile(query = '(max-width: 600px)') {
  const [mobile, setMobile] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return mobile;
}

// "See all 12 services" / "Show less" button. On collapse it scrolls back to the section top.
export default function ShowMore({ open, total, label, onToggle, sectionId }) {
  const click = () => {
    if (open && sectionId) document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    onToggle();
  };
  return (
    <button type="button" className="more" aria-expanded={open} onClick={click}>
      {open ? 'Show less' : `See all ${total} ${label}`}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? 'rotate(180deg)' : 'none' }}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}
