import { useState } from "react";
import { Link } from "react-router-dom";
import { email, socials } from "../data/site";

const year = new Date().getFullYear();

function Newsletter() {
  const [note, setNote] = useState("");

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const address = String(data.get("email") || "").trim();
    if (!address) return;
    setNote("Opening your email app…");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      "Newsletter subscription"
    )}&body=${encodeURIComponent(`Please add ${address} to the Desmosome newsletter.`)}`;
  }

  return (
    <form className="newsletter" onSubmit={submit}>
      <label htmlFor="news-email">Field notes, twice a month</label>
      <div className="newsletter-row">
        <input
          id="news-email"
          name="email"
          type="email"
          required
          placeholder="Email address"
          autoComplete="email"
        />
        <button type="submit">Subscribe</button>
      </div>
      {note ? <p className="newsletter-note">{note}</p> : null}
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link className="brand" to="/">
              Desmosome
              <small>Health Technology &amp; Research</small>
            </Link>
            <p className="mt-2">
              Evidence systems for consequential work. Applied research, publishing
              and institutional positioning delivered with rigor, speed and
              accountability.
            </p>
            <Newsletter />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/impacts">Impact</Link>
              </li>
              <li>
                <Link to="/partners">Partners</Link>
              </li>
              <li>
                <Link to="/repository">Repository &amp; Reports</Link>
              </li>
              <li>
                <Link to="/journal">Journal</Link>
              </li>
              <li>
                <Link to="/testimonials">Testimonials</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/leadership">Leadership &amp; Researchers</Link>
              </li>
              <li>
                <Link to="/contact">Initiate a project</Link>
              </li>
              <li>
                <Link to="/partners">Partner with us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Research enquiries</h4>
            <p className="mb-0">
              <a className="mail" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
            <p className="mb-0 mt-2" style={{ fontSize: 13 }}>
              Ethical research practice · Transparent methods · Confidential project
              handling · Evidence provenance maintained
            </p>
            <ul className="foot-social">
              {socials.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.label} <span>{item.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>
            © {year} Desmosome. Health Technology &amp; Research.
          </span>
          <span className="links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/ethics">Research ethics</Link>
            <Link to="/accessibility">Accessibility</Link>
            <a href="#top">Top</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
