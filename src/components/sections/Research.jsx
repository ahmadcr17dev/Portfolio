import { research } from "../../data/expertise";
import { SectionIntro } from "../ui/SectionIntro";

export function Research() {
  return (
    <section id="research" className="py-24 lg:py-32 border-t border-line bg-surface/60">
      <div className="site-wrap">
        <SectionIntro
          kicker="Research"
          title={<>Active research in trustworthy AI &amp; secure IoT</>}
          intro="Alongside product engineering, I’m developing research on explainable, robust, and privacy-aware AI for cybersecurity — with a second track on lightweight federated detection for constrained IoT networks."
          className="gap-8 lg:gap-12"
          introWidth="max-w-2xl"
        />

        <div className="research-list">
          {research.map((item, index) => (
            <article className="research-item reveal" data-delay={index + 1} key={item.title}>
              <div className="research-top">
                <span className="research-status">{item.status}</span>
                <span className="research-type">{item.type}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <ul className="research-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="research-tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
