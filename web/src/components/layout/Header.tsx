"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/rooms", label: "Rooms" },
  { href: "/experiences", label: "South Goa" },
  { href: "/contact", label: "Contact" },
];

// Over the hero the header is transparent with ivory type; after 24px of
// scroll it settles onto the page's own ivory. Home is the only route with
// a full-bleed hero behind it.
export function Header() {
  const [veiled, setVeiled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const overPhoto = pathname === "/" || pathname === "/experiences";

  useEffect(() => {
    const onScroll = () => setVeiled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const onDark = (overPhoto && !veiled && !open) || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-(--z-sticky) transition-colors duration-500 ${
        open
          ? "bg-night"
          : veiled
            ? "bg-bg/95 border-b border-hairline backdrop-blur-sm"
            : "bg-transparent border-b border-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 transition-colors duration-500 sm:px-10 ${
          onDark ? "text-ink-night" : "text-ink"
        }`}
      >
        <Link
          href="/"
          className="font-display text-base tracking-[0.22em] uppercase"
        >
          Palolem Heights
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link label-caps"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/book"
            className={`btn ${onDark ? "btn-ghost-night" : "btn-ghost"} !px-6 !py-2.5`}
          >
            Reserve
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* mobile menu — full night panel */}
      <div
        className={`md:hidden overflow-hidden bg-night transition-[max-height] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          open ? "max-h-[70vh]" : "max-h-0"
        }`}
      >
        <nav
          className="flex flex-col gap-1 px-5 pb-10 pt-4"
          aria-label="Mobile"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-hairline-night py-4 font-display text-2xl text-ink-night"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/book" className="btn btn-ghost-night mt-6 self-start">
            Reserve
          </Link>
        </nav>
      </div>
    </header>
  );
}
