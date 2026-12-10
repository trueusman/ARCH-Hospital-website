import AnimatedButton from './AnimatedButton.jsx';
import { Heart, Shield } from './Icons.jsx';
import CountUp from './CountUp.jsx';
import { DocPic } from './DocArt.jsx';
import { docs } from '../data.js';

const trustSvg = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', 'aria-hidden': true };

export default function Hero() {
  return (
    <section id="home" className="wrap hero">
      <div className="hl">
        <p className="eb">● Quality Care. Always.</p>
        <h1>Better Care for a <span>Healthier Tomorrow</span></h1>
        <p className="lead" style={{ fontSize: 17, maxWidth: 470 }}>
          Modern diagnosis and treatment at <strong>affordable rates</strong> — with compassion, dignity and professional excellence.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <AnimatedButton href="#book">Book an Appointment</AnimatedButton>
          <a href="#doctors" className="wbtn">Find a Consultant</a>
        </div>
        <div className="hstats">
          <div className="hs hs-docs">
            <div className="avs" aria-hidden="true">
              {docs.slice(0, 3).map((d, i) => <span className="dav" key={d.name} title={d.name}><DocPic d={d} i={i} face /></span>)}
              <span className="more">+{docs.length - 3}</span>
            </div>
            <div><b><CountUp to={docs.length} /></b><small>Consultants</small></div>
          </div>
          <div className="hs"><b><CountUp to={17} /></b><small>Specialties</small></div>
          <div className="hs"><b><CountUp to={24} ms={1100} />/7</b><small>Urgent care</small></div>
        </div>
        <ul className="trust">
          <li>
            <span className="ti"><svg {...trustSvg}><circle cx="9" cy="8" r="3.5" /><path d="M3 20c.8-3.5 3.2-5.5 6-5.5s5.2 2 6 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c1.6.7 2.6 2.6 3 5.5" /></svg></span>
            Expert Doctors
          </li>
          <li>
            <span className="ti"><svg {...trustSvg}><rect x="4" y="3" width="16" height="18" rx="1.5" /><path d="M12 7v6M9 10h6M9 21v-4h6v4" /></svg></span>
            Modern Facilities
          </li>
          <li><span className="ti"><Shield size={24} width={1.8} /></span>Safe &amp; Reliable</li>
          <li><span className="ti"><Heart size={24} width={1.8} /></span>Patient First</li>
        </ul>
        <p className="note" style={{ fontSize: 30 }}>Quality Care,<br />Always</p>
      </div>

      <div className="pic">
        <div className="photo">
          <img src="img/building.jpg" alt="ARCH Hospital building on Main Shahrah-e-Faisal, Karachi" width="1085" height="1248" />
        </div>
        <div className="fl" style={{ top: 28, left: 0, width: 210 }}>
          <span className="ic" style={{ width: 40, height: 40, borderRadius: 12 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A3BA8" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg>
          </span>
          <b>24/7 Urgent Care</b>Pharmacy &amp; ambulance, <strong>round the clock</strong>
        </div>
        <div className="fl" style={{ top: 170, right: -8, width: 240 }}>
          <b>Consultant Today</b>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <span className="ic" style={{ width: 40, height: 40, background: '#CBD7F6', fontWeight: 700, color: 'var(--blue)' }}>SN</span>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--ink)', fontSize: 14 }}>Prof. Dr. Shah M. Noonari</div>
              Laparoscopic Surgeon &amp; Urologist
            </div>
          </div>
          Mon to Fri · 12:00 PM – 2:00 PM
          <a href="#book" className="btn b-b" style={{ minHeight: 40, fontSize: 13 }}>Book This Doctor →</a>
        </div>
        <div className="fl hide-s" style={{ bottom: 100, left: 0, width: 250 }}>
          <span style={{ fontSize: 30, lineHeight: 0.6, color: 'var(--or)', fontWeight: 700 }}>“</span>
          <span style={{ color: 'var(--ink)', lineHeight: 1.55 }}>Every patient is treated with respect, attention and professional care.</span>
          <span><b>Management</b> · ARCH Hospital</span>
        </div>
        <div className="fl hide-s" style={{ bottom: 24, right: 24, width: 200 }}>
          <b style={{ fontSize: 16, fontWeight: 700 }}>ICU · PICU · NICU</b>
          Intensive care for <strong>every age</strong>
          <div className="bars" aria-hidden="true">
            <i style={{ height: '30%', background: '#CBD7F6' }} />
            <i style={{ height: '45%', background: '#A9BCEF' }} />
            <i style={{ height: '60%', background: '#7F98E3' }} />
            <i style={{ height: '78%', background: '#3E5FC6' }} />
            <i style={{ height: '100%', background: 'var(--or)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
