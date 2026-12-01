import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";
import { founder, team } from "../data/team";

export default function Leadership() {
  usePageTitle("Leadership & Researchers");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">12 // Leadership & Researchers</p>
          <h1>The people behind the evidence.</h1>
          <p className="lead">
            A founding research lead and a bench of specialists in statistics,
            computational biology, evidence synthesis, health economics and visual
            communication.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">Founder & research lead</p>
          <div className="profile">
            <div className="portrait">
              <span className="initials">{founder.initials}</span>
              <b>{founder.name.split(" ").slice(0, 2).join(" ")}</b>
              <span>{founder.role}</span>
            </div>
            <div>
              <h2>{founder.name}</h2>
              {founder.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">The team</p>
          <h2>The researchers and editors behind the work.</h2>
          <p className="intro">
            Specialists who own a stage of the rigor protocol, not a slide in a
            pitch deck.
          </p>
          <div className="team-grid">
            {team.map((member) => (
              <div className="team-card" key={member.name}>
                <h3>{member.name}</h3>
                <span className="role">{member.role}</span>
                <p>{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
