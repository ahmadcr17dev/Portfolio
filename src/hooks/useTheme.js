import { useCallback, useState } from "react";

/**
 * The initial theme is applied by an inline script in index.html
 * (before React loads) so the page never flashes the wrong colours.
 * This hook reads that state and keeps <html class="dark"> in sync.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("theme", next);
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
