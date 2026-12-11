import { useEffect, useState } from "react";
import { mobileNavLinks, navLinks, site } from "../../data/site";
import { useActiveSection, useScrolled } from "../../hooks/useScroll";
import { Icon } from "../ui/Icon";

function ThemeToggle({ onClick }) {
  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      aria-label="Toggle light and dark mode"
      title="Toggle theme"
      onClick={onClick}
    >
      <Icon name="moon" className="icon-moon" />
      <Icon name="sun" className="icon-sun" />
    </button>
  );
}

export function Navbar({ onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const activeSection = useActiveSection();
  const closeMenu = () => setMenuOpen(false);

  // Escape closes the mobile menu and returns focus to the menu button.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      document.getElementById("burger")?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <nav
      id="nav-bar"
      aria-label="Main"
      className={`fixed w-full z-50 top-0 left-0${scrolled ? " scrolled" : ""}`}
    >
      <div className="site-wrap flex items-center justify-between gap-3 h-16 xl:h-[72px]">
        <a
          href="#home"
          className="brand-mark font-display text-[0.98rem] sm:text-lg font-semibold tracking-tight text-ink"
        >
          {site.firstName} <span className="text-accent">{site.lastName}</span>
        </a>

        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link${activeSection === link.href.slice(1) ? " active" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <ThemeToggle onClick={onToggleTheme} />
          <a href="#contact" className="btn-primary text-sm py-2.5 px-5 ml-1">
            Hire Me
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-1 shrink-0">
          <ThemeToggle onClick={onToggleTheme} />
          <button
            id="burger"
            type="button"
            className="icon-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name="bars" className="text-lg" />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`lg:hidden ${menuOpen ? "" : "hidden "}px-5 pb-6 pt-2 flex flex-col gap-1 border-t border-line bg-paper/95 backdrop-blur-md`}
      >
        {mobileNavLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="py-3.5 text-sm font-medium text-ink"
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
        <div className="flex items-center gap-3 pt-3 mt-1 border-t border-line">
          <a href={site.linkedin} target="_blank" rel="noopener" className="icon-btn" aria-label="LinkedIn">
            <Icon name="linkedin" className="text-lg" />
          </a>
          <a href={site.github} target="_blank" rel="noopener" className="icon-btn" aria-label="GitHub">
            <Icon name="github" className="text-lg" />
          </a>
        </div>
        <a href="#contact" className="btn-primary mt-3 w-full justify-center" onClick={closeMenu}>
          Hire Me
        </a>
      </div>
    </nav>
  );
}
