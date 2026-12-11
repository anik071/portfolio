import { heroFacts, person } from "../content.js";
import SignalField from "./SignalField.jsx";
import { useMotion } from "../motion.jsx";

export default function Hero() {
  const { paused, toggle } = useMotion();
  return (
    <section id="top" className="hero" aria-labelledby="hero-title" data-enter>
      <SignalField />
      <div className="wrap hero-inner">
        <div className="hero-main">
          <div className="hero-copy">
            <ul className="eyebrow mono hero-roles enter" style={{ "--i": 0 }} aria-label="Roles">
              {person.roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <h1 id="hero-title" className="hero-title enter" style={{ "--i": 1 }}>
              I'm Anik. I build robots, IoT devices and machine learning models.
            </h1>
            <p className="hero-sub enter" style={{ "--i": 2 }}>
              {person.intro}
            </p>
            <div className="hero-actions enter" style={{ "--i": 3 }}>
              <a className="btn btn-primary" href="#projects">
                See my projects
              </a>
              <a className="btn btn-ghost" href={person.cv} download>
                Download the CV <span className="mono btn-tag">PDF</span>
              </a>
            </div>
          </div>

          <div className="hero-photo enter" style={{ "--i": 2 }}>
            <img src={person.headshot} alt="Portrait of Abdul Kader Anik" width="480" height="480" />
          </div>
        </div>

        <div className="hero-foot enter" style={{ "--i": 4 }}>
          <dl className="hero-facts">
            {heroFacts.map((f) => (
              <div key={f.k} className="hero-fact">
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="pause-btn mono" aria-pressed={paused} onClick={toggle}>
            <span className={`pause-icon${paused ? " is-paused" : ""}`} aria-hidden="true" />
            {paused ? "Play motion" : "Pause motion"}
          </button>
        </div>
      </div>
    </section>
  );
}
