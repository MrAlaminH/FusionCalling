"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/theme-toggle";

export type NavbarLink = { label: string; href: string };

interface WhiteLabelNavbarProps {
  /**
   * Override the default hub-anchored links. Provider pages pass in-page
   * anchors (#features, #pricing, …) so navigation never leaves the page.
   */
  links?: NavbarLink[];
  /** Mount the light/dark theme toggle. Only the hub has a [data-theme-scope]
      (light palette) — provider pages stay dark, so this defaults to false. */
  themeToggle?: boolean;
}

const DEFAULT_LINKS: NavbarLink[] = [
  { label: "Home", href: "/whitelabel" },
  { label: "Features", href: "/whitelabel#features" },
  { label: "Pricing", href: "/whitelabel#pricing" },
  { label: "Benefits", href: "/whitelabel#benefits" },
  { label: "FAQs", href: "/whitelabel#faq" },
];

const CONTACT_URL = "https://cal.com/mralamin/discovery-call";
const APP_URL = "https://app.fusioncalling.com/";

const WhiteLabelNavbar = ({ links, themeToggle = false }: WhiteLabelNavbarProps) => {
  const navLinks = links ?? DEFAULT_LINKS;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement>(null);

  const toggleMenu = () => setIsMenuOpen((v) => !v);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    if (isMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMenuOpen]);

  // Close on Escape + click-outside + focus management.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        toggleRef.current &&
        !toggleRef.current.contains(e.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    const t = setTimeout(() => firstItemRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      clearTimeout(t);
    };
  }, [isMenuOpen]);

  return (
    /* Floating-pill chrome — same pattern as the main Navbar so both
       landing pages share one nav language. The pt/px wrapper leaves a
       sliver of page visible around the pill instead of a full-width bar. */
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-zinc-950/70 px-4 py-2.5 shadow-premium backdrop-blur-xl sm:px-5">
        {/* Brand */}
        <Link
          href="/whitelabel"
          className="flex flex-shrink-0 items-center gap-2.5"
          aria-label="Fusion Calling — home"
        >
          <Image
            src="/logo.webp"
            alt="Fusion Calling logo"
            width={36}
            height={36}
            className="cursor-pointer"
          />
          <span className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Fusion{" "}
            <span className="text-brand-strong">Calling</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={cn(
                  "block rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                  item.label === "Home"
                    ? "text-brand-strong"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          {themeToggle && (
            <ThemeToggle className="rounded-full border border-white/15 text-white transition-colors duration-200 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-brand focus:outline-none" />
          )}
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand to-brand-strong px-5 py-2 text-sm font-medium text-black shadow-lg shadow-brand/25 transition duration-200 active:duration-150 hover:from-brand-light hover:to-brand active:scale-[0.98]"
          >
            Book a Demo
          </a>
          <Link
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition duration-200 hover:bg-white/5 active:scale-[0.98]"
          >
            Open app
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-1.5 lg:hidden">
          {themeToggle && (
            <ThemeToggle className="rounded-full border border-white/15 text-white transition-colors duration-200 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-brand focus:outline-none" />
          )}
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex items-center justify-center rounded-full p-2.5 text-gray-200 transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:hidden"
            aria-controls="wl-mobile-menu"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={toggleMenu}
          >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Hamburger↔X morph: both paths crossfade + rotate in place */}
            <path
              className={cn(
                "origin-center transition-[opacity,transform] duration-200 [transform-box:fill-box]",
                isMenuOpen ? "rotate-45 opacity-0" : "rotate-0 opacity-100"
              )}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              className={cn(
                "origin-center transition-[opacity,transform] duration-200 [transform-box:fill-box]",
                isMenuOpen ? "rotate-0 opacity-100" : "-rotate-45 opacity-0"
              )}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        </div>
      </div>

      {/* Mobile dropdown — rounded panel under the pill, matching the main
          Navbar's menu (quiet hovers, one gradient CTA, one quiet CTA).
          Absolutely positioned so the closed panel takes zero layout space. */}
      <div
        ref={menuRef}
        id="wl-mobile-menu"
        aria-hidden={!isMenuOpen}
        className={cn(
          "absolute inset-x-3 top-full mt-2 origin-top rounded-3xl border border-white/10 bg-zinc-950/95 p-4 shadow-premium-lg backdrop-blur-xl lg:hidden",
          "transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-out)]",
          isMenuOpen
            ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible -translate-y-2 scale-[0.98] opacity-0"
        )}
      >
        <ul className="flex flex-col space-y-1">
          {navLinks.map((item, i) => (
            <li key={item.label}>
              <Link
                ref={i === 0 ? firstItemRef : undefined}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "block rounded-xl px-4 py-3 font-medium transition duration-200 active:scale-[0.98]",
                  item.label === "Home"
                    ? "bg-brand/10 text-brand-strong"
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
          <a
            href={CONTACT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center rounded-xl bg-gradient-to-r from-brand to-brand-strong px-4 py-3 font-medium text-black shadow-lg shadow-brand/25 transition duration-200 active:duration-150 hover:from-brand-light hover:to-brand active:scale-[0.98]"
          >
            Book a Demo
          </a>
          <Link
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 font-medium text-white transition duration-200 active:duration-150 hover:bg-white/5 active:scale-[0.98]"
          >
            Open app
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default WhiteLabelNavbar;
