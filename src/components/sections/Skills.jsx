import { useEffect, useRef, useState } from "react";
import { skillDomains } from "../../data/skills";

/** Meter bar that animates from 0 to its level each time its panel opens. */
function Meter({ meter, active }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!active) {
      setWidth(0);
      return;
    }
    const frame = requestAnimationFrame(() => setWidth(meter.level));
    return () => cancelAnimationFrame(frame);
  }, [active, meter.level]);

  return (
    <div className="skill-meter">
      <div className="skill-meter-top">
        <span>{meter.name}</span>
        <em>{meter.label}</em>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export function Skills() {
  const [activeId, setActiveId] = useState(skillDomains[0].id);
  const tabRefs = useRef([]);

  // Arrow keys / Home / End move between tabs (WAI-ARIA tabs pattern).
  const onTabKeyDown = (event, index) => {
    const last = skillDomains.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActiveId(skillDomains[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="skills" className="py-24 lg:py-32 border-t border-line">
      <div className="site-wrap">
        <div className="max-w-3xl reveal">
          <p className="section-kicker mb-4">Toolkit</p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-tight">
            Skills across every layer
          </h2>
          <p className="mt-4 text-muted text-lg leading-relaxed max-w-2xl">
            A clear stack map — pick a domain to see depth, tools, and how I apply them in production
            work.
          </p>
        </div>

        <div className="skill-matrix reveal" data-delay="1">
          <div className="skill-tabs" role="tablist" aria-label="Skill domains">
            {skillDomains.map((domain, index) => {
              const selected = domain.id === activeId;
              return (
                <button
                  key={domain.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  className={`skill-tab${selected ? " is-active" : ""}`}
                  role="tab"
                  id={`skill-tab-${domain.id}`}
                  aria-selected={selected}
                  aria-controls={`skill-panel-${domain.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(domain.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="skill-tab-num">{String(index + 1).padStart(2, "0")}</span>
                  {domain.tab}
                </button>
              );
            })}
          </div>

          <div className="skill-panels">
            {skillDomains.map((domain) => {
              const active = domain.id === activeId;
              return (
                <div
                  key={domain.id}
                  className={`skill-panel${active ? " is-active" : ""}`}
                  role="tabpanel"
                  id={`skill-panel-${domain.id}`}
                  aria-labelledby={`skill-tab-${domain.id}`}
                  hidden={!active}
                >
                  <div className="skill-panel-head">
                    <h3>{domain.title}</h3>
                    <span className="skill-focus">{domain.focus}</span>
                  </div>
                  <p>{domain.intro}</p>
                  <div className="skill-meters">
                    {domain.meters.map((meter) => (
                      <Meter key={meter.name} meter={meter} active={active} />
                    ))}
                  </div>
                  <p className="skill-chip-label">Also in this layer</p>
                  <div className="skill-chips">
                    {domain.extras.map((extra) => (
                      <span key={extra}>{extra}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
