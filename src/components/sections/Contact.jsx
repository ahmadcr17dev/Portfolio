import { useEffect, useState } from "react";
import { budgetRanges, projectTypes } from "../../data/services";
import { site } from "../../data/site";
import { Icon } from "../ui/Icon";

const labelClass = "block text-xs font-semibold text-muted mb-2";
const required = <span className="text-accent">*</span>;

/**
 * No backend: the form hands a pre-filled message to the visitor's own
 * email app (mailto:) or to WhatsApp, and they press send there.
 */
function ContactForm() {
  const [status, setStatus] = useState("");

  // Hide the status message after a few seconds.
  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 9000);
    return () => clearTimeout(timer);
  }, [status]);

  const onSubmit = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const get = (key, fallback = "") => String(fields.get(key) ?? "").trim() || fallback;
    const data = {
      name: get("name"),
      email: get("email"),
      project: get("project"),
      budget: get("budget", "Not specified"),
      message: get("message"),
    };

    const summary =
      `New freelance inquiry from portfolio\n\nName: ${data.name}\nEmail: ${data.email}` +
      `\nProject: ${data.project}\nBudget: ${data.budget}\n\nMessage:\n${data.message}`;

    // The button that submitted the form decides the channel.
    if (event.nativeEvent.submitter?.value === "whatsapp") {
      window.open(`${site.whatsapp}?text=${encodeURIComponent(summary)}`, "_blank", "noopener");
      setStatus("WhatsApp is opening with your message ready. Just press send.");
    } else {
      const subject = encodeURIComponent(`Portfolio inquiry — ${data.project}`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(summary)}`;
      setStatus(`Your email app is opening with the message ready. If nothing opens, write to ${site.email}.`);
    }
  };

  return (
    <form className="bg-surface border border-line rounded-md p-6 sm:p-8 space-y-5" onSubmit={onSubmit}>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            Full Name {required}
          </label>
          <input id="cf-name" type="text" name="name" required placeholder="Your name" className="form-input" />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass}>
            Email {required}
          </label>
          <input
            id="cf-email"
            type="email"
            name="email"
            required
            placeholder="your@email.com"
            className="form-input"
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-project" className={labelClass}>
          Project Type {required}
        </label>
        <select id="cf-project" name="project" required defaultValue="" className="form-input appearance-none">
          <option value="" disabled>
            Choose a project type…
          </option>
          {projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cf-budget" className={labelClass}>
          Budget Range
        </label>
        <select id="cf-budget" name="budget" defaultValue="" className="form-input appearance-none">
          <option value="" disabled>
            Select budget range…
          </option>
          {budgetRanges.map((range) => (
            <option key={range}>{range}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className={labelClass}>
          Message {required}
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          placeholder="Tell me about your project…"
          className="form-input resize-none"
        />
      </div>

      {status && (
        <div
          role="status"
          className="text-sm font-medium rounded-md px-4 py-3 text-accent border border-line"
          style={{ background: "var(--accent-soft)" }}
        >
          {status}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-3">
        <button type="submit" value="email" className="w-full btn-primary justify-center py-3.5">
          <span>
            <Icon name="send" className="text-xs" /> Send by email
          </span>
        </button>
        <button type="submit" value="whatsapp" className="w-full btn-ghost justify-center py-3.5">
          <span>
            <Icon name="whatsapp" /> Send on WhatsApp
          </span>
        </button>
      </div>
    </form>
  );
}

function ContactDetail({ label, value, href, external, breakAll }) {
  return (
    <a href={href} className="block group" {...(external ? { target: "_blank", rel: "noopener" } : {})}>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-1">{label}</p>
      <p className={`text-ink font-medium group-hover:text-accent transition-colors${breakAll ? " break-all" : ""}`}>{value}</p>
    </a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 border-t border-line">
      <div className="site-wrap">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 reveal">
            <p className="section-kicker mb-4">Contact</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-tight">
              Let's build what's next
            </h2>
            <p className="mt-5 text-muted text-lg leading-relaxed">
              Web product, VR experience, or AI-powered feature — tell me what you're shipping and I'll
              reply within 24 hours.
            </p>

            <div className="mt-10 space-y-5">
              <ContactDetail label="Email" value={site.email} href={`mailto:${site.email}`} breakAll />
              <ContactDetail label="Phone" value={site.phoneDisplay} href={`tel:${site.phoneIntl}`} />
              <ContactDetail label="WhatsApp" value="Chat on WhatsApp" href={site.whatsapp} external />
              <div className="mt-2 space-y-3">
                <ContactDetail label="LinkedIn" value={site.linkedinLabel} href={site.linkedin} external />
                <ContactDetail label="GitHub" value={site.githubLabel} href={site.github} external />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 reveal" data-delay="1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
