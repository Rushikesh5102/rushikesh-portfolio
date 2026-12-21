import { useState } from "react";
import { Link } from "react-router-dom";
import "./Project.css";
import { projects } from "../../data/projects";
import ProjectModal from "./ProjectModal";

export default function Project() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section className="project reveal" id="project">
      <div className="title">
        <h2>Projects</h2>
      </div>

      <div className="projects-container">
        {featuredProjects.map((project) => (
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

      <div className="view-all-wrap">
        <Link to="/projects" className="view-all-btn">
          View All {projects.length} Projects <span className="va-arrow">→</span>
        </Link>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
