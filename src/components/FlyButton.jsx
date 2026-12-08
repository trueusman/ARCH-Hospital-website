import { useEffect, useState } from 'react';

// Form submit button: paper plane bobs on hover. When `go` changes (a successful
// submit), the plane flies away, then a tick draws in smoothly, then it resets.
const FLY_MS = 650;
const DONE_MS = 2600;

export default function FlyButton({ label, go = 0, doneLabel = 'Done' }) {
  const [phase, setPhase] = useState('idle'); // idle → fly → done → idle

  useEffect(() => {
    if (!go) return undefined;
    setPhase('fly');
    const t1 = setTimeout(() => setPhase('done'), FLY_MS);
    const t2 = setTimeout(() => setPhase('idle'), FLY_MS + DONE_MS);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [go]);

  return (
    <button type="submit" className={'fly is-' + phase} aria-disabled={phase !== 'idle'}>
      <span className="svg-wrapper-1"><span className="svg-wrapper">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z" /></svg>
      </span></span>
      <span className="fly-text">{phase === 'done' ? doneLabel : label}</span>
      <span className="fly-done" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26">
          <circle className="ring" cx="12" cy="12" r="10.5" pathLength="1" />
          <path className="tick" d="M7 12.5l3.2 3.2L17.2 8.6" pathLength="1" />
        </svg>
        <span>{doneLabel}</span>
      </span>
    </button>
  );
}
