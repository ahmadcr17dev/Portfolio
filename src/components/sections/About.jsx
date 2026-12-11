import { achievements, education, experience } from "../../data/career";
import { aboutHighlights, atAGlance, site } from "../../data/site";
import { Icon } from "../ui/Icon";

const contactLinkClass = "block text-ink hover:text-accent transition-colors";

function ExperienceTimeline() {
  return (
    <div className="mt-20 lg:mt-28 reveal">
      <div className="text-center mb-12 lg:mb-14">
        <p className="section-kicker mb-4">Experience</p>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink">
          Where I've built
        </h2>
      </div>

      <div className="exp-timeline">
        {experience.map((job, index) => {
          const card = (
            <article className="exp-card">
              <h3>{job.role}</h3>
              <span className="exp-date">{job.period}</span>
              <p className="exp-company">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          );
          const onLeft = index % 2 === 0;
          return (
            <div className="exp-row" key={job.company}>
              {onLeft ? <div className="exp-left">{card}</div> : <div className="exp-spacer" aria-hidden="true" />}
              <span className="exp-dot" aria-hidden="true" />
              {onLeft ? <div className="exp-spacer" aria-hidden="true" /> : <div className="exp-right">{card}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EducationAndAchievements() {
  return (
    <div className="chronicle">
      <div className="edu-rail reveal" data-delay="1">
        <div className="chronicle-head">
          <p className="section-kicker mb-3">Education</p>
          <h3>Academic path</h3>
        </div>
        <div className="edu-yearline" aria-hidden="true" />
        <div className="edu-list">
          {education.map((item) => (
            <article className="edu-diploma" key={item.degree}>
              <p className="edu-year">
                <Icon name={item.icon} /> {item.years}
              </p>
              <h4>{item.degree}</h4>
              <p className="edu-school">{item.school}</p>
              <div className="edu-seal" aria-label={item.scoreAria}>
                <div>
                  <strong>{item.score}</strong>
                  <span>{item.scoreLabel}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="ach-cascade reveal" data-delay="2">
        <div className="chronicle-head">
          <p className="section-kicker mb-3">Achievements</p>
          <h3>Wins &amp; recognition</h3>
        </div>
        <div className="ach-ladder">
          {achievements.map((item) => (
            <article className="ach-medal" key={item.title}>
              <div className="ach-ribbon" aria-hidden="true" />
              <div className="ach-rank">{item.rank}</div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
              <span className="ach-watermark">{item.rank}</span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 border-t border-line">
      <div className="site-wrap">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 reveal">
            <p className="section-kicker mb-4">About</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink leading-tight">
              Engineer first.
              <br />
              Disciplines many.
            </h2>
          </div>

          <div className="lg:col-span-8 reveal" data-delay="1">
            <p className="text-lg text-muted leading-relaxed max-w-2xl">
              Results-driven Software Engineer with 2+ years shipping production systems across web,
              immersive VR, and AI-assisted product work. I build with Next.js, React, Node.js,
              TypeScript, and the MERN stack — then extend into Unity-based VR training and
              intelligent features that make products feel sharper and more useful.
            </p>
            <p className="mt-5 text-lg text-muted leading-relaxed max-w-2xl">
              From e-commerce platforms and customer portals to surgical VR simulation, I care about
              clean architecture, measurable performance, and interfaces people actually enjoy using.
            </p>

            <div className="outcome-row">
              {aboutHighlights.map((item) => (
                <div className="outcome-item" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-8 max-w-2xl">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">Contact</p>
                <div className="space-y-2 text-sm">
                  <a href={`mailto:${site.email}`} className={`${contactLinkClass} break-all`}>
                    {site.email}
                  </a>
                  <a href={`tel:${site.phoneIntl}`} className={contactLinkClass}>
                    {site.phoneDisplay}
                  </a>
                  <a href={site.whatsapp} target="_blank" rel="noopener" className={contactLinkClass}>
                    WhatsApp
                  </a>
                  <a href={site.github} target="_blank" rel="noopener" className={contactLinkClass}>
                    GitHub
                  </a>
                  <a href={site.linkedin} target="_blank" rel="noopener" className={contactLinkClass}>
                    LinkedIn
                  </a>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">At a glance</p>
                <ul className="space-y-2 text-sm text-muted">
                  {atAGlance.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <ExperienceTimeline />
        <EducationAndAchievements />
      </div>
    </section>
  );
}
