// Placeholder doctor portraits (drawn, so they work offline). Each doctor gets one of several looks.
// To use a real photo instead, add `photo: 'img/doctors/name.jpg'` to that doctor in data.js.
const SKIN = ['#F2C6A0', '#E0A47A', '#C98A5E', '#F5D2B5', '#B97A50', '#EBB48C'];
const HAIR = ['#2B2B35', '#4A3226', '#1E1E24', '#6B4A2E', '#2E2A28', '#3B2A20'];
// men get one of three short hairstyles; women doctors wear a headscarf (hijab) in a soft colour
const SCARF = ['#2E4A9E', '#7A4E8E', '#2F6F68', '#A3485A', '#4A5468', '#B0654A'];
const FEMALE = /\b(Subohi|Kouser|Priyah|Lubna|Zehra)\b/;

function Hair({ s, c }) {
  if (s === 0) return <path d="M43 58c0-24 14-36 32-36s32 12 32 36c-6-10-16-15-32-15s-26 5-32 15Z" fill={c} />;
  if (s === 1) return <path d="M42 62c-2-26 14-40 33-40 20 0 35 13 33 38-4-6-10-10-16-11-4-7-12-10-20-9-12 1-24 8-30 22Z" fill={c} />;
  return <path d="M44 56c2-22 15-33 31-33s29 11 31 33c-4-4-9-7-15-8l-16-5-16 5c-6 1-11 4-15 8Z" fill={c} />;
}

export const DocSvg = ({ v = 0, female = false, face = false }) => {
  const skin = SKIN[v % SKIN.length], hair = HAIR[v % HAIR.length], s = v % 3, scarf = SCARF[v % SCARF.length];
  return (
    <svg width="150" height="175" viewBox={face ? '13 14 124 124' : '0 0 150 180'} aria-hidden="true">
      {/* coat */}
      <path d="M10 180c4-48 30-76 65-76s61 28 65 76Z" fill="#fff" />
      <path d="M60 104l15 24 15-24c-5-2-10-3-15-3s-10 1-15 3Z" fill="#DCE5FA" />
      <path d="M75 128v52" stroke="#E3E8F5" strokeWidth="2" />
      {/* neck + face */}
      <path d="M66 88h18v18c-3 4-6 6-9 6s-6-2-9-6Z" fill={skin} />
      {female ? (
        <>
          {/* headscarf: wraps the head and drapes over the shoulders */}
          <path d="M75 20C41 20 34 48 36 72c2 22 8 34 2 46h74c-6-12 0-24 2-46 2-24-5-52-39-52Z" fill={scarf} />
          <path d="M44 104c10 8 20 12 31 12s21-4 31-12" fill="none" stroke="#000" strokeOpacity=".15" strokeWidth="2" />
          <ellipse cx="75" cy="66" rx="25" ry="29" fill={skin} />
          {/* folded front edge framing the face */}
          <path d="M48 66c-1-22 11-34 27-34s28 12 27 34c-4-14-14-22-27-22s-23 8-27 22Z" fill="#000" fillOpacity=".18" />
          <path d="M48 66c-1-22 11-34 27-34s28 12 27 34c-4-14-14-22-27-22s-23 8-27 22Z" fill={scarf} fillOpacity=".75" />
        </>
      ) : (
        <>
          <ellipse cx="75" cy="64" rx="28" ry="31" fill={skin} />
          <ellipse cx="47" cy="66" rx="4" ry="6" fill={skin} /><ellipse cx="103" cy="66" rx="4" ry="6" fill={skin} />
          <Hair s={s} c={hair} />
        </>
      )}
      {/* face details */}
      <circle cx="65" cy="66" r="2.6" fill="#2B2B35" /><circle cx="85" cy="66" r="2.6" fill="#2B2B35" />
      <path d="M68 80c4 3 10 3 14 0" fill="none" stroke="#9A5B40" strokeWidth="2.2" strokeLinecap="round" />
      {/* stethoscope */}
      <path d="M58 108c0 28 6 42 17 48s17-20 17-48" fill="none" stroke="#1A3BA8" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="75" cy="157" r="6" fill="#E0501B" />
    </svg>
  );
};

// A doctor's picture: their real photo if one is set, otherwise a drawn portrait.
export function DocPic({ d, i = 0, face = false }) {
  if (d.photo) return <img src={d.photo} alt="" loading="lazy" className="docphoto" />;
  return <DocSvg v={i} female={FEMALE.test(d.name)} face={face} />;
}
