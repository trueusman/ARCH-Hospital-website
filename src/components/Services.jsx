import AnimatedButton from './AnimatedButton.jsx';
import { useState } from 'react';
import { services } from '../data.js';
import ShowMore, { useMobile } from './ShowMore.jsx';

const MOBILE_COUNT = 6;

export default function Services() {
  const mobile = useMobile();
  const [open, setOpen] = useState(false);
  const shown = mobile && !open ? services.slice(0, MOBILE_COUNT) : services;

  return (
    <section id="services" className="sec">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eb">● Our Services</p>
            <h2>Facilities &amp;<br />Medical Services</h2>
            <p className="lead">Advanced and specialised treatment at <strong>affordable rates</strong>.</p>
          </div>
          <p className="note">Your Health,<br />Our Priority</p>
        </div>
        <div className="grid4 svcg">
          {shown.map(([name, sub, d]) => (
            <a href="#book" className="card svc" key={name}>
              <span className="ic" style={{ width: 52, height: 52 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A3BA8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={d} />
                </svg>
              </span>
              <b>{name}</b>
              <small>{sub}</small>
            </a>
          ))}
        </div>
        {mobile && <ShowMore open={open} total={services.length} label="services" onToggle={() => setOpen(!open)} sectionId="services" />}
        <AnimatedButton href="#book" style={{ marginTop: 36 }}>Book a Service</AnimatedButton>
      </div>
    </section>
  );
}
