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
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
