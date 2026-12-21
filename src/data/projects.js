import beyondteeImg from "../assets/images/projects/beyondtee-hoodie.png";
import govassistImg from "../assets/images/projects/govassist-home.png";
import ramgarhImg from "../assets/images/projects/ramgarh-escape-ui.png";
import hotelSunnyImg from "../assets/images/projects/hotel-sunny-point-ui.png";
import hrsikesaImg from "../assets/images/projects/hrsikesa-ui.png";
import sahikaraImg from "../assets/images/projects/sahikara-dex.jpg";
import avinyaImg from "../assets/images/projects/avinya-home.png";
import usArchitectImg from "../assets/images/projects/us-architect-hero.png";
import dishdashImg from "../assets/images/projects/dishdash-ui.png";
import pathfindingImg from "../assets/images/projects/pathfinding-ui.png";
import annapurnaImg from "../assets/images/projects/annapurna-ui.png";
import ritualsImg from "../assets/images/projects/rituals-revels-ui.png";
import robotImg from "../assets/images/projects/robot-arduino.jpg";
import saarthiImg from "../assets/images/projects/saarthi-navisense.jpg";

export const PROJECT_CATEGORIES = [
  "All",
  "Full-Stack",
  "AI & Systems",
  "Game Dev",
  "Web3 & Robotics",
  "Client & UI",
];

