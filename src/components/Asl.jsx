import { asl } from "../content.js";

/**
 * Featured ML + IoT project. The visual is a live HTML/SVG demo of the real flow:
 * camera finds the hand → letters are recognised → the text travels to the ESP8266 → the display shows it.
 * One 4 s loop (paused by the motion toggle; shows the end state under reduced motion).
 */
function Hand() {
  // simple open-hand pictogram
  return (
    <svg className="asl-hand" viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <rect x="22" y="62" width="70" height="70" rx="26" />
      <rect x="25" y="20" width="15" height="58" rx="7.5" />
      <rect x="43" y="8" width="15" height="68" rx="7.5" />
      <rect x="61" y="12" width="15" height="64" rx="7.5" />
      <rect x="79" y="28" width="14" height="52" rx="7" />
      <rect x="0" y="72" width="15" height="48" rx="7.5" transform="rotate(-38 8 96)" />
    </svg>
  );
}

function Board() {
  return (
    <svg className="asl-board" viewBox="0 0 150 96" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="148" height="94" rx="8" className="b-pcb" />
      <path d="M14 18 h10 v10 h10 v-10 h10 v10 h10 v-10 h10" className="b-ant" />
      <rect x="72" y="40" width="40" height="34" rx="3" className="b-chip" />
      {Array.from({ length: 11 }).map((_, i) => (
        <circle key={i} cx={14 + i * 12.2} cy="86" r="2.2" className="b-pin" />
      ))}
      <circle cx="128" cy="18" r="4" className="b-led" />
      <text x="14" y="58" className="b-label">ESP8266</text>
    </svg>
  );
}

export default function Asl() {
  const word = asl.demoWord.split("");
  return (
    <section id="projects" className="screen asl" aria-labelledby="asl-title" style={{ "--h": 1 }}>
      <div className="wrap asl-grid">
        <div className="asl-copy">
          <p className="mono label">Projects · Machine learning + IoT</p>
          <h2 id="asl-title" className="h2">{asl.title}.</h2>
          <p className="sec-lede asl-lede">{asl.lede}</p>
          <ol className="asl-steps">
            {asl.steps.map((s, i) => (
              <li key={s.k}>
                <span className="mono asl-n">0{i + 1}</span>
                <span>
                  <strong>{s.k}.</strong> {s.t}
                </span>
              </li>
            ))}
          </ol>
          <ul className="asl-tags" aria-label="Topics">
            {asl.tags.map((t) => (
              <li key={t} className="mono">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="asl-demo"
          role="img"
          aria-label={`Demo: the laptop camera detects a hand, the recognised signs spell ${asl.demoWord}, and the text is published over MQTT to an ESP8266 that shows it on its display.`}
        >
          <div className="panel asl-laptop" aria-hidden="true">
            <div className="asl-bar">
              <span className="asl-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="mono">Laptop · Python model</span>
              <span className="mono asl-rec">
                <i /> Live
              </span>
            </div>
            <div className="asl-body">
              <div className="asl-cam">
                <Hand />
                <span className="asl-box">
                  <b />
                  <b />
                  <b />
                  <b />
                  <span className="mono asl-box-tag">Hand detected</span>
                </span>
              </div>
              <div className="asl-out">
                <p className="mono label">Recognised text</p>
                <p className="asl-word">
                  {word.map((c, i) => (
                    <span key={i} className={`asl-ch c${i}`}>
                      {c}
                    </span>
                  ))}
                  <span className="asl-caret" />
                </p>
                <p className="mono asl-send">
                  <span className="asl-send-dot" /> Publishing over MQTT
                </p>
              </div>
            </div>
          </div>

          <div className="asl-link" aria-hidden="true">
            <span className="mono asl-link-tag">MQTT</span>
            <svg viewBox="0 0 100 40" preserveAspectRatio="none">
              <path d="M50 0 V40" className="pw" pathLength="100" />
              <path d="M50 0 V40" className="asl-packet" pathLength="100" />
            </svg>
          </div>

          <div className="asl-device" aria-hidden="true">
            <Board />
            <span className="asl-wire" />
            <div className="asl-screen">
              <span className="mono asl-screen-text">{asl.demoWord}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
