import { useEffect, useRef } from "react";
import { builds } from "../content.js";
import Behaviour from "./Behaviour.jsx";
import { useMotion, prefersReducedMotion } from "../motion.jsx";

export default function Builds() {
  const ref = useRef(null);
  const { paused } = useMotion();

  // SMIL motion (robot, maze) follows the global pause and reduced-motion settings.
  useEffect(() => {
    const stop = paused || prefersReducedMotion();
    ref.current?.querySelectorAll("svg.bv").forEach((svg) => {
      if (stop) {
        svg.pauseAnimations?.();
        if (prefersReducedMotion()) svg.setCurrentTime?.(1.6);
      } else svg.unpauseAnimations?.();
    });
  }, [paused]);

  return (
    <section ref={ref} id="robotics" className="screen builds" aria-labelledby="builds-title" style={{ "--h": 1 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="mono label">Projects · Robotics & embedded</p>
          <h2 id="builds-title" className="h2 h2-wide" style={{ maxWidth: "none" }}>
            Five hardware builds, two on the podium.
          </h2>
        </div>

        <ul className="build-grid">
          {builds.map((b, i) => (
            <li key={b.id} className={`panel build${b.award ? " build-feature" : ""}`}>
              <div className="build-visual">
                <Behaviour kind={b.visual} />
              </div>
              <div className="build-body">
                <div className="build-top">
                  <p className="mono build-n">B-0{i + 1}</p>
                  {b.award && <p className="award mono">{b.award}</p>}
                </div>
                <h3 className="build-title">{b.title}</h3>
                <p className="build-text">{b.summary}</p>
                <p className="mono build-chain">
                  {b.chain.map((c, j) => (
                    <span key={c}>
                      {j > 0 && <span aria-hidden="true" className="chain-arrow">→</span>}
                      <span className="visually-hidden">{j > 0 ? ", then " : "Signal path: "}</span>
                      {c}
                    </span>
                  ))}
                </p>
                {b.note && <p className="build-note">{b.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
