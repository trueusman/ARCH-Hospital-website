import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Pulse } from './Icons.jsx';
import AnimatedButton from './AnimatedButton.jsx';
import { PHONE } from '../config.js';

// small line icons for the top bar
const ico = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: '#9DB0EA', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

// menu links, and every section the highlight can follow (in page order)
const LINKS = [['home', 'Home'], ['services', 'Services'], ['about', 'About'], ['doctors', 'Consultants'], ['facilities', 'Facilities'], ['faq', 'FAQ'], ['contact', 'Contact']];
const SECTIONS = ['home', 'about', 'services', 'doctors', 'facilities', 'book', 'contact', 'faq'];

// which section is on screen right now
function useActiveSection() {
  const [active, setActive] = useState('home');
  const lock = useRef(null); // while a menu click is smooth-scrolling, hold the highlight on its target

  useEffect(() => {
    let idle;
    const check = () => {
      const line = window.innerHeight * 0.35; // a section counts once its top passes 35% down the screen
      let cur = 'home', best = -Infinity;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= line && top > best) { best = top; cur = id; }
      }
      // at the very bottom, the last section wins
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        const last = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
          .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
        if (last) cur = last.id;
      }
      setActive(cur);
    };
    const onScroll = () => {
      if (lock.current) {
        // wait until the smooth scroll has come to rest, then hand back to normal tracking
        clearTimeout(idle);
        idle = setTimeout(() => { lock.current = null; check(); }, 250);
        return;
      }
      check();
    };
    check();
    // browsers that report when a scroll has finished let go right away
    const onEnd = () => { if (lock.current) { clearTimeout(idle); lock.current = null; check(); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onEnd);
    window.addEventListener('resize', check);
    return () => {
      clearTimeout(idle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onEnd);
      window.removeEventListener('resize', check);
    };
  }, []);

  const goTo = (id) => {
    lock.current = id;
    setActive(id);
    setTimeout(() => { if (lock.current === id) lock.current = null; }, 4000); // safety: never stay locked
  };
  return [active, goTo];
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useActiveSection();
  const navRef = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 0, show: false });

  // move the highlight pill under the active link
  useLayoutEffect(() => {
    const place = () => {
      const link = navRef.current?.querySelector(`a[href="#${active}"]`);
      if (link) setPill({ left: link.offsetLeft, width: link.offsetWidth, show: true }); // no link (e.g. booking form): the pill stays put
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  return (
    <>
      {/* Top strip: one line that slides right-to-left on a loop. It is drawn twice and moved by half its
          width so it never shows a gap; hover or keyboard focus pauses it, and it stays still for people
          who turn motion off. The second copy is hidden from screen readers and can't be tabbed into. */}
      <div className="top">
        <div className="ticker">
          {[0, 1].map((copy) => (
            <div className="tk-set" key={copy} aria-hidden={copy ? true : undefined}>
              <span className="live"><i className="dot" aria-hidden="true" />Open 24/7</span>
              <i className="sep" aria-hidden="true" />
              <span className="ti"><svg {...ico}><path d="M12 5v14M5 12h14" /></svg>Urgent Care</span>
              <i className="sep" aria-hidden="true" />
              <span className="ti"><svg {...ico}><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" /><path d="m8.5 8.5 7 7" /></svg>Pharmacy</span>
              <i className="sep" aria-hidden="true" />
              <span className="ti"><svg {...ico}><path d="M3 7h11v10H3ZM14 10h4l3 3v4h-7M8.5 9.5v5M6 12h5" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></svg>Ambulance</span>
              <i className="sep" aria-hidden="true" />
              <a href="#contact" className="ti taddr" tabIndex={copy ? -1 : undefined}>
                <svg {...ico}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                Plot 61/1, Shahrah-e-Faisal, Karachi
              </a>
              <i className="sep" aria-hidden="true" />
              <a href={PHONE ? 'tel:' + PHONE.replace(/\s/g, '') : '#contact'} className="callb" tabIndex={copy ? -1 : undefined}>
                <svg {...ico} stroke="currentColor"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg>
                Call us
              </a>
              <i className="sep" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <header>
        <div className="wrap nav">
          <a href="#home" className="logo">
            <span className="m"><Pulse /></span>ARCH <em>Hospital</em>
          </a>
          <nav
            ref={navRef}
            className={'links' + (open ? ' open' : '')}
            id="links"
            aria-label="Main"
            onClick={(e) => {
              const a = e.target.closest('a');
              if (a) { setOpen(false); const href = a.getAttribute('href'); if (href.startsWith('#')) setActive(href.slice(1)); }
            }}
          >
            <span className="pill" aria-hidden="true" style={{ transform: `translateX(${pill.left}px)`, width: pill.width, opacity: pill.show ? 1 : 0 }} />
            {LINKS.map(([id, label]) => (
              <a key={id} href={'#' + id} className={active === id ? 'active' : undefined} aria-current={active === id ? 'location' : undefined}>{label}</a>
            ))}
            <a href="login.html" className="mlogin">Log In</a>
          </nav>
          <div className="navr">
            <a href="login.html" className="login user-profile" aria-label="Patient log in">
              <span className="user-profile-inner">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m15.626 11.769a6 6 0 1 0 -7.252 0 9.008 9.008 0 0 0 -5.374 8.231 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 9.008 9.008 0 0 0 -5.374-8.231zm-7.626-4.769a4 4 0 1 1 4 4 4 4 0 0 1 -4-4zm10 14h-12a1 1 0 0 1 -1-1 7 7 0 0 1 14 0 1 1 0 0 1 -1 1z" />
                </svg>
                <span className="lbl">Log In</span>
              </span>
            </a>
            <AnimatedButton href="#book" size="sm" className={active === 'book' ? 'here' : ''}>Book<span className="long"> an Appointment</span></AnimatedButton>
            <button
              className="menu"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="links"
              onClick={() => setOpen((o) => !o)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F1B3D" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
