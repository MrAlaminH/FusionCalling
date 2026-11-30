"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import {
  THEME_EVENT,
  findScope,
  storedTheme,
  systemPrefersLight,
} from "@/lib/theme";

// useLayoutEffect warns during SSR — swap for useEffect on the server.
const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Soft-navigation theme sync, mounted once in the root layout.
 *
 * The pre-paint script in components/theme-init.tsx applies the stored
 * choice on hard loads only — React never re-executes <script> elements it
 * renders on client navigation, so the stored preference silently reset
 * to dark whenever a scoped page was reached by a Next Link instead of a
 * full page load. This re-runs the same stored → system → dark resolution
 * on every pathname change, before the browser paints (no flash). Routes
 * without a [data-theme-scope] are a no-op — they stay dark by design.
 */
export default function ThemeSync() {
  const pathname = usePathname();

  useIsoLayoutEffect(() => {
    const scope = findScope();
    if (!scope) return;
    const stored = storedTheme();
    const light =
      stored === "light" || (stored === null && systemPrefersLight());
    // Flip only when out of sync: on hard loads the pre-paint script already
    // set the class, so this usually no-ops. The event lets a mounted toggle
    // correct its icon after a soft navigation flipped the page.
    if (scope.classList.contains("theme-light") !== light) {
      scope.classList.toggle("theme-light", light);
      window.dispatchEvent(new CustomEvent(THEME_EVENT));
    }
  }, [pathname]);

  return null;
}
