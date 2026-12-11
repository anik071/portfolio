import { skillGroups } from "../content.js";
import Icon from "./Icon.jsx";

export default function Skills() {
  return (
    <section id="skills" className="screen skills" aria-labelledby="skills-title" style={{ "--h": 1 }}>
      <div className="wrap">
        <div className="sec-head sec-head-split">
          <div>
            <p className="mono label">Skills</p>
            <h2 id="skills-title" className="h2">Skills across four areas.</h2>
          </div>
          <p className="sec-lede">
            Machine learning and hardware are where most of my projects meet. Web, mobile and contest programming fill
            in the rest.
          </p>
        </div>

        <ul className="skill-grid">
          {skillGroups.map((g, i) => (
            <li key={g.id} className={`panel skill-card skill-${g.id}`}>
              <p className="mono skill-n">0{i + 1}</p>
              <h3 className="skill-title">{g.title}</h3>
              <p className="skill-line">{g.line}</p>
              <ul className="skill-icons" aria-label={`${g.title} tools`}>
                {g.icons.map((n) => (
                  <li key={n}>
                    <Icon name={n} size={20} label />
                  </li>
                ))}
                {g.chips.map((c) => (
                  <li key={c} className="skill-chip mono">
                    {c}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
