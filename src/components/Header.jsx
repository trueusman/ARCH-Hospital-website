import { useState } from 'react';
import { Pulse } from './Icons.jsx';
import { PHONE } from '../config.js';

// small line icons for the top bar
const ico = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: '#9DB0EA', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="top">
        <div className="wrap">
          <div className="tl">
            <span className="live"><i className="dot" aria-hidden="true" />Open 24/7</span>
            <span className="tsv">
              <span className="ti"><svg {...ico}><path d="M12 5v14M5 12h14" /></svg>Urgent Care</span>
              <span className="ti"><svg {...ico}><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" /><path d="m8.5 8.5 7 7" /></svg>Pharmacy</span>
              <span className="ti"><svg {...ico}><path d="M3 7h11v10H3ZM14 10h4l3 3v4h-7M8.5 9.5v5M6 12h5" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></svg>Ambulance</span>
            </span>
          </div>
          <div className="tr">
            <a href="#contact" className="ti taddr">
              <svg {...ico}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
              Plot 61/1, Shahrah-e-Faisal, Karachi
            </a>
            <a href={PHONE ? 'tel:' + PHONE.replace(/\s/g, '') : '#contact'} className="callb">
              <svg {...ico} stroke="#fff"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg>
              Call us
            </a>
          </div>
        </div>
      </div>
      <header>
        <div className="wrap nav">
          <a href="#home" className="logo">
            <span className="m"><Pulse /></span>ARCH <em>Hospital</em>
          </a>
          <nav
            className={'links' + (open ? ' open' : '')}
            id="links"
            aria-label="Main"
            onClick={(e) => { if (e.target.tagName === 'A') setOpen(false); }}
          >
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#doctors">Consultants</a>
            <a href="#facilities">Facilities</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="navr">
            <a href="login.html" className="login" style={{ fontWeight: 600, color: 'var(--ink)' }}>Log in</a>
            <a href="#book" className="btn b-o">Book <span>an Appointment</span> →</a>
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
