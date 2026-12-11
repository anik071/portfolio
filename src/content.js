// All site copy lives here. Edit this file to update the portfolio.
// Sources: Abdul Kader Anik's CV (Dec 2026, incl. the CV artifact) and the previous portfolio site.
// The sensor/actuator chains on the robotics cards describe what each kind of system
// needs; correct them to the exact parts you used.

import headshot from "./assets/headshot.webp";
import candid from "./assets/candid.webp";
import certKuet from "./assets/cert-kuet.webp";
import certAust from "./assets/cert-aust.webp";
import certDuet from "./assets/cert-duet.webp";
import certRobotech from "./assets/cert-robotech.webp";
import certMicrosoft from "./assets/cert-microsoft.webp";
import shotTicTacToe from "./assets/shot-tictactoe.webp";
import shotTodo from "./assets/shot-todo.webp";

export const person = {
  name: "Abdul Kader Anik",
  short: "Anik",
  roles: ["CSE Student", "Competitive Programmer", "Robotics & Software"],
  intro:
    "Final-year Computer Science & Engineering student at SMUCT, Dhaka, and a competitive programmer. My robotics projects have won awards at university competitions, and I've been a private tutor since 2020.",
  headshot,
  candid,
  cv: "Abdul_Kader_Anik_CV.pdf",
};

export const contact = {
  email: "abdul.kader.anik.cse.071@gmail.com",
  whatsapp: "https://wa.me/8801560062878",
  github: "https://github.com/anik071",
  facebook: "https://www.facebook.com/AKanik1013",
  codeforces: "https://codeforces.com/profile/Anik_071",
};

export const heroFacts = [
  { k: "1st Runner-Up", v: "Line Follower Robot, SMUCT CSE Fest 2026" },
  { k: "2nd Runner-Up", v: "Fire & Gas Alert System, Project Showcasing 2025" },
  { k: "3 ICPC prelims", v: "and 7 inter-university contests" },
];

// Skills, grouped as on the CV. `icons` use real product icons (Devicon); `chips` are plain text.
export const skillGroups = [
  {
    id: "ml",
    title: "Machine learning",
    line: "Python models for vision tasks, like the ASL sign reader.",
    icons: ["python", "tensorflow", "pytorch"],
    chips: ["CNN", "ANN"],
  },
  {
    id: "hw",
    title: "Hardware & IoT",
    line: "Microcontrollers, sensors and messaging between devices.",
    icons: ["c", "cplusplus"],
    chips: ["ESP8266", "MQTT", "Embedded systems", "Sensors", "Robotics"],
  },
  {
    id: "web",
    title: "Web & mobile",
    line: "Full-stack web apps and cross-platform mobile apps.",
    icons: ["react", "expo", "flutter", "nodejs", "express", "mongodb"],
    chips: ["React Native"],
  },
  {
    id: "lang",
    title: "Programming",
    line: "The languages behind everything above, plus contest C++.",
    icons: ["python", "c", "cplusplus", "javascript", "java"],
    chips: ["Bangla (native)", "English"],
  },
];

// Featured ML + IoT project.
export const asl = {
  title: "ASL sign detection, sent to an ESP8266 display",
  lede:
    "A Python model on my laptop reads American Sign Language hand signs from the camera and turns them into text. The laptop publishes that text over MQTT to an ESP8266, which shows it on a display.",
  steps: [
    { k: "Detect", t: "The laptop camera finds my hand in the frame." },
    { k: "Recognise", t: "A Python ML model reads the sign as text." },
    { k: "Publish", t: "The text goes out over MQTT." },
    { k: "Display", t: "The ESP8266 receives it and prints it on the display." },
  ],
  tags: ["Python", "Computer vision", "MQTT", "ESP8266"],
  demoWord: "HELLO",
};

export const builds = [
  {
    id: "line-follower",
    visual: "line",
    title: "Line Follower Robot",
    summary: "Autonomous robot that tracks a marked line course on its own.",
    award: "1st Runner-Up · SMUCT CSE Fest 2026",
    note: "Also raced at NSU Cybernauts 2026, REACT (Southeast University) and FastRobox (BUBT).",
    chain: ["IR sensor array", "MCU", "Drive motors"],
  },
  {
    id: "fire-gas",
    visual: "gas",
    title: "Fire & Gas Detection and Alert System",
    summary: "Detects fire and hazardous gas and raises an alert in real time.",
    award: "2nd Runner-Up · Project Showcasing 2025, SMUCT",
    chain: ["Flame + gas sensors", "MCU", "Alarm"],
  },
  {
    id: "maze",
    visual: "maze",
    title: "Maze Solver",
    summary: "Autonomous bot that explores a maze and solves it on its own.",
    chain: ["Sensors", "MCU", "Drive motors"],
  },
  {
    id: "irrigation",
    visual: "soil",
    title: "Smart Agriculture Irrigation",
    summary: "Sensor-driven system that waters crops automatically.",
    chain: ["Soil sensor", "MCU", "Water pump"],
  },
  {
    id: "tank",
    visual: "tank",
    title: "Water Tank Level & Pump Controller",
    summary: "Watches the tank level and switches a submersible pump on and off.",
    chain: ["Level sensor", "MCU", "Pump"],
  },
];

