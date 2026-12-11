# Abdul Kader Anik — Portfolio

Personal portfolio built with React + Vite. Live at **https://anik071.github.io/portfolio/**.

Focus: embedded IoT and machine learning. The home screen is a short overview (photo, roles, intro, awards) over a WebGL sensor-trace field, followed by a Skills screen. Projects come next: the ASL sign-detection project (Python model → MQTT → ESP8266 display) with an animated demo, five robotics builds each with its own animated visual (line follower, maze, gas alarm, irrigation, water tank), then software. Every section is one screen tall at 1440×900. A "Pause motion" button in the hero stops all looping animation, and reduced-motion settings are respected.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173/portfolio/
npm run build      # production build in dist/
npm run preview    # serve the build
```

Requires Node 20+.

## Editing content

Almost everything you'd want to change lives in **`src/content.js`**: name, links, highlights, robotics and software projects, contests, education, experience and skills. Images live in `src/assets/` and the CV in `public/Abdul_Kader_Anik_CV.pdf`.

- **Add a hardware build:** add an object to `builds` with a `chain` (sensor → MCU → actuator) and a `visual` (`line`, `maze`, `gas`, `soil`, `tank`, or add your own in `Behaviour.jsx`).
- **Featured project:** the ASL → ESP8266 project lives in `asl` in `content.js` and `src/components/Asl.jsx` (its demo animation is pure CSS, one 4 s loop).
- **Add a contest:** add `{ year, name }` to `contests`; add `cert` and `certAlt` to show a "View certificate" button.
- **Codeforces stats** load live from the Codeforces API (`src/hooks/useCodeforces.js`). If the API is down, the page shows a dash and a "300+" fallback for solved problems.

## Structure

```
src/
  content.js            all copy and data (skills, projects, contests, education)
  styles.css            design tokens + all styles
  motion.jsx            global pause for looping animation
  components/
    Hero.jsx            overview of Anik over the shader
    SignalField.jsx     WebGL hero effect (one context, still fallback, off-screen pause)
    Skills.jsx          four skill groups with real tool icons (Devicon, MIT)
    Asl.jsx             featured ML + IoT project with its animated demo
    Builds.jsx          robotics builds; Behaviour.jsx draws each build's animation
    Software.jsx  Contests.jsx  About.jsx  Contact.jsx  Header.jsx
    Lightbox.jsx        certificate viewer on native <dialog>
  hooks/useCodeforces.js
```

## Deploying to GitHub Pages

A workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The site is built for the `/portfolio/` path (see `vite.config.js`). If you move it to a different repo name or a custom domain, change `base` there.

## Accessibility

- One `main` landmark, skip link, logical heading order
- Visible focus rings; all targets ≥ 44px
- Text contrast ≥ 4.5:1 (signal orange is only used for large text and decoration)
- Keyboard-operable menu (Esc closes, focus returns) and certificate dialog
- Decorative shader hidden from screen readers; diagrams have text alternatives; a pause button for looping motion; respects `prefers-reduced-motion`
- No horizontal scrolling down to 320px
