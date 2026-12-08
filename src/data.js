export const services = [
  ['Urgent & Medical Care', '24/7', 'M12 3v18M3 12h18'],
  ['Expert Consultants', '17 specialties', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c1-4.5 4-7 8-7s7 2.5 8 7'],
  ['Intensive Care (ICU)', 'Critical care', 'M3 12h4l2-5 4 10 2-5h6'],
  ['Pediatric ICU (PICU)', 'Children', 'M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM7 21v-5l-2-3 4-2h6l4 2-2 3v5'],
  ['Neonatal ICU (NICU)', 'Newborns', 'M4 14h16v5H4ZM6 14V9a6 6 0 0 1 12 0v5M10 10a2 2 0 1 0 4 0'],
  ['Laparoscopic Surgery', 'Advanced', 'M4 20 14 10M14 10l3-3 3 3-3 3ZM6 14l4 4'],
  ['Endoscopic Urology', 'Surgery', 'M5 4c4 0 4 6 8 6s4 6 8 6M5 4v4M21 16v4'],
  ['Lithotripsy (ESWL)', 'Kidney stones', 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z'],
  ['GI Endoscopy & Colonoscopy', 'Diagnostics', 'M4 4h6v6H4ZM10 7h4a6 6 0 0 1 6 6v7'],
  ['Operation Theater', 'Well-equipped', 'M3 17h18M6 17v4M18 17v4M5 13h14M9 4h6v5H9Z'],
  ['Pharmacy', '24/7', 'M8 3h8v4H8ZM6 7h12v14H6ZM12 11v6M9 14h6'],
  ['Ambulance Service', 'On call', 'M3 7h11v10H3ZM14 10h4l3 3v4h-7M7 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1M8.5 9.5v5M6 12h5'],
];

// D(name, department, role, qualifications, timing, phone)
// phone is optional: add a doctor's own desk/clinic number as the 6th value, e.g. '+92 21 1234 5678'.
// Without it, the doctor's Call button uses the hospital number from config.js.
const D = (name, dept, role, quals, when, phone = '') => ({ name, dept, role, quals, when, phone });

export const docs = [
  D('Prof. Dr. Shah Muhammad Noonari', 'General Surgery', 'Laparoscopic Surgeon & Urologist', 'MBBS, MCPS, FCPS', 'Mon–Fri · 12–2 PM'),
  D('Prof. Dr. Syed Fida Hussain', 'General Surgery', 'General & Laparoscopic Surgeon', 'MBBS, MS, Dip. Laparoscopy (London)', 'Sat · 2–5 PM'),
  D('Prof. Dr. Bilal Barki', 'General Surgery', 'General & Colorectal Surgeon', 'MBBS, FCPS', 'On Call'),
  D('Dr. Subohi Shakeel', 'General Surgery', 'General & Breast Surgeon', 'MBBS, FCPS', 'On Call'),
  D('Prof. Dr. Shahnawaz Rajper', 'Urology', 'Consultant Urologist', 'MBBS, MS (Urology)', 'Fri · 12–1 PM'),
  D('Prof. Dr. Shah Muhammad Noonari', 'Urology', 'General Surgeon & Urologist', 'MBBS, MCPS, FCPS', 'Mon–Fri · 12–2 PM'),
  D('Dr. Kouser Shah', 'Gynecology', 'Gynecologist & Obstetrician', 'MBBS (LUMS), MCPS', 'Mon–Sat · 4–8 PM'),
  D('Dr. Priyah Mansoor', 'Gynecology', 'Gynecologist & Obstetrician', 'MBBS, (FCPS)', 'Daily · 9 AM–3 PM'),
  D('Prof. Dr. Abdul Rab Bhutto', 'Medicine', 'Consultant Physician', 'MBBS, FCPS, FRCP (Glasg), FACP (USA)', 'Mon, Thu, Sat · 4–5 PM'),
  D('Dr. Noor Muhammad Solangi', 'Medicine', 'Professor of Medicine', 'MBBS, FCPS, FRCP (UK), FACP (USA)', 'On Call'),
  D('Dr. Naik Muhammad', 'Orthopedics', 'Orthopedic Surgeon', 'MBBS, FCPS', 'Tue, Thu, Sat · 2–3 PM'),
  D('Dr. Khalid Ahmed Hingorjo', 'Orthopedics', 'Orthopedic Surgeon', 'MBBS, MS (Ortho)', 'Mon, Wed · 2–3 PM'),
  D('Dr. Muhammad Danish Khan', 'Orthopedics', 'Orthopedic & Trauma Surgeon', 'MBBS, FCPS, MRCS (London)', 'On Call'),
  D('Dr. Umer Mamdouh', 'Gastroenterology', 'Gastroenterologist', 'MBBS, MD Gastro & Hepatology', 'Sat · 5–7 PM'),
  D('Dr. Waqas Mughis', 'Neurology', 'Neurosurgeon', 'MBBS, FCPS (Neurosurgery)', 'On Call'),
  D('Dr. Umar Farooq', 'Neurology', 'Neuro Physician', 'MBBS, FCPS (Med), DCN', 'On Call'),
  D('Dr. Ghulam Ali Narejo', 'Vascular Surgery', 'Vascular Surgeon', 'FCPS, FCPS (Vascular), MRCS, FACS', 'On Call'),
  D('Dr. Adnan Baig', 'Chest', 'Chest Physician', 'MBBS, FCPS', 'Tue, Thu · 8–9 PM'),
  D('Dr. Sunil Kumar', 'ENT', 'ENT Surgeon', 'MBBS, DLO, FICS', 'Mon–Sat · 1:30–2:30 PM'),
  D('Dr. Shoaib Ali Mughal', 'ENT', 'ENT Surgeon', 'MBBS, DLO', 'Tue, Wed · 3–4 PM'),
  D('Dr. Oam Parkash', 'Pediatrics', 'Pediatrician', 'MBBS, FCPS', 'Daily · 6–8 PM'),
  D('Dr. Rewa Chand', 'Pediatrics', 'Pediatric Surgeon', 'MBBS, FCPS', 'On Call'),
  D('Dr. Lubna', 'Pediatrics', 'Pediatric Nephrologist', 'MBBS, FCPS (Peds), FCPS (Nephrology)', 'On Call'),
  D('Dr. Jogindar', 'Radiology', 'Sonologist', 'MBBS, MCPS', 'On Call'),
  D('Dr. Nawaz', 'Radiology', 'Sonologist', 'Sonology', '11 AM–1 PM'),
  D('Dr. Moazam', 'Anesthesia', 'Anesthetist', 'MBBS, FCPS', 'As scheduled'),
  D('Dr. Fahad', 'Anesthesia', 'Anesthetist', 'MBBS, FCPS', 'As scheduled'),
  D('Dr. Munawar', 'Anesthesia', 'Anesthetist', 'MBBS, MCPS', 'As scheduled'),
  D('Dr. Zehra Jafferi', 'Physiotherapy', 'Physiotherapist', 'DPT, M.Phil Orthopedics', 'Mon, Tue · 3:30–6 PM'),
];

docs.forEach((d) => {
  const p = d.name.replace(/^(Prof\.\s*)?Dr\.?\s*/, '').replace(/^Syed\s+/, '').split(' ');
  d.ini = (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
});

export const depts = [...new Set(docs.map((d) => d.dept))];

export const gallery = [
  ['urgent-care-entrance', 'Urgent Care'],
  ['icu', 'ICU'],
  ['nicu', 'NICU'],
  ['picu', 'PICU'],
  ['operation-theater', 'Operation Theater'],
  ['labour-room', 'Labour Room'],
  ['private-room', 'Private Room'],
  ['laboratory', 'Laboratory'],
  ['pharmacy', '24/7 Pharmacy'],
];

export const faq = [
  ['How do I book an appointment?', 'Fill in the **Book an Appointment** form with your department, doctor and preferred date. Our team will **call you to confirm** the time.'],
  ['When are the consultants available?', 'Each consultant has **fixed days and timings**, shown on their card in Meet Our Expert Doctors. Doctors marked **On Call** are seen by arrangement — please contact us first.'],
  ['Is urgent care open all the time?', 'Yes. Urgent and medical care, the pharmacy and the ambulance service run **24 hours a day, 7 days a week**.'],
  ['Do you have intensive care for children and newborns?', 'Yes. Along with the adult **ICU**, we have a **Pediatric ICU (PICU)** and a **Neonatal ICU (NICU)**.'],
  ['Which surgeries do you perform?', 'General and advanced **laparoscopic surgery**, **endoscopic urology**, **lithotripsy (ESWL)**, orthopedic, ENT, vascular and pediatric surgery, plus **upper GI endoscopy** and **colonoscopy**.'],
  ['Where is ARCH Hospital?', '**Plot 61/1, Main Shahrah-e-Faisal**, near Star Gate, Moria Khan Goth, Shah Faisal Colony, Karachi.'],
];
