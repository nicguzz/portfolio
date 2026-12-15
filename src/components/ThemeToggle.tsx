"use client";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage blocked (private mode): the theme still applies for this visit.
  }
}

/**
 * Sun/moon button. Icons swap purely with CSS (based on data-theme), so the
 * server and client render the same markup. Where the View Transitions API
 * exists, the new theme grows out of the button as a circle.
 */
export function ThemeToggle() {
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduced) {
      applyTheme(next);
      return;
    }

    // Circle origin: the click point, or the button centre for keyboard use.
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 700,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="group relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {/* Sun: shown in dark mode (switch to light) */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="col-start-1 row-start-1 h-4 w-4 fill-none stroke-current stroke-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 light:-rotate-90 light:scale-0 light:opacity-0"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      {/* Moon: shown in light mode (switch to dark) */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="col-start-1 row-start-1 h-4 w-4 rotate-90 scale-0 fill-none stroke-current stroke-2 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] light:rotate-0 light:scale-100 light:opacity-100 light:group-hover:-rotate-12"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}
