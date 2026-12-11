import { contests, course, contact } from "../content.js";
import useCodeforces from "../hooks/useCodeforces.js";
import { useLightbox } from "./Lightbox.jsx";
import ExtLink from "./ExtLink.jsx";

const cap = (s) => (s ? s.replace(/\b\w/g, (c) => c.toUpperCase()) : "");

export default function Contests() {
  const cf = useCodeforces("Anik_071");
  const open = useLightbox();
  const ok = cf.status === "ok";
  const wait = cf.status === "loading";
  const v = (x, fb = "—") => (ok && x != null ? x : wait ? "…" : fb);

  return (
    <section id="contests" className="screen contests" aria-labelledby="contests-title" style={{ "--h": 1 }}>
      <div className="wrap">
        <div className="sec-head">
          <p className="mono label">Competitive programming</p>
          <h2 id="contests-title" className="h2 h2-wide">Contest record: 3 ICPC preliminaries, 7 IUPCs.</h2>
        </div>

        <div className="cp-grid">
          <div className="panel cf">
            <div className="cf-top">
              <p className="mono label">
                Codeforces · <ExtLink href={contact.codeforces}>Anik_071</ExtLink>
              </p>
              <p className="mono cf-live" aria-live="polite">
                <span className={`dot${ok ? " dot-on" : ""}`} aria-hidden="true" />
                {wait && "Fetching"}
                {ok && `Live${cf.rank ? ` · ${cap(cf.rank)}` : ""}`}
                {cf.status === "error" && "Offline"}
              </p>
            </div>
            <dl className="cf-stats">
              <div>
                <dt className="mono">Rating</dt>
                <dd className={ok ? "" : "dim"}>{v(cf.rating)}</dd>
              </div>
              <div>
                <dt className="mono">Max rating</dt>
                <dd className={ok ? "" : "dim"}>{v(cf.maxRating)}</dd>
              </div>
              <div>
                <dt className="mono">Problems solved</dt>
                <dd>{v(cf.solved, "300+")}</dd>
              </div>
            </dl>
            <dl className="cf-stats cf-stats-2">
              <div>
                <dt className="mono">ICPC preliminaries</dt>
                <dd>3</dd>
              </div>
              <div>
                <dt className="mono">IUPCs & contests</dt>
                <dd>7</dd>
              </div>
            </dl>
          </div>

          <div className="log">
            <table>
              <caption className="visually-hidden">Contests entered, newest first</caption>
              <thead>
                <tr>
                  <th scope="col" className="mono">Year</th>
                  <th scope="col" className="mono">Contest</th>
                  <th scope="col">
                    <span className="visually-hidden">Certificate</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {contests.map((c) => (
                  <tr key={c.name}>
                    <td className="mono log-y">{c.year}</td>
                    <th scope="row" className="log-n">
                      {c.name}
                    </th>
                    <td className="log-a">
                      {c.cert && (
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => open({ src: c.cert, alt: c.certAlt, title: c.name })}>
                          View certificate<span className="visually-hidden">: {c.name}</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="mono log-y">Course</td>
                  <th scope="row" className="log-n">
                    {course.name}
                  </th>
                  <td className="log-a">
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => open({ src: course.cert, alt: course.certAlt, title: "Microsoft MS-4005" })}>
                      View certificate<span className="visually-hidden">: Microsoft MS-4005</span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
