import { testimonials } from "../../data/services";
import { SectionIntro } from "../ui/SectionIntro";

export function Testimonials() {
  return (
    <section id="proof" className="py-24 lg:py-32 border-t border-line bg-surface/60">
      <div className="site-wrap">
        <SectionIntro
          kicker="Social proof"
          title="How collaborators describe the work"
          intro="Straight feedback from people who worked with me — on delivery, communication, and whether the final product actually helped."
        />
        <div className="quote-grid">
          {testimonials.map((item, index) => (
            <article className="quote-item reveal" data-delay={index + 1} key={item.name}>
              <blockquote>“{item.quote}”</blockquote>
              <footer>
                <strong>{item.name}</strong>
                {item.context}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
