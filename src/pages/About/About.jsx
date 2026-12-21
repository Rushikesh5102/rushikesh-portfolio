import { useState } from "react";
import "./About.css";
import Skills from "./Skills";

const aboutBlocks = [
  {
    label: "Profile",
    text: "Multidisciplinary technology builder from Pune, India who bridges software intelligence with real-world engineering to turn practical ideas into working products.",
  },
  {
    label: "Education",
    text: "Completed B.Tech in Computer Science & Engineering (Software Engineering) with a Minor in Robotics at ADYPU, Pune (2023–2026), building on a Diploma in Electrical Engineering (2023).",
  },
  {
    label: "Engineering Foundation",
    text: "Hands-on ITI Electrician qualification backed by Wireman and Electrical Supervisor Licences, grounding digital systems in practical electrical and hardware engineering.",
  },
  {
    label: "Core Domains",
    text: "Full-stack web development, AI & autonomous agents, RAG pipelines, robotics & embedded systems, IoT automation, cloud computing, and blockchain/Web3 research.",
  },
  {
    label: "Career Direction",
    text: "Focused on building reliable software products, intelligent automation systems, and connected hardware-software solutions across engineering teams and real-world deployments.",
  },
];

function About() {
  const [flip, setFlip] = useState(false);

  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="title">
        <h2 id="about-heading">About Me</h2>
      </div>

      <div className="about-content">
        <div
          className="photo-card"
          role="button"
          tabIndex={0}
          onClick={() => setFlip(!flip)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlip(!flip);
            }
          }}
          aria-label="Toggle portrait photo"
          title="Click to flip photo"
        >
          <div className={flip ? "photo-inner flip" : "photo-inner"}>
            <div className="photo-front">
              <img src="img3.png" alt="Rushikesh Pattiwar illustrated portrait" />
            </div>
            <div className="photo-back">
              <img src="img4.png" alt="Alternate warrior illustration" />
            </div>
          </div>
          <span className="photo-flip-hint">Click portrait to flip</span>
        </div>

        <div className="about-grid-wrap">
          <div className="about-intro">
            <p>
              I&apos;m <strong>Rushikesh Pattiwar</strong> — a{" "}
              <strong>Computer Science Engineer</strong> with roots in{" "}
              <strong>Electrical Engineering</strong>, combining full-stack
              software, AI systems, robotics, and practical hardware execution.
            </p>
          </div>

          <div className="about-blocks">
            {aboutBlocks.map((item) => (
              <div className="about-block" key={item.label}>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="about-tags" aria-label="Technical interests">
            {[
              "Full-Stack Development",
              "AI & Agents",
              "Robotics & Embedded",
              "IoT & Automation",
              "Cloud Computing",
              "Web3 & Blockchain",
            ].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <Skills />
    </section>
  );
}

export default About;
