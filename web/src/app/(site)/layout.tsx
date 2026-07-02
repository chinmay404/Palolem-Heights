import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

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
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </Providers>
  );
}
