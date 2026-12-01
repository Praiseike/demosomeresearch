import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");

  return (
    <section className="hero">
      <div className="wrap">
        <p className="eb">404</p>
        <h1>That page is not in the record.</h1>
        <p className="lead">
          The link may be out of date, or the page may have moved.
        </p>
        <p>
          <Link className="btn p" to="/">
            Back to home
          </Link>
          <Link className="btn" to="/contact">
            Start a brief
          </Link>
        </p>
      </div>
    </section>
  );
}
