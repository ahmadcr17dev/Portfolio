import { asset, disciplines, fullName, heroMetrics, site } from "../data/site";

export function Hero() {
  return (
    <section id="home" className="min-h-screen relative flex items-center pt-24 pb-16 lg:pb-20">
      <div className="site-wrap w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
        <div>
          <div className="hero-rise mb-5 sm:mb-6 inline-flex items-center gap-2.5 text-sm font-semibold text-muted">
            <span className="avail-dot" aria-hidden="true" />
            Open to full-time &amp; freelance
          </div>

          <h1 className="font-display text-[clamp(1.45rem,3.8vw,3.15rem)] font-semibold leading-[1.15] tracking-tight text-ink hero-rise hero-rise-d1 uppercase">
            {site.firstName} <span className="text-accent">{site.lastName}</span>
          </h1>

          <p className="mt-4 section-kicker hero-rise hero-rise-d2 max-w-xl">
            <span className="sm:hidden">{site.disciplinesShort}</span>
            <span className="hidden sm:inline">{site.disciplinesLong}</span>
          </p>

          <p className="mt-6 sm:mt-7 text-base sm:text-xl text-ink/70 max-w-xl leading-relaxed hero-rise hero-rise-d2">
            I design and ship production systems across the stack — from scalable web platforms to
            immersive VR training and AI-assisted product experiences.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 hero-rise hero-rise-d3">
            <a href="#projects" className="btn-primary">
              View selected work
              <i className="fa-solid fa-arrow-right text-xs" />
            </a>
            <a href="#expertise" className="btn-ghost">
              Explore expertise
            </a>
            <a
              href={asset(site.cvFile)}
              download={site.cvFile.split("/").pop()}
              target="_blank"
              rel="noopener"
              className="btn-ghost"
            >
              <i className="fa-solid fa-file-arrow-down text-xs" />
              Download CV
            </a>
          </div>

          <div className="hero-social hero-rise hero-rise-d3">
            <a href={site.linkedin} target="_blank" rel="noopener">
              <i className="fab fa-linkedin-in" />
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener">
              <i className="fab fa-github" />
              GitHub
            </a>
            <a href={site.whatsapp} target="_blank" rel="noopener">
              <i className="fab fa-whatsapp" />
              WhatsApp
            </a>
          </div>

          <div className="metric-strip hero-rise hero-rise-d4">
            {heroMetrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-media flex justify-center lg:justify-end">
          <div className="portrait-stage">
            <span className="portrait-ring portrait-ring-1" aria-hidden="true" />
            <span className="portrait-ring portrait-ring-2" aria-hidden="true" />
            <span className="portrait-ring portrait-ring-3" aria-hidden="true" />
            <img
              src={asset(site.portrait)}
              alt={`${fullName} — ${site.role}`}
              className="portrait-photo"
              width={960}
              height={1280}
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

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
