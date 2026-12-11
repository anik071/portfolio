import { useEffect, useRef, useState } from "react";
import { contact } from "../content.js";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contests", label: "Contests" },
  { href: "#about", label: "About" },
];

export function Mark() {
  // mark: a 3x3 sensor grid with one live node
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className="mark">
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <circle key={`${r}${c}`} cx={4 + c * 6} cy={4 + r * 6} r={r === 0 && c === 2 ? 2.6 : 1.7} className={r === 0 && c === 2 ? "mark-live" : ""} />
        ))
      )}
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    panel.current?.querySelector("a")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const f = [btn.current, ...panel.current.querySelectorAll("a")];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && i === f.length - 1) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#top">
          <Mark />
          <span>Abdul Kader Anik</span>
        </a>

        <nav aria-label="Main" className="nav-desktop">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a className="nav-link" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn-primary btn-sm header-cta" href={`mailto:${contact.email}`}>
          Email Anik
        </a>

        <button
          ref={btn}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="menu-panel"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-icon" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div id="menu-panel" ref={panel} className="menu-panel" hidden={!open}>
        <nav aria-label="Main mobile" className="wrap">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contact.email}`} onClick={() => setOpen(false)}>
                Email Anik
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
