import { PHONE } from './config.js';

// Doctors without a fixed sitting time ("On Call", "As scheduled") are booked by phone
export const needsCall = (d) => !/\d/.test(d.when);

// Doctor's own number first, then the hospital number, else go to the Contact section
export const callLink = (d) => {
  const num = (d && d.phone) || PHONE;
  return num ? 'tel:' + num.replace(/\s/g, '') : '#contact';
};

export const PhoneIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </svg>
);
