import { contact, person } from "../content.js";
import ExtLink from "./ExtLink.jsx";
import { Mark } from "./Header.jsx";

export default function Contact() {
  const [user, domain] = contact.email.split("@");
  return (
    <section id="contact" className="screen contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-top">
          <img className="contact-face" src={person.headshot} alt="Abdul Kader Anik" width="96" height="96" loading="lazy" />
          <div>
            <p className="mono label">Contact</p>
            <h2 id="contact-title" className="h2">Contact: start with an email.</h2>
            <p className="sec-lede">Reach out for any inquiries or collaborations.</p>
          </div>
        </div>

        <a className="mail" href={`mailto:${contact.email}`}>
          <span>{user}</span>
          <span className="mail-domain">@{domain}</span>
        </a>

        <ul className="contact-links">
          <li><ExtLink href={contact.github}>GitHub</ExtLink></li>
          <li><ExtLink href={contact.codeforces}>Codeforces</ExtLink></li>
          <li><ExtLink href={contact.facebook}>Facebook</ExtLink></li>
          <li><ExtLink href={contact.whatsapp}>WhatsApp</ExtLink></li>
          <li>
            <a className="link" href={person.cv} download>
              Download the CV <span className="mono btn-tag">PDF</span>
            </a>
          </li>
        </ul>
      </div>

      <footer className="site-footer">
        <div className="wrap footer-row">
          <p className="brand brand-foot">
            <Mark /> Abdul Kader Anik
          </p>
          <p className="mono">© {new Date().getFullYear()} · Built in React · Icons: Devicon (MIT)</p>
          <a className="link" href="#top">Back to top</a>
        </div>
      </footer>
    </section>
  );
}
