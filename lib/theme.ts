// Landing-page theme scope helpers.
//
// The light palette lives in the scoped `.theme-light` rules at the bottom of
// globals.css. A page opts in by putting `data-theme-scope` on its <main>;
// everything here just drives that class:
//   - components/theme-init.tsx applies it pre-paint (stored choice → system
//     preference → dark)
//   - components/theme-toggle.tsx flips it and persists the choice
// Pages without a scope stay dark — other routes have no light palette yet.

export const THEME_STORAGE_KEY = "fusion-theme";
export const THEME_EVENT = "fusion-theme-change";

export function findScope(): Element | null {
  return document.querySelector("[data-theme-scope]");
}

export function isLightOn(scope: Element): boolean {
  return scope.classList.contains("theme-light");
}

export function systemPrefersLight(): boolean {
  return window.matchMedia("(prefers-color-scheme: light)").matches;
}

export function storedTheme(): "light" | "dark" | null {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

/** Flip the page scope and notify toggles (custom event, not React state —
    the class flip itself is pure CSS). */
export function applyTheme(light: boolean): void {
  findScope()?.classList.toggle("theme-light", light);
  window.dispatchEvent(new CustomEvent(THEME_EVENT));
}

/** Persist an explicit choice, then apply it. */
export function setTheme(light: boolean): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, light ? "light" : "dark");
  } catch {
    // Private mode etc. — the live flip below still works for this page view.
  }
  applyTheme(light);
}
