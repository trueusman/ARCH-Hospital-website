import FaqScene from './FaqScene.jsx';
import { useState } from 'react';
import { faq } from '../data.js';

// Turns **text** into bold text
const rich = (str) => str.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
const plain = (str) => str.replaceAll('**', '');

export default function Faq() {
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const list = term ? faq.filter(([ques, ans]) => (ques + ' ' + plain(ans)).toLowerCase().includes(term)) : faq;

  return (
    <section id="faq" className="sec">
      <div className="wrap fq">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <p className="eb">● FAQ</p>
          <h2>Frequently Asked<br />Questions</h2>
          <p className="lead">Quick answers to common questions.</p>
          <label className="fsearch" aria-label="Search questions">
            <input type="search" placeholder="Search your question…" value={q} onChange={(e) => setQ(e.target.value)} />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1A3BA8" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
          </label>
          <p className="note" style={{ marginTop: 18 }}>We’re here<br />to help!</p>
          <FaqScene />
        </div>
        <div>
          {list.map(([ques, ans], i) => (
            <details key={ques} open={!term && i === 0}>
              <summary>{ques}</summary>
              <p>{rich(ans)}</p>
            </details>
          ))}
          {list.length === 0 && <p className="fempty">No questions match “{q}”. Please <a href="#contact">contact us</a>.</p>}
        </div>
      </div>
    </section>
  );
}
