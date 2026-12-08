// Shared SVG icons (same paths as the original site)
const base = { fill: 'none', strokeLinecap: 'round', 'aria-hidden': true };

export const Pulse = ({ size = 20, stroke = '#fff', width = 2.2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={stroke} strokeWidth={width} strokeLinejoin="round">
    <path d="M3 12h4l2-5 4 10 2-5h6" />
  </svg>
);

export const Heart = ({ size = 22, width = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke="#1A3BA8" strokeWidth={width}>
    <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5a5.5 5.5 0 0 0-10 3.5c0 2.3 1.5 4 3 5.5l7 7Z" />
  </svg>
);

export const Eye = ({ size = 22, width = 2, stroke = '#1A3BA8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={stroke} strokeWidth={width}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const Shield = ({ size = 22, width = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke="#1A3BA8" strokeWidth={width}>
    <path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const Clock = ({ size = 15, width = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke="#1A3BA8" strokeWidth={width}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
