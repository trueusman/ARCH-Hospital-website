import { PHONE } from '../config.js';
import { Clock } from './Icons.jsx';

const svg = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: '#1A3BA8', strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': true };

export default function Contact() {
  return (
    <section id="contact" className="sec white">
      <div className="wrap ct">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <p className="eb">● Contact Us</p>
          <h2>Get in Touch</h2>
          <p className="lead">We’re here to help. Urgent care is open <strong>24/7</strong>.</p>
          <div className="row">
            <span className="ic"><svg {...svg}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>
            <div><b>Our location</b><div><strong>Plot 61/1, Main Shahrah-e-Faisal</strong>, near Star Gate, Moria Khan Goth, Shah Faisal Colony, Karachi</div></div>
          </div>
          <div className="row">
            <span className="ic"><svg {...svg}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg></span>
            <div>
              <b>Call us</b>
              <div>{PHONE ? <a href={'tel:' + PHONE.replace(/\s/g, '')}>{PHONE}</a> : 'Phone number to be added'}</div>
            </div>
          </div>
          <div className="row">
            <span className="ic"><Clock size={20} /></span>
            <div><b>Open</b><div>Urgent care, pharmacy &amp; ambulance: <strong>24 hours, 7 days</strong></div></div>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=ARCH+Hospital+Shahrah-e-Faisal+Star+Gate+Karachi"
            className="btn b-o"
            style={{ width: 'max-content' }}
          >
            Get Directions →
          </a>
        </div>
        <div className="map">
          <img src="img/location-map.jpg" alt="Map: ARCH Hospital on Main Shahrah-e-Faisal near Star Gate, beside Moria Khan Goth" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
