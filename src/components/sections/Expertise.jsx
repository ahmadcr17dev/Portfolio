import { domains } from "../../data/expertise";
import { SectionIntro } from "../ui/SectionIntro";

export function Expertise() {
  return (
    <section id="expertise" className="py-24 lg:py-32 border-t border-line">
      <div className="site-wrap">
        <SectionIntro
          kicker="Expertise"
          title="Multi-discipline engineering"
          intro="One engineer, several depth areas — connected by the same standard: ship reliable software that looks intentional and performs under real use."
          className="gap-10 lg:gap-16 mb-10 lg:mb-14"
          introWidth="max-w-2xl"
        />

        <div className="domain-board reveal" data-delay="2">
          {domains.map((domain, index) => (
            <article className="domain-row" key={domain.name}>
              <span className="domain-index">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="domain-name">{domain.name}</h3>
              <div>
                <p className="domain-copy">{domain.copy}</p>
                <div className="domain-tags">
                  {domain.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
