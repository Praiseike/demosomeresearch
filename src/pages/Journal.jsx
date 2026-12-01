import CTA from "../components/CTA";
import usePageTitle from "../hooks/usePageTitle";

const articles = [
  ["Methods", "Designing a sensitivity analysis people can actually read"],
  ["Policy", "Building safety after compliance: the accountability layer"],
  ["Field notes", "What West African health systems teach us about research velocity"],
];

export default function Journal() {
  usePageTitle("Journal");

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eb">11 // The Journal</p>
          <h1>Notes from the evidence desk.</h1>
          <p className="lead">
            Field notes, method explainers and policy dispatches from the work
            behind the work.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">Featured inquiry · Population health</p>
          <div className="feature">
            <div>
              <h2>Why implementation evidence fails at the moment of decision</h2>
              <p>
                A field note on the hidden distance between a technically sound
                finding and an institution's ability to act on it.
              </p>
              <a className="lk" href="#top">
                Read the abstract
              </a>
            </div>
            <div className="note">
              <p className="mb-0">
                <b>Editorial note.</b> The gap is rarely analytical. It is usually a
                mismatch between the shape of the evidence and the shape of the
                decision. This dispatch looks at how to close it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eb">Latest</p>
          <h2>From the editorial desk.</h2>
          <ul className="article-list">
            {articles.map(([tag, title]) => (
              <li key={title}>
                <span className="tag">{tag}</span>
                <div>
                  <h3>{title}</h3>
                </div>
                <span className="meta">6 min read · Editorial desk</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
    </>
  );
}
