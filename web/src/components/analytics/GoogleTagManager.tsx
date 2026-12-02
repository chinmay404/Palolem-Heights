"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// Booking status URLs carry the guest's reference and email
// (/booking/PH-XXXXXX?email=…). GTM tags report the page URL, so the
// container is not loaded on those pages.
const isPrivatePath = (pathname: string) => pathname.startsWith("/booking");

// Google Tag Manager. The owner's snippet, plus the standard `gtm.start` push
// so the container's Initialization and All Pages triggers fire.
export function GoogleTagManager({ containerId }: { containerId: string }) {
  const pathname = usePathname();

  if (!containerId || isPrivatePath(pathname)) return null;

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
      </Script>
      <Script
        id="gtm"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${containerId}`}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${containerId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
