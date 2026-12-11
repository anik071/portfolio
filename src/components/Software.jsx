import { software, contact } from "../content.js";
import Icon from "./Icon.jsx";
import ExtLink from "./ExtLink.jsx";

export default function Software() {
  return (
    <section id="software" className="screen software" aria-labelledby="software-title" style={{ "--h": 1 }}>
      <div className="wrap">
        <div className="sec-head sec-head-split">
          <div>
            <p className="mono label">Projects · Software</p>
            <h2 id="software-title" className="h2">Two mobile apps and the web projects that came first.</h2>
          </div>
          <p className="sec-lede">
            <ExtLink href={contact.github}>See every repository on GitHub</ExtLink>
          </p>
        </div>

        <ul className="sw-grid">
          {software.map((p) => (
            <li key={p.id} className={`panel sw${p.image ? " sw-shot" : ""}`}>
              {p.image ? (
                <a className="sw-media" href={p.links[0].href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                  <img src={p.image} alt="" loading="lazy" width="600" height="600" />
                </a>
              ) : (
                <div className="sw-icons">
                  {p.icons.map((i) => (
                    <Icon key={i} name={i} size={34} />
                  ))}
                </div>
              )}
              <div className="sw-body">
                <p className="mono label">{p.kicker}</p>
                <h3 className="sw-title">{p.title}</h3>
                <p className="sw-text">{p.summary}</p>
                <p className="mono sw-stack">{p.stack}</p>
                <p className="sw-links">
                  {p.links.map((l) => (
                    <ExtLink key={l.href} href={l.href}>
                      {l.label}
                      <span className="visually-hidden">: {p.title}</span>
                    </ExtLink>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
