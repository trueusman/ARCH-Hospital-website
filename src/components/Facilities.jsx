import Lottie from './Lottie.jsx';
import { useState } from 'react';
import { gallery } from '../data.js';
import ShowMore, { useMobile } from './ShowMore.jsx';

const MOBILE_COUNT = 4;

export default function Facilities() {
  const mobile = useMobile();
  const [open, setOpen] = useState(false);
  const shown = mobile && !open ? gallery.slice(0, MOBILE_COUNT) : gallery;

  return (
    <section id="facilities" className="sec">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eb">● Inside ARCH</p>
            <h2>A Look at<br />Our Facilities</h2>
          </div>
          <div className="head-r">
            <Lottie src="lottie/facilities.json" poster="lottie/facilities.webp" className="lt-bed" />
            <p className="note">Modern &amp;<br />well-equipped</p>
          </div>
        </div>
        <div className="gal">
          {shown.map(([file, title]) => (
            <figure className="card" key={file}>
              <div className="fi"><img src={`img/${file}.jpg`} alt={`${title} at ARCH Hospital`} loading="lazy" /></div>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
        {mobile && <ShowMore open={open} total={gallery.length} label="facilities" onToggle={() => setOpen(!open)} sectionId="facilities" />}
      </div>
    </section>
  );
}
