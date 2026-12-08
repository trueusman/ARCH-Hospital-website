import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Eye, Heart, Pulse } from './components/Icons.jsx';
import './styles/login.css';
import Loader from './components/Loader.jsx';
import FlyButton from './components/FlyButton.jsx';

const errorStyle = { background: '#FDEDE6', color: '#C2410C' };

function Login() {
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState(null); // { error, text }
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sent, setSent] = useState(0);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() && !password) { setMsg({ error: true, text: 'Please enter your email address and password.' }); return; }
    if (!email.trim()) { setMsg({ error: true, text: 'Please enter your email address.' }); return; }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) { setMsg({ error: true, text: 'Please enter a valid email address.' }); return; }
    if (!password) { setMsg({ error: true, text: 'Please enter your password.' }); return; }
    // No patient accounts exist yet, so nothing can match: tell the person instead of pretending to log in.
    // Online accounts aren't ready yet: say so plainly. (When they are, check the account here and
    // show the "not registered" message with a Sign up link if it doesn't match.)
    setMsg({ text: 'Coming soon! Online patient login will be available shortly. For your reports, please contact the hospital.' });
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
          <h1>Welcome Back</h1>
          <p style={{ margin: 0, color: 'var(--mut)' }}>Log in to see your appointments and reports.</p>
          <label>Email address<input type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label className="pw">Password
            <input type={show ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}>
              <Eye size={20} stroke="#4A5578" />
            </button>
          </label>
          <div className="between">
            <label className="check"><input type="checkbox" />Remember me</label>
            <button type="button" className="link" onClick={() => setMsg({ text: 'To reset your password, please visit the reception desk or contact the hospital.' })}>Forgot password?</button>
          </div>
          {msg && (
            <p className="msg" role="status" style={msg.error ? errorStyle : undefined}>
              {msg.text}
              {msg.notFound && <> <a href="signup.html" style={{ fontWeight: 600, color: 'inherit', textDecoration: 'underline' }}>Create an account</a> or contact the hospital.</>}
            </p>
          )}
          <FlyButton label="Log In" go={sent} />
          <p style={{ margin: 0, textAlign: 'center', fontSize: 14, color: 'var(--mut)' }}>
            Don't have an account? <a href="signup.html" style={{ fontWeight: 600 }}>Sign up</a>
          </p>
          <p style={{ margin: 0, textAlign: 'center', fontSize: 14, color: 'var(--mut)' }}>
            Need help? Visit the reception desk or <a href="index.html#contact">contact us</a>.
          </p>
        </form>
        <div className="side">
          <span className="badge"><Heart size={30} width={1.8} /></span>
          <h2>Your Health<br />in Your Hands</h2>
          <p>Access your care, anytime, anywhere.</p>
          <div className="chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        </div>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Login />
  </StrictMode>
);
