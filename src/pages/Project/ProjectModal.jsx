import { useEffect } from "react";
import "./ProjectModal.css";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="pm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div className="pm-dialog" onClick={(e) => e.stopPropagation()}>
        <span className="pm-torn-fiber" aria-hidden="true" />
        <span className="pm-torn-bg" aria-hidden="true" />

        <button
          type="button"
          className="pm-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          ×
        </button>

        <div className="pm-content">
          <div className="pm-image-wrap">
            <img src={project.img} alt={project.title} className="pm-image" />
          </div>

          <div className="pm-meta">
            <span className="pm-category">{project.category}</span>
            <h2 className="pm-title">{project.title}</h2>
            <p className="pm-desc">{project.fullDesc || project.desc}</p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="pm-highlights">
                <h4>Key Highlights</h4>
                <ul>
                  {project.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pm-skills">
              {project.skills.map((skill, i) => (
                <span key={i}>{skill}</span>
              ))}
            </div>

            <div className="pm-actions">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <i className="fab fa-github"></i> View Source on GitHub
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn pm-btn-primary"
                >
                  <i className="fas fa-external-link-alt"></i>{" "}
                  {project.liveLabel || "Live Demo"}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
