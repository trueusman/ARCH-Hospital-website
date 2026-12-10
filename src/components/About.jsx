import AnimatedButton from './AnimatedButton.jsx';
import { Heart, Eye, Shield } from './Icons.jsx';
import useReveal from './useReveal.js';

const values = [
  [<Heart key="h" />, 'Our Mission', 'Quality medical care with compassion, dignity and affordability.'],
  [<Eye key="e" />, 'Our Vision', 'No deserving patient kept from good care by its cost.'],
  [<Shield key="s" />, 'Our Values', 'Transparency, professionalism and timely service.'],
];

export default function About() {
  const ref = useReveal();
  return (
    <section id="about" className="sec white" ref={ref}>
      <div className="wrap">
        <div className="ab">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }} data-reveal="up">
            <p className="eb">● About Us</p>
            <h2>Quality Care<br />You Can <span className="uline">Afford<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M3 10C50 3 120 2 197 7" pathLength="1" /></svg></span></h2>
            <p className="lead" style={{ lineHeight: 1.7, maxWidth: 470 }}>
              Advanced healthcare is often available only at a high cost. ARCH Hospital brings <strong>modern diagnostic and
              treatment facilities</strong> to Karachi at <strong>highly affordable rates</strong> — without lowering the standard of care.
            </p>
            <AnimatedButton href="#services">Our Services</AnimatedButton>
          </div>
          <div className="im abpic" data-reveal="wipe">
            <img src="img/reception.jpg" alt="ARCH Hospital reception" loading="lazy" />
          </div>
        </div>

        <div className="three">
          {values.map(([icon, title, text], i) => (
            <div className="card abv" key={title} data-reveal="up" style={{ transitionDelay: `${i * 0.12}s` }}>
              <span className="ic">{icon}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>

        <div className="ab">
          <div className="im rev abpic" style={{ height: 300 }} data-reveal="wipe">
            <img src="img/operation-theater.jpg" alt="ARCH Hospital operation theater" loading="lazy" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} data-reveal="up">
            <h3 style={{ fontSize: 32, lineHeight: 1.15, fontWeight: 700, letterSpacing: '-.8px' }}>Clean, Safe and<br />Patient-Friendly</h3>
            <p className="lead" style={{ fontSize: 16, lineHeight: 1.7 }}>
              A <strong>hygienic environment</strong>, disciplined management and a <strong>dedicated healthcare team</strong> — so every patient gets
              timely, transparent and professional care.
            </p>
            <a href="#facilities" style={{ fontWeight: 600 }}>See Our Facilities →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
