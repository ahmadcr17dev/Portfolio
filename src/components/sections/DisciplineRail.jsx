import { disciplines } from "../../data/site";
import { Icon } from "../ui/Icon";

/** Infinite marquee: the list is rendered twice so the CSS loop is seamless. */
export function DisciplineRail() {
  return (
    <div className="discipline-rail" aria-hidden="true">
      <div className="discipline-track">
        {[...disciplines, ...disciplines].map((item, index) => (
          <span className="discipline-item" key={index}>
            <Icon name={item.icon} /> <strong>{item.label}</strong>
          </span>
        ))}
      </div>
    </div>
  );
}
