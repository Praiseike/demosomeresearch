import { useState } from "react";
import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import ProcessChart from "../components/ProcessChart";
import ServiceWheel from "../components/ServiceWheel";
import usePageTitle from "../hooks/usePageTitle";
import { commonEnd, commonStart, palette, services } from "../data/services";

const genericSteps = [
  ...commonStart,
  [
    "Specialist method",
    "Each service adds its own method step.",
    "Quality starts with the right approach.",
  ],
  [
    "Build and review",
    "Each service adds its own build step.",
    "Work is checked as it is made.",
  ],
  commonEnd,
];

export default function Services() {
  usePageTitle("Services");
  const [active, setActive] = useState(null);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">03 // Service categories</p>
          <h1>Five categories. Every deliverable mapped underneath.</h1>
          <p className="lead">
            Select a number on the wheel to see exactly how we run that service,
            from first contact to delivery.
          </p>
        </div>
      </section>

      <div className="wrap band">
        <ServiceWheel services={services} active={active} onActive={setActive} />
        <ul className="lg">
          {services.map((service, i) => (
            <li
              key={service.slug}
              className={active === i ? "on" : ""}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              <Link to={`/services/${service.slug}`}>
                <span
                  className="n"
                  style={{ "--c": palette[i][0], "--tc": palette[i][1] }}
                >
                  {i + 1}
                </span>
                <span>
                  <b>{service.title}</b>
                  <span className="d">{service.tag}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <section className="sec">
        <div className="wrap">
          <h2>Our service lines</h2>
          <p className="intro">
            Each is mapped to a stage of the R2I model. Start a brief to open its
            page.
          </p>
          <div className="tiles">
            {services.map((service) => (
              <div className="tile" key={service.slug}>
                <span className="st">{service.stage}</span>
                <h3>{service.title}</h3>
                <ul>
                  {service.includes.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{service.tag}</p>
                <p className="tt">Typical turnaround: {service.turnaround}</p>
                <Link className="lk" to={`/services/${service.slug}`}>
                  Start a brief
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>How every project runs</h2>
          <p className="intro">
            Seven steps sit behind every service, with two specialist steps in the
            middle.
          </p>
          <ProcessChart variant="A" steps={genericSteps} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>Included in every service</h2>
          <div className="prac">
            <div>
              <b>A named lead</b>
              <span>One accountable person from first contact.</span>
            </div>
            <div>
              <b>A fixed quote</b>
              <span>Scope, price and window agreed up front.</span>
            </div>
            <div>
              <b>Quality review</b>
              <span>Independent checks before delivery.</span>
            </div>
            <div>
              <b>Confidential handling</b>
              <span>Your data and drafts stay private.</span>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Ready to start?"
        text="Send your parameters, data and deadline. We handle the rest."
        primaryLabel="Submit a project brief"
        secondaryLabel="Partner with us"
      />
    </>
  );
}
