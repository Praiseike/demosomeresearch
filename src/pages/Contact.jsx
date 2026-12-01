import usePageTitle from "../hooks/usePageTitle";
import { email } from "../data/site";
import { services } from "../data/services";

export default function Contact() {
  usePageTitle("Initiate a project");

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const lines = [
      `Name: ${name}`,
      `Email: ${form.get("email") || ""}`,
      `Organisation: ${form.get("organisation") || ""}`,
      `Deadline: ${form.get("deadline") || ""}`,
      `Service: ${form.get("service") || ""}`,
      "",
      String(form.get("details") || ""),
    ];
    const subject = `Project brief — ${name || "Desmosome"}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">Initiate a project</p>
          <h1>Bring us the work that must hold up.</h1>
          <p className="lead">
            Send your parameters, data and deadline. A named lead will acknowledge
            the brief and confirm scope before work begins.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="brief">
            <div>
              <h2>Project brief</h2>
              <p className="intro">
                A precise brief replaces discovery meetings. The more context you
                give, the faster we can quote.
              </p>
              <form className="form" id="brief-form" onSubmit={submit}>
                <div className="row">
                  <div>
                    <label htmlFor="name">Your name</label>
                    <input id="name" name="name" type="text" required />
                  </div>
                  <div>
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required />
                  </div>
                </div>
                <div className="row">
                  <div>
                    <label htmlFor="org">Organisation / institution</label>
                    <input id="org" name="organisation" type="text" />
                  </div>
                  <div>
                    <label htmlFor="deadline">Target deadline</label>
                    <input
                      id="deadline"
                      name="deadline"
                      type="text"
                      placeholder="e.g. 3 weeks"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="service">Service line</label>
                  <select id="service" name="service">
                    {services.map((service) => (
                      <option key={service.slug}>{service.title}</option>
                    ))}
                    <option>Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="details">The question, data and rules</label>
                  <textarea
                    id="details"
                    name="details"
                    placeholder="What decision should this work support? What data or drafts do you hold? Any institution or journal rules we must follow?"
                  ></textarea>
                </div>
                <div>
                  <button className="btn gold" type="submit">
                    Submit a project brief
                  </button>
                </div>
                <p className="hint">
                  Submitting opens your email client addressed to {email}. Prefer a
                  form? Use the project intake at tally.so/r/LZRWK1.
                </p>
              </form>
            </div>
            <aside>
              <div className="contact-card">
                <h3>Research enquiries</h3>
                <p>For commissions, partnerships and institutional work.</p>
                <a className="mail" href={`mailto:${email}`}>
                  {email}
                </a>
              </div>
              <div className="contact-card mt-4">
                <h3>What happens next</h3>
                <ol className="obj">
                  <li>First contact: a named lead acknowledges your message.</li>
                  <li>Scope and quote: we confirm scope, fixed price and window.</li>
                  <li>
                    Agreement and kickoff: we agree terms and confirm source
                    materials.
                  </li>
                  <li>
                    Assure and deliver: independent review, then delivery with a
                    revision window.
                  </li>
                </ol>
              </div>
              <div className="contact-card mt-4">
                <h3>Safeguards</h3>
                <p>
                  Ethical research practice · Transparent methods · Confidential
                  project handling · Evidence provenance maintained.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
