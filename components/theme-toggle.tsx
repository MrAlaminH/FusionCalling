"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  THEME_EVENT,
  applyTheme,
  findScope,
  isLightOn,
  setTheme,
  storedTheme,
} from "@/lib/theme";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Sun/moon toggle for theme-scoped landing pages.
 *
 * SSR renders an invisible placeholder (same box) so the navbar never shifts
 * when the real state resolves after hydration — the pre-paint script in
 * components/theme-init.tsx has already applied the right theme by then.
 * Stays invisible on pages without a [data-theme-scope], and navbars only
 * mount it on the two landing pages anyway (`themeToggle` prop).
 *
 * The site default is dark; light wins when the visitor chose it (stored) or
 * their OS prefers it. While no explicit choice is stored, live OS switches
 * are followed.
 */
export default function ThemeToggle({ className }: ThemeToggleProps) {
  const [light, setLight] = useState<boolean | null>(null);

  useEffect(() => {
    const scope = findScope();
    if (!scope) return;
    setLight(isLightOn(scope));

    // Follow OS switches only until the visitor makes an explicit choice.
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    const onSystem = (e: MediaQueryListEvent) => {
      if (storedTheme()) return;
      applyTheme(e.matches);
      setLight(e.matches);
    };
    // Keep every mounted toggle in sync (one per page today).
    const onExternal = () => setLight(isLightOn(findScope()!));
    mq.addEventListener("change", onSystem);
    window.addEventListener(THEME_EVENT, onExternal);
    return () => {
      mq.removeEventListener("change", onSystem);
      window.removeEventListener(THEME_EVENT, onExternal);
    };
  }, []);

  const toggle = () => {
    const next = !(light ?? false);
    setLight(next);
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={light ?? false}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center overflow-hidden",
        light === null && "invisible",
        className
      )}
    >
      <span
        // Remount on flip replays the scale-in entrance: opacity + scale(0.95)
        // → 1, house ease-out. No transform-origin games needed at this size.
        key={light ? "sun" : "moon"}
        className="flex animate-scale-in"
      >
        {light ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
