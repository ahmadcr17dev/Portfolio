import { faqs } from "../../data/services";
import { SectionIntro } from "../ui/SectionIntro";

export function Faq() {
  return (
    <section id="faq" className="py-24 lg:py-32 border-t border-line bg-surface/60">
      <div className="site-wrap">
        <SectionIntro
          kicker="FAQ"
          title="Questions clients ask first"
          intro="Straight answers on timelines, payment, revisions, and what I don’t take on."
          className="gap-8 lg:gap-12 mb-10 lg:mb-12"
        />
        <div className="faq-list reveal" data-delay="1">
          {faqs.map((faq, index) => (
            <details className="faq-item" open={index === 0} key={faq.question}>
              <summary>{faq.question}</summary>
              <p className="faq-body">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
