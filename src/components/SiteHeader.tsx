"use client";

import { useEffect, useState } from "react";

const WHATSAPP_URL =
  "https://wa.me/917559819011?text=Hello%20DIVOK%2C%20I%20am%20interested%20in%20your%20uniform%20solutions.%20Please%20share%20more%20details.";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-[#28251f] focus:px-4 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:text-[#faf8f3]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 w-full border-b border-[#e9e2d7] bg-[#faf8f3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:h-20 lg:px-10">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[44px] shrink-0 items-center text-xl font-black tracking-[0.2em] text-[#28251f] sm:text-2xl lg:text-3xl lg:tracking-[0.24em]"
          >
            DIVOK<span className="text-[#a47d43]">.</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-2 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center px-4 text-sm font-medium text-[#3d3830] transition-colors hover:text-[#7d5b29]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire with DIVOK on WhatsApp"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#28251f] bg-[#28251f] px-3.5 text-[11px] font-bold uppercase tracking-wider text-[#faf8f3] transition-colors hover:border-[#7d5b29] hover:bg-[#7d5b29] sm:px-5 sm:text-xs"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <span className="min-[380px]:hidden">Enquire</span>
              <span className="hidden min-[380px]:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#d8cfc1] bg-white/80 text-[#28251f] transition-colors hover:border-[#a47d43] hover:text-[#7d5b29] lg:hidden"
            >
              {menuOpen ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-[#e9e2d7] bg-[#faf8f3] px-4 pb-5 pt-2 shadow-lg sm:px-6 lg:hidden"
          >
            <ul className="divide-y divide-[#ece5d9]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[48px] items-center justify-between text-sm font-semibold uppercase tracking-wider text-[#28251f] transition-colors hover:text-[#7d5b29]"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-[#a47d43]">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e5dccd] pt-4 text-xs text-[#544e46]">
              <span>Perinthalmanna · Coverage across Kerala</span>
              <a
                href="tel:+917559819011"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center font-semibold text-[#7d5b29] hover:text-[#28251f]"
              >
                +91 75598 19011
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
