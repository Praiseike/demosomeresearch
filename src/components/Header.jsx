import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { nav } from "../data/site";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          Desmosome
          <small>Health Technology &amp; Research</small>
        </Link>
        <nav
          aria-label="Primary navigation"
          className={"primary" + (open ? " open" : "")}
          id="primary-nav"
        >
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          <NavLink className="cta" to="/contact" onClick={() => setOpen(false)}>
            Initiate project
          </NavLink>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>
      </div>
    </header>
  );
}
