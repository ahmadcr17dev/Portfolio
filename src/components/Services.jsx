import { useState } from "react";
import {
  currencies,
  faqs,
  hourlyRatePkr,
  pricingPlans,
  processSteps,
  testimonials,
} from "../data/services";
import { SectionIntro } from "./SectionIntro";

const CURRENCY_KEY = "pricing-currency";

function formatPrice(pkr, currency) {
  const { perPkr, locale } = currencies[currency];
  const value = Math.round(pkr * perPkr);
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${currency} ${value.toLocaleString("en-US")}`;
  }
}

function savedCurrency() {
  const saved = localStorage.getItem(CURRENCY_KEY);
  return saved && saved in currencies ? saved : "PKR";
}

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

export function Pricing() {
  const [currency, setCurrency] = useState(savedCurrency);

  const chooseCurrency = (next) => {
    setCurrency(next);
    localStorage.setItem(CURRENCY_KEY, next);
  };

  return (
    <section id="pricing" className="py-24 lg:py-32 border-t border-line">
      <div className="site-wrap">
        <SectionIntro
          kicker="Freelance pricing"
          title="Clear packages for Pakistan clients"
          intro="Rates are set for the local market — fair, transparent starting points. Switch currency anytime; values convert from a PKR base."
          split="6/6"
          className="gap-8 lg:gap-12 mb-8 lg:mb-10"
        />

        <div className="currency-bar reveal" data-delay="1">
          <p>
            Base market: <strong className="text-ink">Pakistan (PKR)</strong>. Select a currency to
            preview converted estimates.
          </p>
          <div className="currency-switch" role="group" aria-label="Select pricing currency" data-active={currency}>
            {Object.keys(currencies).map((code) => (
              <button
                key={code}
                type="button"
                className={`currency-btn${code === currency ? " is-active" : ""}`}
                aria-pressed={code === currency}
                onClick={() => chooseCurrency(code)}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="price-grid">
          {pricingPlans.map((plan, index) => (
            <article
              key={plan.name}
              className={`price-plan${plan.featured ? " is-featured" : ""} reveal`}
              data-delay={(index % 2) + 1}
            >
              {plan.featured && <span className="price-badge">Most booked</span>}
              <h3>{plan.name}</h3>
              <p className="price-tagline">{plan.tagline}</p>
              <div className="price-amount">
                <span className="from-label">Starting from</span>
                <span className="value">{formatPrice(plan.pricePkr, currency)}</span>
                <span className="period">/ project</span>
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#contact" className={`${plan.featured ? "btn-primary" : "btn-ghost"} w-full`}>
                Request this package
              </a>
            </article>
          ))}
        </div>

        <p className="price-note reveal">
          Hourly support also available from <strong>{formatPrice(hourlyRatePkr, currency)}</strong> /
          hour (Pakistan market). Final quotes depend on scope, timeline, and revisions —{" "}
          <a href="#contact" className="text-accent font-semibold">
            talk through your brief
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export function FaqSection() {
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
