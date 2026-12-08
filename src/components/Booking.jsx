import { useState } from 'react';
import { docs, depts } from '../data.js';
import { WHATSAPP } from '../config.js';

const today = () => {
  const t = new Date();
  return t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0');
};
const docOption = (d) => `${d.name} — ${d.when}`;
const docsIn = (dept) => docs.filter((d) => d.dept === dept);

export default function Booking() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dept, setDept] = useState(depts[0]);
  const [doc, setDoc] = useState(docOption(docsIn(depts[0])[0]));
  const [date, setDate] = useState('');
  const [msg, setMsg] = useState(null); // { error, content }

  const changeDept = (value) => {
    setDept(value);
    setDoc(docOption(docsIn(value)[0]));
  };

  const submit = (e) => {
    e.preventDefault();
    const n = name.trim(), ph = phone.trim();
    if (!n || !ph) {
      setMsg({ error: true, content: 'Please enter your name and phone number.' });
      return;
    }
    const text = `Appointment request — ${n}, ${ph}. ${dept}: ${doc}${date ? '. Date: ' + date : ''}`;
    if (WHATSAPP) {
      setMsg({
        content: (
          <>Almost done — <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`}>send your request on WhatsApp</a> and our team will confirm.</>
        ),
      });
    } else {
      setMsg({
        content: (
          <>Thank you, <strong>{n}</strong>. Your request is ready: <strong>{dept}, {doc.split(' — ')[0]}</strong>. Online booking is being set up — please <strong>visit or call the hospital</strong> to confirm.</>
        ),
      });
    }
  };

  return (
    <section id="book" className="sec white">
      <div className="wrap bk">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <p className="eb">● Appointments</p>
          <h2>Book an<br />Appointment</h2>
          <p className="lead" style={{ maxWidth: 400 }}>Choose a department and consultant, and our team will <strong>call you to confirm</strong> the time.</p>
          <div className="steps">
            <div><span>1</span>Choose a department &amp; doctor</div>
            <div><span>2</span>Pick a date</div>
            <div><span>3</span>We call you to confirm</div>
          </div>
        </div>

        <form className="card" noValidate onSubmit={submit}>
          <h3 style={{ fontSize: 22 }}>Appointment Details</h3>
          <div className="two">
            <label>Full name<input required autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label>Phone number<input type="tel" required autoComplete="tel" placeholder="03XX XXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          </div>
          <label>Department
            <select value={dept} onChange={(e) => changeDept(e.target.value)}>
              {depts.map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <label>Doctor
            <select value={doc} onChange={(e) => setDoc(e.target.value)}>
              {docsIn(dept).map((d) => <option key={d.name}>{docOption(d)}</option>)}
            </select>
          </label>
          <label>Preferred date<input type="date" min={today()} value={date} onChange={(e) => setDate(e.target.value)} /></label>
          {msg && (
            <p className="ok" role="status" style={msg.error ? { background: '#FDEDE6', color: '#C2410C' } : undefined}>
              {msg.content}
            </p>
          )}
          <button className="btn b-o" style={{ minHeight: 56, fontSize: 16 }}>Request Appointment →</button>
        </form>
      </div>
    </section>
  );
}
