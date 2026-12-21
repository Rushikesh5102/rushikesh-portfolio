import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Project.css";
import { projects, PROJECT_CATEGORIES } from "../../data/projects";
import ProjectModal from "./ProjectModal";

export default function AllProjects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="all-projects-page">
      <section className="project">
        <div className="ap-topbar">
          <Link to="/" className="ap-back-btn">
            ← Back to Home
          </Link>
        </div>

        <div className="title">
          <h2>All Projects ({projects.length})</h2>
        </div>

        <p className="ap-subtitle">
          Hover any parchment card to preview — click to open its full description, highlights, and links.
        </p>

        <div className="ap-filters" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={
                activeCategory === cat ? "ap-filter-btn active" : "ap-filter-btn"
              }
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-container">
          {filtered.map((project) => (
            <div
              className="project-card project-card-interactive"
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
            >
              <span className="scroll-torn-fiber" aria-hidden="true" />
              <span className="scroll-torn-mid" aria-hidden="true" />
              <span className="scroll-torn-bg" aria-hidden="true" />

              <img src={project.img} alt={project.title} loading="lazy" />

              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <span className="card-hover-hint">Click for full details →</span>

              <div className="project-skills">
                {project.skills.slice(0, 4).map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}
              </div>

              <div className="btns" onClick={(e) => e.stopPropagation()}>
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

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
