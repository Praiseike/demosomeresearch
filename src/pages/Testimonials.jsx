import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  usePageTitle("Testimonials");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">09 // Peer Testimonials</p>
          <h1>What the work earns, in their own words.</h1>
          <p className="lead">
            Scholars, clinicians and institutional leaders on what rigorous
            delivery changed for them.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="quote-wall">
            {testimonials.map((item) => (
              <figure className="quote" key={item.name}>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption className="who">
                  {item.name}
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
