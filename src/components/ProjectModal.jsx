import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { playSfx } from "../utils/sfx";

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    window.lenis?.stop();
    const onKey = (e) => {
      if (e.key === "Escape") {
        playSfx("key-press");
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal show" role="dialog" aria-modal="true" aria-labelledby="caseModalTitle">
      <div className="modal-bg" onClick={onClose} />
      <button type="button" className="modal-close" aria-label="Close project details" onClick={onClose}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M5 5L19 19M19 5L5 19" stroke="var(--color-primary)" strokeWidth="2" />
        </svg>
      </button>

      <div className="modal-contain">
        <span className="h2-tag" style={{ opacity: 0.6 }}>
          PROJECT {project.number} &middot; {project.category}
        </span>
        <h2 id="caseModalTitle" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0.6rem 0 1rem" }}>
          {project.title}
        </h2>

        <div
          style={{
            borderRadius: "var(--br-sm)",
            overflow: "hidden",
            border: "1px solid var(--color-border)",
            marginBottom: "1.5rem",
            aspectRatio: "3 / 2",
          }}
        >
          <img src={project.image} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>

        <p style={{ fontSize: "1.05rem", lineHeight: 1.55, opacity: 0.85, marginBottom: "1.5rem" }}>
          {project.overview}
        </p>

        <h3 className="h2-tag" style={{ marginBottom: "0.75rem" }}>
          ( Key Engineering Highlights )
        </h3>
        <ul style={{ paddingLeft: "1.2rem", margin: "0 0 1.5rem", display: "grid", gap: "0.55rem", opacity: 0.85 }}>
          {project.highlights.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <div className="case-card-tags" style={{ marginBottom: "1.5rem" }}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          onClick={() => playSfx("click")}
        >
          Repository (Placeholder) <ArrowUpRight size={18} />
        </a>
      </div>
    </div>
  );
}
