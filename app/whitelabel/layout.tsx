"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";

/**
 * Whitelabel family chrome, rendered once for every /whitelabel route.
 * Pages keep their own navbar — provider pages pass in-page anchor links.
 * No sticky mobile CTA bar: it overlapped content and CTAs on small screens.
 *
 * The /whitelabel hub opts into the light/dark theme scope (data-theme-scope
 * on its <main>) and renders the Footer INSIDE that scope so the footer
 * follows the theme toggle. Provider pages have no light palette, so they
 * keep the shared (dark) footer from here.
 */
export default function WhiteLabelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hubOwnsFooter = pathname === "/whitelabel";
  return (
    <>
      {children}
      {!hubOwnsFooter && <Footer builtByIndies />}
    </>
  );
}
