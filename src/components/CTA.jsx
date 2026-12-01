import { Link } from "react-router-dom";

export default function CTA({
  title = "The next question matters.",
  text = "Bring us the work that must hold up.",
  primaryTo = "/contact",
  primaryLabel = "Commission a project",
  secondaryTo = "/partners",
  secondaryLabel = "Partner with us",
}) {
  return (
    <section className="close">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn p" to={primaryTo}>
          {primaryLabel}
        </Link>
        <Link className="btn" to={secondaryTo}>
          {secondaryLabel}
        </Link>
      </div>
    </section>
  );
}
