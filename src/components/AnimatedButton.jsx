import '../styles/abtn.css';

// Animated button: on hover the arrow slides through, the text shifts,
// an orange circle grows to fill the button and the corners square off.
const Arrow = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
  </svg>
);

export default function AnimatedButton({ href, children, size, className = '', ...rest }) {
  const cls = 'abtn' + (size === 'sm' ? ' abtn-sm' : '') + (size === 'lg' ? ' abtn-lg' : '') + (className ? ' ' + className : '');
  const inner = (
    <>
      <Arrow className="arr-2" />
      <span className="text">{children}</span>
      <span className="circle" aria-hidden="true" />
      <Arrow className="arr-1" />
    </>
  );
  return href
    ? <a href={href} className={cls} {...rest}>{inner}</a>
    : <button className={cls} {...rest}>{inner}</button>;
}
