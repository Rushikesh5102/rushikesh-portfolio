import { useState } from "react";
import "./About.css";
import Skills from "./Skills";

function About() {
  const [flip, setFlip] = useState(false);

  return (
    <div className="about" id="about">
      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div
          className="photo-card"
          onClick={() => setFlip(!flip)}
          title="Click to flip photo"
        >
          <div className={flip ? "photo-inner flip" : "photo-inner"}>
            {/* FRONT IMAGE */}
            <div className="photo-front">
              <img src="img3.png" alt="Rushikesh Pattiwar" />
            </div>

            {/* BACK IMAGE */}
            <div className="photo-back">
              <img src="img4.png" alt="Rushikesh Pattiwar alternate" />
            </div>
          </div>
        </div>

        <div className="text-about">
          <p>
            Hi, I&apos;m <strong>Rushikesh Pattiwar</strong>, a{" "}
            <strong>B.Tech Computer Science engineer at ADYPU, Pune</strong>{" "}
            with a foundation in{" "}
            <strong>Electrical Engineering (Diploma &amp; Licenses)</strong>. My
            work bridges software intelligence with real-world engineering —
            spanning full-stack web platforms, 3D graphics, AI &amp; RAG
            systems, robotics, embedded systems, Web3, and game development.
            <br />
            <br />
            I&apos;ve shipped production apps including{" "}
            <strong>BeyondTee</strong> (3D apparel customizer),{" "}
            <strong>GovAssist AI</strong> (civic RAG assistant),{" "}
            <strong>Hotel Sunny Point</strong> (tri-lingual Next.js 15 app),{" "}
            <strong>Ramgarh Escape</strong> (Godot 4 game with 107/107 tests),
            and official web platforms for{" "}
            <strong>Team Avinya Racing</strong> and{" "}
            <strong>US Architects</strong>.
            <br />
            <br />
            Currently building <strong>HṚṢĪKEŚA</strong> (sovereign personal AI
            OS) and <strong>SAHIKARA</strong> (deterministic DEX arbitrage
            research engine). Always open to high-impact engineering roles,
            freelance studio builds, hackathons, and open-source collaboration.
          </p>
        </div>
      </div>

      <Skills />
    </div>
  );
}

export default About;
