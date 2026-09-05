"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { nav, site, whatsappUrl, defaultWhatsappMessage } from "@/content/site";

// Over a photographic hero the header is transparent with ivory type; after
// 24px of scroll it settles onto the page's own ivory. Routes whose first
// screen is a photograph are listed here.
const PHOTO_ROUTES = ["/", "/explore", "/the-house"];

export function Header() {
  const [veiled, setVeiled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const overPhoto =
    PHOTO_ROUTES.includes(pathname) || /^\/explore\/[^/]+$/.test(pathname);

  useEffect(() => {
    const onScroll = () => setVeiled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const onDark = overPhoto && !veiled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-(--z-sticky) transition-colors duration-500 ${
        veiled
          ? "border-b border-hairline bg-bg/95 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 transition-colors duration-500 sm:px-10 sm:py-5 ${
          onDark ? "text-ink-night" : "text-ink"
        }`}
      >
        <Link
          href="/"
          className="font-display text-[0.9375rem] uppercase tracking-[0.22em] sm:text-base"
          aria-label="Palolem Heights — home"
        >
          Palolem Heights
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link label-caps"
              aria-current={
                pathname === item.href || pathname.startsWith(`${item.href}/`)
                  ? "page"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/book"
            className={`btn ${onDark ? "btn-ghost-night" : "btn-ghost"} !min-h-0 !px-6 !py-2.5`}
          >
            Reserve
          </Link>
        </nav>

        {/* mobile: reserve + menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/book"
            className={`btn ${onDark ? "btn-ghost-night" : "btn-ghost"} !min-h-0 !px-4 !py-2 max-[360px]:hidden`}
          >
            Reserve
          </Link>
          <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
            <DialogPrimitive.Trigger asChild>
              <button
                type="button"
                className="flex h-11 w-11 flex-col items-center justify-center gap-1.5"
                aria-label="Open menu"
              >
                <span className="h-px w-6 bg-current" />
                <span className="h-px w-6 bg-current" />
              </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
              <DialogPrimitive.Overlay className="veil fixed inset-0 z-(--z-veil) bg-night/60" />
              <DialogPrimitive.Content
                className="sheet fixed inset-y-0 right-0 z-(--z-modal) flex w-[min(100vw,26rem)] flex-col bg-night text-ink-night outline-none"
                aria-describedby={undefined}
              >
                <DialogPrimitive.Title className="sr-only">
                  Menu
                </DialogPrimitive.Title>
                <div className="flex items-center justify-between px-6 py-4">
                  <span className="font-display text-[0.9375rem] uppercase tracking-[0.22em]">
                    Palolem Heights
                  </span>
                  <DialogPrimitive.Close
                    className="flex h-11 w-11 items-center justify-center"
                    aria-label="Close menu"
                  >
                    <span className="relative block h-6 w-6">
                      <span className="absolute left-0 top-1/2 h-px w-6 rotate-45 bg-current" />
                      <span className="absolute left-0 top-1/2 h-px w-6 -rotate-45 bg-current" />
                    </span>
                  </DialogPrimitive.Close>
                </div>

                <nav
                  className="flex flex-1 flex-col px-6 pt-4"
                  aria-label="Mobile"
                >
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="border-b border-hairline-night py-4 font-display text-2xl"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/faq"
                    className="border-b border-hairline-night py-4 font-display text-2xl"
                  >
                    Questions
                  </Link>
                  <Link
                    href="/book"
                    className="btn btn-solid-night mt-8 self-start"
                  >
                    Check availability
                  </Link>
                </nav>

                <div className="border-t border-hairline-night px-6 py-6">
                  <p className="label-caps text-muted-night">Talk to us</p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li>
                      <a
                        className="nav-link"
                        href={whatsappUrl(defaultWhatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp {site.phonePrimary.display}
                      </a>
                    </li>
                    <li>
                      <a className="nav-link" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>
                    </li>
                  </ul>
                </div>
              </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
          </DialogPrimitive.Root>
        </div>
      </div>
    </header>
  );
}
