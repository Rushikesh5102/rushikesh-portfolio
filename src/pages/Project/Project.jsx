import "./Project.css";

import beyondteeImg from "../../assets/images/projects/beyondtee-hoodie.png";
import govassistImg from "../../assets/images/projects/govassist-home.png";
import ramgarhImg from "../../assets/images/projects/ramgarh-escape-ui.png";
import hotelSunnyImg from "../../assets/images/projects/hotel-sunny-point-ui.png";
import hrsikesaImg from "../../assets/images/projects/hrsikesa-ui.png";
import sahikaraImg from "../../assets/images/projects/sahikara-dex.jpg";
import avinyaImg from "../../assets/images/projects/avinya-home.png";
import usArchitectImg from "../../assets/images/projects/us-architect-hero.png";
import dishdashImg from "../../assets/images/projects/dishdash-ui.png";
import pathfindingImg from "../../assets/images/projects/pathfinding-ui.png";
import annapurnaImg from "../../assets/images/projects/annapurna-ui.png";
import ritualsImg from "../../assets/images/projects/rituals-revels-ui.png";
import robotImg from "../../assets/images/projects/robot-arduino.jpg";
import saarthiImg from "../../assets/images/projects/saarthi-navisense.jpg";

const projects = [
  {
    title: "BeyondTee — 3D Custom Apparel Platform",
    img: beyondteeImg,
    desc: "Next-gen 3D e-commerce apparel customizer built with React Three Fiber, NestJS, Prisma, Docker, and Stripe — featuring real-time UV texture mapping and admin analytics.",
    skills: ["Next.js", "NestJS", "Three.js", "Prisma", "Stripe"],
    githubUrl: "https://github.com/Rushikesh5102/BeyondTee",
    liveUrl: "https://rushikesh5102.github.io/BeyondTee/",
    liveLabel: "Live Demo",
  },
  {
    title: "GovAssist AI — E-Governance Platform",
    img: govassistImg,
    desc: "AI-powered platform simplifying Indian government schemes with FAISS RAG chat, Gemini API, OCR document eligibility checks, multilingual support, and Whisper voice input.",
    skills: ["Python", "FastAPI", "React", "FAISS", "Gemini API"],
    githubUrl: "https://github.com/Rushikesh5102/GovAssist",
    liveUrl: null,
  },
  {
    title: "Ramgarh Escape — Retro Frontier Game",
    img: ramgarhImg,
    desc: "2D endless frontier runner game inspired by Sholay (1975), built in Godot 4.7 for Web, Windows & signed Android APK — with 107/107 automated tests passing.",
    skills: ["Godot 4", "GDScript", "Web", "Android", "Game Dev"],
    githubUrl: "https://github.com/Rushikesh5102/Ramgarh-Escape---Retro-Frontier-Runner-Game",
    liveUrl: "https://rushikesh5102.github.io/Ramgarh-Escape---Retro-Frontier-Runner-Game/",
    liveLabel: "Play Live",
  },
  {
    title: "Hotel Sunny Point — Pure Veg Heritage",
    img: hotelSunnyImg,
    desc: "Production hospitality platform for a heritage pure-veg restaurant (est. 1995) with dual luxury themes, tri-lingual UI (EN | मराठी | हिन्दी), and multi-tenant Supabase readiness.",
    skills: ["Next.js 15", "React 19", "TypeScript", "Tailwind", "Supabase"],
    githubUrl: "https://github.com/Rushikesh5102/Hotel-Sunny-Point",
    liveUrl: "https://hotel-sunny-point.vercel.app",
    liveLabel: "Live Site",
  },
  {
    title: "HṚṢĪKEŚA — Sovereign Personal AI OS",
    img: hrsikesaImg,
    desc: "Personal AI Operating System & autonomous workforce engineered in TypeScript with CI/CD automation, modular agent orchestration, and strict local-first principles.",
    skills: ["TypeScript", "AI Agents", "CI/CD", "Automation"],
    githubUrl: "https://github.com/Rushikesh5102/HRSIKESA-",
    liveUrl: null,
  },
  {
    title: "SAHIKARA — DEX Arbitrage Engine",
    img: sahikaraImg,
    desc: "Autonomous DEX arbitrage & quantitative market intelligence engine targeting EVM networks with deterministic simulation, gas/slippage modeling, and hard risk guardrails.",
    skills: ["TypeScript", "Web3", "EVM", "Polygon", "DeFi"],
    githubUrl: "https://github.com/Rushikesh5102/Sahikara",
    liveUrl: null,
  },
  {
    title: "Team Avinya Racing (eBAJA SAEINDIA)",
    img: avinyaImg,
    desc: "Official website for Team Avinya Racing (Open Throttle Racing Club), ADYPU Pune's eBAJA SAEINDIA electric all-terrain racing buggy team.",
    skills: ["HTML5", "CSS3", "JavaScript", "eBAJA", "Automotive"],
    githubUrl: "https://github.com/Rushikesh5102/Team_Avinya_Racing",
    liveUrl: "https://teamavinyaracing.com/",
    liveLabel: "Live Site",
  },
  {
    title: "US Architects — Studio Platform",
    img: usArchitectImg,
    desc: "Official showcase website for US Architects in Pune featuring residential and commercial portfolios, responsive galleries, and local SEO optimization.",
    skills: ["HTML5", "CSS3", "JavaScript", "SEO", "Responsive"],
    githubUrl: "https://github.com/Rushikesh5102/US-Architect",
    liveUrl: "https://usarchitects.in",
    liveLabel: "Live Site",
  },
  {
    title: "DishDash — Food Price Aggregator",
    img: dishdashImg,
    desc: "Full-stack food delivery aggregator and price comparison platform built with Next.js, Express, TypeScript, and MySQL — featuring interactive analytics dashboards.",
    skills: ["Next.js", "Express", "TypeScript", "MySQL", "Analytics"],
    githubUrl: "https://github.com/Rushikesh5102/DishDash-Food-App-Management-System",
    liveUrl: "https://rushikesh5102.github.io/DishDash-Food-App-Management-System/",
    liveLabel: "Live Demo",
  },
  {
    title: "Pathfinding Visualizer",
    img: pathfindingImg,
    desc: "Interactive real-time visualizer for 8 graph pathfinding algorithms (Dijkstra, A*, BFS, DFS, Swarm & more) and 4 maze generation techniques.",
    skills: ["Node.js", "Express", "JavaScript", "DSA", "Algorithms"],
    githubUrl: "https://github.com/Rushikesh5102/Pathfinding-Visualizer",
    liveUrl: null,
  },
  {
    title: "Annapurna — Culinary Heritage Platform",
    img: annapurnaImg,
    desc: "Responsive web app celebrating traditional Indian home cooking with curated regional meals, spices, chef recipes, order tracking, and shopping cart.",
    skills: ["HTML5", "CSS3", "JavaScript", "E-Commerce", "UI/UX"],
    githubUrl: "https://github.com/Rushikesh5102/Annapurna",
    liveUrl: "https://rushikesh5102.github.io/Annapurna/",
    liveLabel: "Live Demo",
  },
  {
    title: "Rituals & Revels — Event Management",
    img: ritualsImg,
    desc: "Responsive event management platform designed for planning, customizing, and booking traditional, corporate, festive, and casual celebrations.",
    skills: ["HTML5", "CSS3", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/Rushikesh5102/Rituals-and-Revels",
    liveUrl: "https://rushikesh5102.github.io/Rituals-and-Revels/Frontend/index.html",
    liveLabel: "Live Demo",
  },
  {
    title: "Multi-Mode Obstacle Avoiding Robot",
    img: robotImg,
    desc: "Custom 4WD Arduino UNO robotic platform combining servo-swept ultrasonic autonomous navigation, HC-05 Bluetooth smartphone control, and voice-command modes.",
    skills: ["Arduino", "C/C++", "Robotics", "IoT", "Bluetooth"],
    githubUrl: "https://github.com/Rushikesh5102",
    liveUrl: null,
  },
  {
    title: "Saarthi NaviSense — Assistive Tech",
    img: saarthiImg,
    desc: "Smart assistive navigation concept for visually impaired and elderly users combining multi-zone ultrasonic sensing, haptic vibration alerts, and voice feedback.",
    skills: ["Assistive Tech", "Embedded", "Sensor Fusion", "AI"],
    githubUrl: "https://github.com/Rushikesh5102",
    liveUrl: null,
  },
];

export default function Project() {
  return (
    <section className="project reveal" id="project">
      <div className="title">
        <h2>Projects</h2>
      </div>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <span className="scroll-torn-fiber" aria-hidden="true" />
            <span className="scroll-torn-mid" aria-hidden="true" />
            <span className="scroll-torn-bg" aria-hidden="true" />
            <img src={project.img} alt={project.title} loading="lazy" />

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <div className="project-skills">
              {project.skills.map((skill, i) => (
                <span key={i}>{skill}</span>
              ))}
            </div>

            <div className="btns">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <i className="fab fa-github"></i> GitHub
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <i className="fas fa-external-link-alt"></i>{" "}
                  {project.liveLabel || "Live Demo"}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
