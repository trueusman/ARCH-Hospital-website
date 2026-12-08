import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Eye, Heart, Pulse } from './components/Icons.jsx';
import './styles/login.css';
import Loader from './components/Loader.jsx';
import FlyButton from './components/FlyButton.jsx';

const errorStyle = { background: '#FDEDE6', color: '#C2410C' };

function Signup() {
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '', confirm: '', agree: false });
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState(null); // { error, text }
  const [sent, setSent] = useState(0);

  const set = (key) => (e) =>
    setF({ ...f, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const check = () => {
    if (!f.name.trim() || !f.email.trim() || !f.phone.trim() || !f.password) return 'Please fill in all the fields.';
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return 'Please enter a valid email address.';
    if (f.phone.replace(/\D/g, '').length < 10) return 'Please enter a valid phone number.';
    if (f.password.length < 8) return 'Password must be at least 8 characters.';
    if (f.password !== f.confirm) return 'Passwords do not match.';
    if (!f.agree) return 'Please agree to the terms to continue.';
    return '';
  };

  const submit = (e) => {
    e.preventDefault();
    const err = check();
    if (err) { setMsg({ error: true, text: err }); return; }
    setSent((n) => n + 1);
    setMsg({
      text: `Thank you, ${f.name.trim()}. Patient accounts are not live yet. Please contact the hospital for your reports.`,
    });
  };

  return (
    <>
      <Loader />
      <header>
        <div className="wrap">
          <a href="index.html" className="logo"><span className="m"><Pulse /></span>ARCH <em>Hospital</em></a>
          <a href="index.html" className="back">← Back to home</a>
        </div>
      </header>
      <main>
        <form noValidate onSubmit={submit}>
          <h1>Create Account</h1>
          <p style={{ margin: 0, color: 'var(--mut)' }}>Sign up to see your appointments and reports.</p>
          <label>Full name<input type="text" autoComplete="name" placeholder="Your name" value={f.name} onChange={set('name')} /></label>
          <label>Email address<input type="email" autoComplete="email" placeholder="you@example.com" value={f.email} onChange={set('email')} /></label>
          <label>Phone number<input type="text" inputMode="tel" autoComplete="tel" placeholder="03XX XXXXXXX" value={f.phone} onChange={set('phone')} /></label>
          <label className="pw">Password
            <input type={show ? 'text' : 'password'} autoComplete="new-password" placeholder="At least 8 characters" value={f.password} onChange={set('password')} />
            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}>
              <Eye size={20} stroke="#4A5578" />
            </button>
          </label>
          <label>Confirm password
            <input type={show ? 'text' : 'password'} autoComplete="new-password" value={f.confirm} onChange={set('confirm')} />
          </label>
          <label className="check">
            <input type="checkbox" checked={f.agree} onChange={set('agree')} />
            I agree to the hospital's terms and privacy policy
          </label>
          {msg && <p className="msg" role="status" style={msg.error ? errorStyle : undefined}>{msg.text}</p>}
          <FlyButton label="Sign Up" go={sent} />
          <p style={{ margin: 0, textAlign: 'center', fontSize: 14, color: 'var(--mut)' }}>
            Already have an account? <a href="login.html" style={{ fontWeight: 600 }}>Log in</a>
          </p>
        </form>
        <div className="side">
          <span className="badge"><Heart size={30} width={1.8} /></span>
          <h2>Join ARCH<br />Hospital</h2>
          <p>Your appointments and reports, all in one place.</p>
          <div className="chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        </div>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Signup />
  </StrictMode>
);
