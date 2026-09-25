"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

// Booking status URLs carry the guest's reference and email
// (/booking/PH-XXXXXX?email=…), and the pixel reports the full page URL with
// every event, so nothing may fire there.
const isPrivatePath = (pathname: string) => pathname.startsWith("/booking");

// Meta's base code, with changes that keep booking URLs out of Meta:
// disablePushState stops fbevents.js auto-sending a PageView on every
// client-side navigation (we send our own, below; allowDuplicatePageViews
// lets those through, since fbevents otherwise keeps only the first PageView
// per page load), and autoConfig off stops automatic button-click events.
export function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();

  // One PageView per route. The child <Script> effect runs first and defines
  // fbq, so the landing page's view is not missed.
  useEffect(() => {
    if (!pixelId || isPrivatePath(pathname)) return;
    window.fbq?.("track", "PageView");
  }, [pixelId, pathname]);

  if (!pixelId) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState = true;
fbq.allowDuplicatePageViews = true;
fbq('set', 'autoConfig', false, '${pixelId}');
fbq('init', '${pixelId}');`}
      </Script>
      {!isPrivatePath(pathname) && (
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element -- tracking beacon, not content */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          />
        </noscript>
      )}
    </>
  );
}
