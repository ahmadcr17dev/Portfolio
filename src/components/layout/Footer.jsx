import { fullName, site } from "../../data/site";

export function Footer() {
  const linkClass = "text-sm font-semibold text-muted hover:text-accent transition-colors";
  return (
    <footer className="border-t border-line py-10">
      <div className="site-wrap flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="font-display text-base sm:text-lg font-semibold text-ink uppercase tracking-wide">
          {site.firstName} <span className="text-accent">{site.lastName}</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <a href={site.linkedin} target="_blank" rel="noopener" className={linkClass}>
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noopener" className={linkClass}>
            GitHub
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener" className={linkClass}>
            WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className={linkClass}>
            Email
          </a>
        </div>
        <p className="text-sm text-muted text-center sm:text-right">
          &copy; {new Date().getFullYear()} {fullName} — Software · VR · AI.
        </p>
      </div>
    </footer>
  );
}
