import UnicornScene from "unicornstudio-react";
import "./Hero.css";

export default function Hero() {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const resumeHref = `${import.meta.env.BASE_URL}Rushikesh_Pattiwar_Resume.pdf`;

  return (
    <section className="hero" id="hero" aria-label="Introduction">
      <UnicornScene
        jsonFilePath={import.meta.env.BASE_URL + "scene.json"}
        width="100%"
        height="900px"
        scale={1}
        dpi={1.5}
        sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.3/dist/unicornStudio.umd.js"
      />

      <div className="hero-content">
        <div className="hero-overlay-bottom">
          <div className="hero-identity">
            <h1 className="hero-name">Rushikesh Pattiwar</h1>
            <p className="hero-role">
              Computer Science Engineer | Multidisciplinary Technology Builder
            </p>
            <p className="hero-tagline">
              Building intelligent software, AI-powered applications and engineering
              solutions that connect the digital and physical worlds.
            </p>
          </div>

          <div className="buttn">
            <a href="#project" onClick={scrollTo("project")} className="btn-primary-hero">
              Explore Projects
            </a>
            <a href="#about" onClick={scrollTo("about")}>
              About Me
            </a>
            <a href="#contact" onClick={scrollTo("contact")}>
              Contact
            </a>
            <a
              href={resumeHref}
              download="Rushikesh_Pattiwar_Resume.pdf"
              className="btn-resume-hero"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