export const software = [
  {
    id: "donedash",
    title: "DoneDash",
    kicker: "Campus gig marketplace",
    summary:
      "Mobile app that connects students who need a quick task done on campus with students who want to earn from it: deliveries, academic help, small physical jobs.",
    icons: ["react", "expo"],
    stack: "React Native · Expo",
    links: [{ label: "Read the source", href: "https://github.com/anik071/DoneDash-Micro-Gig-Marketplace" }],
  },
  {
    id: "takapulse",
    title: "Taka Pulse",
    kicker: "Expense tracker",
    summary: "Records monthly spending and sends the month's report as a PDF.",
    icons: ["flutter", "dart"],
    stack: "Flutter",
    links: [{ label: "Read the source", href: "https://github.com/anik071/takapulse" }],
  },
  {
    id: "tictactoe",
    title: "Tic Tac Toe",
    kicker: "Browser game",
    summary: "Turn tracking and a restart button, in plain JavaScript.",
    icons: ["javascript"],
    stack: "HTML · CSS · JavaScript",
    image: shotTicTacToe,
    links: [{ label: "Play the game", href: "https://anik071.github.io/tic-tac-toe" }],
  },
  {
    id: "todo",
    title: "To-Do List",
    kicker: "Web app",
    summary: "Tasks with all, active and completed filters.",
    icons: ["javascript"],
    stack: "HTML · CSS · JavaScript",
    image: shotTodo,
    links: [{ label: "Open the app", href: "https://anik071.github.io/to-do-list" }],
  },
];

export const contests = [
  { year: 2026, name: "SMUCT CSE Fest 2026" },
  { year: 2026, name: "DUET CSE Carnival 2026" },
  {
    year: 2025,
    name: "5th International Robotech Olympiad",
    cert: certRobotech,
    certAlt:
      "Certificate of appreciation for the programming contest segment of the 5th International Robo Tech Olympiad 2025, Uttara University",
  },
  { year: 2025, name: "DUET IUPC", cert: certDuet, certAlt: "Certificate of participation, DUET Inter University Programming Contest 2025" },
  { year: 2025, name: "AUST IUPC", cert: certAust, certAlt: "Certificate of participation, AUST Inter University Programming Contest 2025" },
  { year: 2025, name: "UIU CSE Fest 2025" },
  { year: 2025, name: "KUET BitFest", cert: certKuet, certAlt: "Certificate of participation, BITFEST 2025 programming contest at KUET" },
];

export const course = {
  name: "Microsoft MS-4005: Craft effective prompts for Microsoft Copilot for Microsoft 365",
  cert: certMicrosoft,
  certAlt: "Microsoft course completion certificate for MS-4005, Craft effective prompts for Microsoft Copilot for Microsoft 365",
};

export const education = [
  { title: "B.Sc. Computer Science & Engineering", where: "Shanto-Mariam University of Creative Technology, Dhaka", when: "Sep 2023 – now · 7th semester" },
  { title: "HSC & SSC, Science", where: "Government Mollartek Udayan High School & College", when: "2018 – 2022" },
];

export const tutoring = {
  title: "Private tutor",
  where: "Self-employed, Dhaka",
  when: "2020 – now",
  points: [
    "Tutor students of various classes, adapting lessons to each student's level and needs.",
    "Over six years of teaching alongside full-time study.",
  ],
};

export const iconNames = {
  python: "Python",
  c: "C",
  cplusplus: "C++",
  java: "Java (basic)",
  javascript: "JavaScript",
  typescript: "TypeScript",
  tensorflow: "TensorFlow",
  pytorch: "PyTorch",
  react: "React",
  expo: "Expo",
  nodejs: "Node.js",
  mongodb: "MongoDB",
  express: "Express",
  flutter: "Flutter",
  dart: "Dart",
};
