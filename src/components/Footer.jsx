import { WHATSAPP } from '../config.js';

export default function Footer() {
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="ft">
            <div className="fc" style={{ maxWidth: 340 }}>
              <span style={{ fontWeight: 700, fontSize: 24, color: '#fff' }}>ARCH <span style={{ color: '#FF9A70' }}>Hospital</span></span>
              <span style={{ fontSize: 15 }}>Better care for a healthier tomorrow. Plot 61/1, Main Shahrah-e-Faisal, Karachi.</span>
              <span style={{ fontSize: 15 }}>Urgent care, pharmacy &amp; ambulance open <strong>24/7</strong>.</span>
            </div>
            <div style={{ display: 'flex', gap: 56, flexWrap: 'wrap', fontSize: 15 }}>
              <div className="fc"><b>Hospital</b><a href="#home">Home</a><a href="#about">About</a><a href="#facilities">Facilities</a><a href="#contact">Contact</a></div>
              <div className="fc"><b>Patients</b><a href="#book">Book Appointment</a><a href="#doctors">Consultants</a><a href="#faq">FAQ</a><a href="login.html">Patient Log in</a><a href="signup.html">Sign up</a></div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid #2B47A8', marginTop: 32, paddingTop: 20, fontSize: 14 }}>
            © 2026 ARCH Hospital, Karachi. All rights reserved.
          </div>
        </div>
      </footer>
      <a className="wa" href={WHATSAPP ? 'https://wa.me/' + WHATSAPP : '#book'} aria-label="Chat on WhatsApp">
        <span className="sign">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
          </svg>
        </span>
        <span className="text">WhatsApp</span>
      </a>
    </>
  );
}
