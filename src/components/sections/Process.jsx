import { processSteps } from "../../data/services";
import { SectionIntro } from "../ui/SectionIntro";

export function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 border-t border-line">
      <div className="site-wrap">
        <SectionIntro
          kicker="How we work"
          title="A clear path from brief to launch"
          intro="No guessing games. You always know the next step, the timeline, and what you’re paying for."
        />
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article className="process-step reveal" data-delay={(index % 3) + 1} key={step.title}>
              <span className="process-num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
