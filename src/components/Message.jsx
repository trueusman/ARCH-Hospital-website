import AnimatedButton from './AnimatedButton.jsx';
import { Pulse } from './Icons.jsx';

export default function Message() {
  return (
    <section className="sec">
      <div className="wrap msg">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <p className="eb">● Our Promise</p>
          <h2>A Message from<br />Our Management</h2>
          <p className="lead">To patients, families and referring doctors.</p>
          <div className="card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 540 }}>
            <span style={{ fontSize: 48, lineHeight: 0.5, color: 'var(--or)', fontWeight: 700 }}>“</span>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6 }}>
              Our aim is to <strong>close the gap between quality and affordability</strong>, so deserving patients get the best possible
              care without an unfair financial burden. Every patient referred to us is treated with <strong>respect, attention and
              professional care</strong>.
            </p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <span className="ic" style={{ background: 'var(--blue)' }}><Pulse size={22} width={2.4} /></span>
              <div>
                <b>Management</b>
                <div style={{ fontSize: 14, color: 'var(--mut)' }}>ARCH Hospital, Karachi</div>
              </div>
            </div>
          </div>
          <AnimatedButton href="#contact">Doctors: Refer a Patient</AnimatedButton>
        </div>
        <div className="im"><img src="img/waiting-area.jpg" alt="Patient waiting area at ARCH Hospital" loading="lazy" /></div>
      </div>
    </section>
  );
}
