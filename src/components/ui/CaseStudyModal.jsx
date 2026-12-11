import { useEffect, useRef } from "react";
import { Icon } from "./Icon";

/** Shows a project's case study; `project` is null while the dialog is closed. */
export function CaseStudyModal({ project, onClose }) {
  const closeButton = useRef(null);
  const dialog = useRef(null);
  const open = project !== null;

  // Lock page scroll, move focus into the dialog, keep Tab inside it, and close on Escape.
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialog.current) return;
      const focusable = dialog.current.querySelectorAll("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const study = project?.caseStudy;

  return (
    <div
      className={`case-modal${open ? " is-open" : ""}`}
      id="case-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      hidden={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && study && (
        <div className="case-dialog" ref={dialog}>
          <div className="case-dialog-top">
            <h3 id="case-title">{project.title}</h3>
            <button
              ref={closeButton}
              type="button"
              className="case-close"
              aria-label="Close case study"
              onClick={onClose}
            >
              <Icon name="close" />
            </button>
          </div>
          <p className="case-meta">{study.meta}</p>
          <div className="case-grid">
            <div className="case-block">
              <h4>Problem</h4>
              <p>{study.problem}</p>
            </div>
            <div className="case-block">
              <h4>Solution</h4>
              <p>{study.solution}</p>
            </div>
            <div className="case-block">
              <h4>Results</h4>
              <ul>
                {study.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </div>
            <div className="case-block">
              <h4>Role</h4>
              <p>{study.role}</p>
            </div>
          </div>
          <div className="case-actions">
            {project.live ? (
              <a className="btn-primary" href={project.live} target="_blank" rel="noopener">
                Open live demo <Icon name="external" className="text-xs" />
              </a>
            ) : (
              <a className="btn-primary" href="#contact" onClick={onClose}>
                {study.cta ?? "Get in touch"}
              </a>
            )}
            {project.code && (
              <a className="btn-primary" href={project.code} target="_blank" rel="noopener">
                View code <Icon name="github" className="text-xs" />
              </a>
            )}
            <button type="button" className="btn-ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
