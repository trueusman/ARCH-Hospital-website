import Lottie from './Lottie.jsx';
import { useEffect, useRef, useState } from 'react';
import { Heart } from './Icons.jsx';
import '../styles/soon.css';

// Online patient accounts aren't ready yet. Any click on a Log In / Sign up link
// opens this popup instead of leaving the page.
const ACCOUNT_LINK = /(^|\/)(login|signup)\.html$/;

export default function ComingSoon() {
  const ref = useRef(null);
  const [kind, setKind] = useState('login');

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const m = a.getAttribute('href').match(ACCOUNT_LINK);
      if (!m) return;
      e.preventDefault();
      setKind(m[2]);
      if (!ref.current.open) ref.current.showModal();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = () => ref.current.close();

  return (
    <dialog
      ref={ref}
      className="soon-pop"
      aria-labelledby="soon-title"
      onClick={(e) => { if (e.target === ref.current) close(); }}
    >
      <div className="soon-box">
        <button type="button" className="soon-x" aria-label="Close" onClick={close}>×</button>
        <Lottie src="lottie/doctor.json" poster="lottie/doctor.webp" className="soon-art" fallback={<span className="soon-ic"><Heart size={30} width={1.8} /></span>} />
        <span className="soon-tag">Coming soon</span>
        <h2 id="soon-title">{kind === 'signup' ? 'Patient sign up' : 'Patient login'} is on its way</h2>
        <p>
          Our <strong>online patient account system</strong> is coming soon. Until then, please{' '}
          <strong>contact the hospital</strong> for your appointments and reports.
        </p>
        <div className="soon-acts">
          <a href="#book" className="soon-btn" onClick={close}>Book an Appointment</a>
          <button type="button" className="soon-ok" onClick={close}>OK, got it</button>
        </div>
      </div>
    </dialog>
  );
}
