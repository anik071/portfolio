/*
  Plan
  kind: service (a person hired) · site-kind: tech (embedded IoT + machine learning)
  palette: "carbon" — near-black board ground, one LED-lime signal for live states; a light paper band (About) as the contrast ground. No violet.
  type: Geist Variable / Geist Mono · radius: soft · buttons: pill
  home: hero = simple overview of Anik (photo, roles, intro, facts) over the shader ground (the one effect), then Skills
  projects: ASL (ML + IoT, animated demo) · Robotics (animated behaviour visuals, 4 s loops) · Software
  moments: ASL demo loop; robot / maze / gas / soil / tank behaviour loops — all paused by "Pause motion"
  screens @1440x900: hero 1 · skills 1 · projects/asl 1 · robotics 1 · software 1 · contests 1 · about 1 (light) · contact 1
*/
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Skills from "./components/Skills.jsx";
import Asl from "./components/Asl.jsx";
import Builds from "./components/Builds.jsx";
import Software from "./components/Software.jsx";
import Contests from "./components/Contests.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import { LightboxProvider } from "./components/Lightbox.jsx";
import { MotionProvider } from "./motion.jsx";

export default function App() {
  return (
    <MotionProvider>
      <LightboxProvider>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Skills />
          <Asl />
          <Builds />
          <Software />
          <Contests />
          <About />
          <Contact />
        </main>
      </LightboxProvider>
    </MotionProvider>
  );
}
