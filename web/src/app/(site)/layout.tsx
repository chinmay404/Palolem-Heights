import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ReserveBar } from "@/components/layout/ReserveBar";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { GoogleTagManager } from "@/components/analytics/GoogleTagManager";
import { metaPixelId, gtmId } from "@/lib/env";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      {/* Content is server-rendered visible; this guards the few elements
          that animate from a hidden initial state when JS is off. */}
      <noscript>
        <style>{`[data-hero-anim]{opacity:1 !important;transform:none !important}`}</style>
      </noscript>
      <a
        href="#main"
        className="label-caps sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-(--z-toast) focus:bg-bg focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1 pb-16 lg:pb-0">
        {children}
      </main>
      <Footer />
      <ReserveBar />
      <MetaPixel pixelId={metaPixelId} />
      <GoogleTagManager containerId={gtmId} />
    </Providers>
  );
}
