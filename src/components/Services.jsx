import { services } from '../data.js';

export default function Services() {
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
        <div className="grid4">
          {services.map(([name, sub, d]) => (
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
        <a href="#book" className="btn b-b" style={{ marginTop: 36 }}>Book a Service →</a>
      </div>
    </section>
  );
}
