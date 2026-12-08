import AnimatedButton from './AnimatedButton.jsx';
import { Heart, Eye, Shield } from './Icons.jsx';

const values = [
  [<Heart key="h" />, 'Our Mission', 'Quality medical care with compassion, dignity and affordability.'],
  [<Eye key="e" />, 'Our Vision', 'No deserving patient kept from good care by its cost.'],
  [<Shield key="s" />, 'Our Values', 'Transparency, professionalism and timely service.'],
];

export default function About() {
  return (
    <section id="about" className="sec white">
      <div className="wrap">
        <div className="ab">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p className="eb">● About Us</p>
            <h2>Quality Care<br />You Can Afford</h2>
            <p className="lead" style={{ lineHeight: 1.7, maxWidth: 470 }}>
              Advanced healthcare is often available only at a high cost. ARCH Hospital brings <strong>modern diagnostic and
              treatment facilities</strong> to Karachi at <strong>highly affordable rates</strong> — without lowering the standard of care.
            </p>
            <AnimatedButton href="#services">Our Services</AnimatedButton>
          </div>
          <div className="im"><img src="img/reception.jpg" alt="ARCH Hospital reception" loading="lazy" /></div>
        </div>

        <div className="three">
          {values.map(([icon, title, text]) => (
            <div className="card" key={title}>
              <span className="ic">{icon}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>

        <div className="ab">
          <div className="im rev" style={{ height: 300 }}>
            <img src="img/operation-theater.jpg" alt="ARCH Hospital operation theater" loading="lazy" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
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
