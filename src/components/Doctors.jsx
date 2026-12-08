import { useEffect, useState } from 'react';
import { docs, depts } from '../data.js';
import { Clock } from './Icons.jsx';
import { needsCall, callLink, PhoneIcon } from '../call.jsx';

const callLabel = () => 'Call to book';

const perPage = () => (window.innerWidth <= 600 ? 3 : 4);

const DocSvg = () => (
  <svg width="150" height="175" viewBox="0 0 150 180" aria-hidden="true">
    <circle cx="75" cy="60" r="34" fill="#A9BCEF" />
    <path d="M10 180c4-50 30-80 65-80s61 30 65 80Z" fill="#fff" />
    <path d="M58 104c0 30 6 46 17 52s17-22 17-52" fill="none" stroke="#1A3BA8" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="75" cy="157" r="6" fill="#E0501B" />
  </svg>
);

export default function Doctors() {
  const [dept, setDept] = useState('All');
  const [page, setPage] = useState(0);
  const [n, setN] = useState(perPage);

  // Back to the first page when the cards-per-page count changes (same as original)
  useEffect(() => {
    const onResize = () => {
      const next = perPage();
      setN((cur) => {
        if (cur !== next) setPage(0);
        return next;
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const list = dept === 'All' ? docs : docs.filter((d) => d.dept === dept);
  const pages = Math.max(1, Math.ceil(list.length / n));
  const cur = Math.min(page, pages - 1);
  const shown = list.slice(cur * n, cur * n + n);

  return (
    <section id="doctors" className="sec white">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eb">● Our Consultants</p>
            <h2>Meet Our<br />Expert Doctors</h2>
            <p className="lead">Qualified. Experienced. Here for you.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 14, color: 'var(--mut)', fontWeight: 600 }}>{cur + 1} / {pages}</span>
            <button className="arr" aria-label="Previous doctors" onClick={() => setPage((cur - 1 + pages) % pages)}>‹</button>
            <button className="arr on" aria-label="Next doctors" onClick={() => setPage((cur + 1) % pages)}>›</button>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Departments">
          {['All', ...depts].map((name) => (
            <button
              key={name}
              className="tab"
              role="tab"
              aria-selected={name === dept}
              onClick={() => { setDept(name); setPage(0); }}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="grid4" aria-live="polite">
          {shown.map((d) => (
            <div className="card doc" key={d.name + d.dept}>
              <div className="ph" role="img" aria-label={'Illustration for ' + d.name}>
                <DocSvg />
                <span className="ini">{d.ini}</span>
              </div>
              <div className="tx">
                <b>{d.name}</b>
                <span className="r">{d.role}</span>
                <span className="q">{d.quals}</span>
              </div>
              <div className="when"><Clock />{d.when}</div>
              {needsCall(d) && <a className="dcall oncall" href={callLink(d)} aria-label={`${callLabel(d)} — ${d.name}`}>
                <PhoneIcon />
                {callLabel(d)}
              </a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
