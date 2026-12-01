import { Link, useParams } from "react-router-dom";
import CTA from "../components/CTA";
import ProcessChart from "../components/ProcessChart";
import usePageTitle from "../hooks/usePageTitle";
import { commonEnd, commonStart, findService } from "../data/services";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = findService(slug);
  usePageTitle(service ? service.title : "Service");

  if (!service) {
    return <NotFound />;
  }

  const steps = [...commonStart, ...service.steps, commonEnd];

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">
            <Link to="/services" style={{ textDecoration: "none" }}>
              All services
            </Link>{" "}
            / Service {service.n} / {service.stage}
          </p>
          <h1>{service.title}</h1>
          <p className="lead">{service.tag}</p>
          <div className="chips">
            {service.includes.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          {service.note ? <p className="note">{service.note}</p> : null}
          <p style={{ margin: 0, color: "var(--muted)" }}>
            <b style={{ color: "var(--fg)" }}>Who it’s for:</b> {service.who}{" "}
            <b style={{ color: "var(--fg)" }}>Typical turnaround:</b>{" "}
            {service.turnaround}.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>How we carry out this work</h2>
          <p className="intro">
            From first contact to delivery, each step and the reason behind it.
          </p>
          <ProcessChart variant={service.variant} steps={steps} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap two">
          <div>
            <h2>What you receive</h2>
            <ul>
              {service.receive.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>What we need from you</h2>
            <ul>
              {service.need.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTA
        title="Start your brief."
        text="Send your parameters, data and deadline. We handle the rest."
        primaryLabel="Submit a project brief"
        secondaryLabel="Partner with us"
      />
    </>
  );
}
