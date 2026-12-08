import { gallery } from '../data.js';

export default function Facilities() {
  return (
    <section id="facilities" className="sec">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="eb">● Inside ARCH</p>
            <h2>A Look at<br />Our Facilities</h2>
          </div>
          <p className="note">Modern &amp;<br />well-equipped</p>
        </div>
        <div className="gal">
          {gallery.map(([file, title]) => (
            <figure className="card" key={file}>
              <div className="fi"><img src={`img/${file}.jpg`} alt={`${title} at ARCH Hospital`} loading="lazy" /></div>
              <figcaption>{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
