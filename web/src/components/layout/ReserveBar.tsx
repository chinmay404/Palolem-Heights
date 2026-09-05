"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappUrl, defaultWhatsappMessage } from "@/content/site";

// Phones only. A hairline strip that rises from the bottom once the guest has
// scrolled past the first screen — the one action the site exists for is
// always one thumb away. Hidden on the booking flow itself.
export function ReserveBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hidden =
    pathname.startsWith("/book") ||
    pathname.startsWith("/booking") ||
    pathname.startsWith("/admin");

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden]);

  if (hidden) return null;

  return (
    <div
      className="reserve-bar fixed inset-x-0 bottom-0 z-(--z-sticky) border-t border-hairline-night bg-night/95 pb-[env(safe-area-inset-bottom)] text-ink-night backdrop-blur-sm lg:hidden"
      data-visible={visible}
      aria-hidden={!visible}
    >
      <div className="flex items-stretch">
        <a
          href={whatsappUrl(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="label-caps flex flex-1 items-center justify-center border-r border-hairline-night px-4 py-4"
          tabIndex={visible ? 0 : -1}
        >
          WhatsApp
        </a>
        <Link
          href="/book"
          className="label-caps flex flex-[1.6] items-center justify-center gap-3 bg-ink-night px-4 py-4 text-night"
          tabIndex={visible ? 0 : -1}
        >
          Check availability <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