export const projects = [
  {
    id: "beyondtee",
    title: "BeyondTee — 3D Custom Apparel Platform",
    category: "Full-Stack",
    featured: true,
    img: beyondteeImg,
    desc: "Next-gen 3D e-commerce apparel customizer built with React Three Fiber, NestJS, Prisma, Docker, and Stripe.",
    fullDesc:
      "BeyondTee is a production-ready full-stack e-commerce platform that lets users design casual wear (t-shirts, hoodies, and more) in a real-time 3D viewport powered by Three.js and React Three Fiber. Engineered as a clean monorepo combining a Next.js storefront, modular NestJS API, Prisma ORM database layer, Docker Compose orchestration, Stripe checkout, and an admin analytics dashboard.",
    highlights: [
      "Real-time 3D garment rotation, zoom, lighting, and custom UV decal layering",
      "Dynamic typography & artwork upload mapped directly onto apparel meshes",
      "Modular NestJS REST backend with Prisma ORM & containerized Docker setup",
      "Stripe payment integration and admin sales/order analytics dashboard",
    ],
    skills: ["Next.js", "NestJS", "Three.js", "Prisma", "Stripe", "Docker"],
    githubUrl: "https://github.com/Rushikesh5102/BeyondTee",
    liveUrl: "https://rushikesh5102.github.io/BeyondTee/",
    liveLabel: "Live Demo",
  },
  {
    id: "govassist",
    title: "GovAssist AI — E-Governance Platform",
    category: "AI & Systems",
    featured: true,
    img: govassistImg,
    desc: "AI-powered platform simplifying Indian government schemes with FAISS RAG chat, OCR eligibility checks, and voice input.",
    fullDesc:
      "GovAssist bridges the gap between citizens and Indian government welfare schemes using Retrieval-Augmented Generation (RAG), semantic vector search in FAISS, automated OCR document analysis, and multilingual Whisper speech-to-text input. Built with a React + Vite + Tailwind frontend and a fast Python FastAPI backend powered by the Gemini API.",
    highlights: [
      "Personalized scheme discovery based on user demographic criteria",
      "RAG conversational assistant backed by FAISS vector embeddings & Gemini API",
      "Automated OCR document analysis for instant eligibility verification",
      "Multilingual support with voice-driven queries via Whisper STT",
    ],
    skills: ["Python", "FastAPI", "React", "FAISS", "Gemini API", "OCR"],
    githubUrl: "https://github.com/Rushikesh5102/GovAssist",
    liveUrl: null,
  },
  {
    id: "ramgarh-escape",
    title: "Ramgarh Escape — Retro Frontier Game",
    category: "Game Dev",
    featured: true,
    img: ramgarhImg,
    desc: "2D endless frontier runner game inspired by Sholay (1975), built in Godot 4.7 for Web, Windows & signed Android APK.",
    fullDesc:
      "An action-packed 2D endless retro frontier runner game inspired by Indian cinema's classic Sholay (1975). Players control Veeru and Jai escaping through rugged sandstone gorges on their vintage yellow BSA motorbike with sidecar, collecting Mohurs and Jhumkas, unleashing Dhanno Rush alongside Basanti, and enjoying a dynamic jukebox — backed by 107/107 passing automated tests.",
    highlights: [
      "Cross-platform build for Web (HTML5), Windows, and signed Android APK",
      "107/107 automated gameplay & regression tests passing",
      "Dynamic soundtrack jukebox, obstacles, power-ups & companion rush mode",
      "Built in Godot 4.7 with clean modular GDScript architecture",
    ],
    skills: ["Godot 4", "GDScript", "Web", "Android", "Windows", "Testing"],
    githubUrl: "https://github.com/Rushikesh5102/Ramgarh-Escape---Retro-Frontier-Runner-Game",
    liveUrl: "https://rushikesh5102.github.io/Ramgarh-Escape---Retro-Frontier-Runner-Game/",
    liveLabel: "Play Live",
  },
  {
    id: "hotel-sunny-point",
    title: "Hotel Sunny Point — Pure Veg Heritage",
    category: "Full-Stack",
    featured: true,
    img: hotelSunnyImg,
    desc: "Production hospitality platform for a heritage pure-veg restaurant (est. 1995) with dual themes and tri-lingual UI.",
    fullDesc:
      "Built for Hotel Sunny Point, Bhadrawati (serving 100% pure vegetarian South Indian & multi-cuisine dining since 1995). Crafted with Next.js 15, React 19, TypeScript, and Tailwind CSS, featuring dual Heritage Luxury / Natural Heritage themes, seamless tri-lingual localization (English, मराठी, हिन्दी), and multi-tenant Supabase backend readiness.",
    highlights: [
      "Tri-lingual experience switching seamlessly between English, मराठी & हिन्दी",
      "Dual theme system: Heritage Luxury and Natural Heritage aesthetics",
      "Next.js 15 + React 19 + TypeScript production deployment on Vercel",
      "Multi-tenant Supabase architecture ready for live ordering & reservations",
    ],
    skills: ["Next.js 15", "React 19", "TypeScript", "Tailwind", "Supabase"],
    githubUrl: "https://github.com/Rushikesh5102/Hotel-Sunny-Point",
    liveUrl: "https://hotel-sunny-point.vercel.app",
    liveLabel: "Live Site",
  },
  {
    id: "hrsikesa",
    title: "HṚṢĪKEŚA — Sovereign Personal AI OS",
    category: "AI & Systems",
    featured: true,
    img: hrsikesaImg,
    desc: "Personal AI Operating System & autonomous workforce engineered in TypeScript with CI/CD and local-first architecture.",
    fullDesc:
      "HṚṢĪKEŚA (हृषीकेश) is a sovereign personal AI operating system and autonomous workforce designed around modular agent orchestration, goal planning, knowledge graphs, tool execution, computer observation, strict approval guardrails, and verified CI automation — engineered to operate local-first with full transparency and audit logs.",
    highlights: [
      "Multi-agent workforce console covering Goals, Missions, Research & Memory",
      "Knowledge graph, MCP lifecycle, and modular skill execution fabric",
      "Human-in-the-loop approvals, security boundaries & audit verification",
      "Full architecture documentation & automated GitHub Actions CI pipeline",
    ],
    skills: ["TypeScript", "AI Agents", "MCP", "CI/CD", "Automation"],
    githubUrl: "https://github.com/Rushikesh5102/HRSIKESA-",
    liveUrl: null,
  },
  {
    id: "sahikara",
    title: "SAHIKARA — DEX Arbitrage Engine",
    category: "Web3 & Robotics",
    featured: true,
    img: sahikaraImg,
    desc: "Autonomous DEX arbitrage & quantitative market intelligence engine targeting EVM networks with strict risk guardrails.",
    fullDesc:
      "SAHIKARA is a research-driven, deterministic DEX arbitrage and quantitative market intelligence engine targeting high-throughput EVM blockchains. Built around a decoupled observer topology with multi-hop swap simulation, dynamic gas & slippage modeling, historical telemetry logging, and hard-coded risk kill switches.",
    highlights: [
      "Low-latency liquidity pool observation and spread simulation engine",
      "Multi-hop swap modeling accounting for pool fees, gas & price impact",
      "Strict risk-management guardrails with zero live capital exposure in Phase 0",
      "Historical spread, liquidity depth & MEV behavior telemetry logging",
    ],
    skills: ["TypeScript", "Web3", "EVM", "Polygon", "DeFi", "Quant"],
    githubUrl: "https://github.com/Rushikesh5102/Sahikara",
    liveUrl: null,
  },
  {
    id: "team-avinya",
    title: "Team Avinya Racing (eBAJA SAEINDIA)",
    category: "Client & UI",
    featured: false,
    img: avinyaImg,
    desc: "Official website for Team Avinya Racing (Open Throttle Racing Club), ADYPU Pune's eBAJA SAEINDIA racing team.",
    fullDesc:
      "Designed and developed the official web platform for Team Avinya Racing (Open Throttle Racing Club) at Ajeenkya DY Patil University, Pune. Showcases the electric all-terrain vehicle subsystems, team divisions, fabrication gallery, corporate sponsorship tiers, and national eBAJA SAEINDIA competition journey.",
    highlights: [
      "Live custom domain deployed at teamavinyaracing.com",
      "Responsive showcase of ATV subsystems, powertrain & engineering roster",
      "Sponsor presentation sections and optimized high-resolution media galleries",
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "eBAJA", "Responsive"],
    githubUrl: "https://github.com/Rushikesh5102/Team_Avinya_Racing",
    liveUrl: "https://teamavinyaracing.com/",
    liveLabel: "Live Site",
  },
  {
    id: "us-architect",
    title: "US Architects — Studio Platform",
    category: "Client & UI",
    featured: false,
    img: usArchitectImg,
    desc: "Official showcase website for US Architects in Pune featuring residential and commercial portfolios and local SEO.",
    fullDesc:
      "Official studio website developed for US Architects, a Pune-based architectural firm. Emphasizes clean editorial presentation of residential, commercial, and interior design projects alongside fast mobile performance, structured local SEO, and client consultation touchpoints.",
    highlights: [
      "Live custom domain deployed at usarchitects.in",
      "Curated Residential, Commercial, and Interior project galleries",
      "Local SEO optimization and deferred asset loading for fast load times",
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "SEO", "Responsive"],
    githubUrl: "https://github.com/Rushikesh5102/US-Architect",
    liveUrl: "https://usarchitects.in",
    liveLabel: "Live Site",
  },
  {
    id: "dishdash",
    title: "DishDash — Food Price Aggregator",
    category: "Full-Stack",
    featured: false,
    img: dishdashImg,
    desc: "Full-stack food delivery aggregator and price comparison platform with interactive analytics dashboards.",
    fullDesc:
      "DishDash lets users search and compare dish prices across multiple food delivery platforms in one place. Built with Next.js, Express, TypeScript, Sequelize, and MySQL — featuring interactive analytics dashboards, cross-platform search comparison, and a zero-config offline fallback mode.",
    highlights: [
      "Cross-platform dish search & live price comparison interface",
      "Interactive spending and restaurant analytics dashboards",
      "Zero-config offline fallback mode for seamless demos",
    ],
    skills: ["Next.js", "Express", "TypeScript", "MySQL", "Analytics"],
    githubUrl: "https://github.com/Rushikesh5102/DishDash-Food-App-Management-System",
    liveUrl: "https://rushikesh5102.github.io/DishDash-Food-App-Management-System/",
    liveLabel: "Live Demo",
  },
  {
    id: "pathfinding",
    title: "Pathfinding Visualizer",
    category: "AI & Systems",
    featured: false,
    img: pathfindingImg,
    desc: "Interactive real-time visualizer for 8 graph pathfinding algorithms and 4 maze generation techniques.",
    fullDesc:
      "An interactive educational web app built with Node.js, Express, and vanilla JavaScript that animates 8 classic pathfinding algorithms (Dijkstra, A*, BFS, DFS, Swarm & more) alongside 4 procedural maze generators in real time on a customizable grid.",
    highlights: [
      "Visualizes 8 shortest-path and search algorithms step-by-step",
      "4 procedural maze generation techniques with interactive wall drawing",
      "Adjustable animation speed and live node-traversal visualization",
    ],
    skills: ["Node.js", "Express", "JavaScript", "DSA", "Algorithms"],
    githubUrl: "https://github.com/Rushikesh5102/Pathfinding-Visualizer",
    liveUrl: null,
  },
  {
    id: "annapurna",
    title: "Annapurna — Culinary Heritage Platform",
    category: "Client & UI",
    featured: false,
    img: annapurnaImg,
    desc: "Responsive web app celebrating traditional Indian home cooking with curated regional meals, recipes, and cart.",
    fullDesc:
      "Annapurna brings the authentic flavors of traditional Indian home cooking to the web. Users can browse curated regional dishes, explore spices and chef recipes, track orders, and manage a full client-side shopping cart across a warm, responsive interface.",
    highlights: [
      "Curated regional Indian cuisine catalog and chef recipe guides",
      "Interactive shopping cart and order tracking flow",
      "Lightweight static architecture deployed cleanly on GitHub Pages",
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "E-Commerce", "UI/UX"],
    githubUrl: "https://github.com/Rushikesh5102/Annapurna",
    liveUrl: "https://rushikesh5102.github.io/Annapurna/",
    liveLabel: "Live Demo",
  },
  {
    id: "rituals-revels",
    title: "Rituals & Revels — Event Management",
    category: "Full-Stack",
    featured: false,
    img: ritualsImg,
    desc: "Responsive event management platform for planning, customizing, and booking traditional and corporate celebrations.",
    fullDesc:
      "A feature-rich event management system built to help users plan, customize, and book traditional, corporate, festive, and casual celebrations. Features responsive glassmorphism layouts, mobile navigation drawer, and Node.js/Express + MongoDB backend integration.",
    highlights: [
      "Support for weddings, corporate events, festivals, and private gatherings",
      "Clean responsive UI with animated mobile navigation drawer",
      "Modular Express + MongoDB architecture for booking management",
    ],
    skills: ["HTML5", "CSS3", "Node.js", "Express", "MongoDB"],
    githubUrl: "https://github.com/Rushikesh5102/Rituals-and-Revels",
    liveUrl: "https://rushikesh5102.github.io/Rituals-and-Revels/Frontend/index.html",
    liveLabel: "Live Demo",
  },
  {
    id: "obstacle-robot",
    title: "Multi-Mode Obstacle Avoiding Robot",
    category: "Web3 & Robotics",
    featured: false,
    img: robotImg,
    desc: "Custom 4WD Arduino UNO robot combining autonomous ultrasonic navigation, Bluetooth control, and voice modes.",
    fullDesc:
      "A custom-engineered 4WD robotic platform built on an Arduino UNO (ATmega328P) microcontroller. Combines servo-swept HC-SR04 ultrasonic autonomous obstacle avoidance, IR edge detection, HC-05 Bluetooth smartphone driving, and voice-command override via dual L298N motor drivers.",
    highlights: [
      "180° servo-swept ultrasonic obstacle avoidance finite-state machine",
      "Manual wireless override via HC-05 Bluetooth & voice-to-UART commands",
      "Decoupled motor and logic power rails on rechargeable 18650 Li-ion pack",
    ],
    skills: ["Arduino", "C/C++", "Robotics", "IoT", "Bluetooth"],
    githubUrl: "https://github.com/Rushikesh5102",
    liveUrl: null,
  },
  {
    id: "saarthi-navisense",
    title: "Saarthi NaviSense — Assistive Tech",
    category: "Web3 & Robotics",
    featured: false,
    img: saarthiImg,
    desc: "Smart assistive navigation concept for visually impaired and elderly users with ultrasonic sensing & voice feedback.",
    fullDesc:
      "An assistive engineering concept designed to help visually impaired and elderly individuals navigate independently. Pairs multi-zone ultrasonic transducers (for both ground-level and head-height hazards) with haptic vibration cues and synthesized voice feedback.",
    highlights: [
      "Dual-elevation ultrasonic sensing to eliminate curb/ground false alarms",
      "Non-intrusive haptic directional vibration array + voice prompts",
      "Low-power wearable architecture suited for cane or chest mounting",
    ],
    skills: ["Assistive Tech", "Embedded", "Sensor Fusion", "AI"],
    githubUrl: "https://github.com/Rushikesh5102",
    liveUrl: null,
  },
];
