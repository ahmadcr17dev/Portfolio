import { disciplines } from "../../data/site";

/** Infinite marquee: the list is rendered twice so the CSS loop is seamless. */
export function DisciplineRail() {
  return (
    <div className="discipline-rail" aria-hidden="true">
      <div className="discipline-track">
        {[...disciplines, ...disciplines].map((item, index) => (
          <span className="discipline-item" key={index}>
            <i className={item.icon} /> <strong>{item.label}</strong>
          </span>
        ))}
      </div>
    </div>
  );
}
