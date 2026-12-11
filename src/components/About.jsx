import { person, education, tutoring } from "../content.js";

export default function About() {
  return (
    <section id="about" className="screen about" aria-labelledby="about-title" style={{ "--h": 1 }}>
      <div className="wrap about-grid">
        <div className="about-photo">
          <img src={person.candid} alt="Abdul Kader Anik at a university event" loading="lazy" width="900" height="1007" />
        </div>

        <div className="about-body">
          <p className="mono label">About</p>
          <h2 id="about-title" className="h2">About Anik: student, tutor, builder.</h2>
          <p className="about-lede">
            I like problems with a physical answer: a robot that has to finish the course, a sensor that has to catch the
            leak in time, a hand sign that has to show up on a screen across the room.
          </p>

          <div className="about-cols">
            <div>
              <h3 className="mono label">Education</h3>
              <ul className="facts">
                {education.map((e) => (
                  <li key={e.title}>
                    <p className="f-title">{e.title}</p>
                    <p className="f-sub">{e.where}</p>
                    <p className="mono f-when">{e.when}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mono label">Experience</h3>
              <ul className="facts">
                <li>
                  <p className="f-title">{tutoring.title}</p>
                  <p className="mono f-when">
                    {tutoring.when} · {tutoring.where}
                  </p>
                  <ul className="f-points">
                    {tutoring.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
