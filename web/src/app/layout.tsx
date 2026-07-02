import type { Metadata } from "next";
import { Cardo, Hanken_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import "./globals.css";

const cardo = Cardo({
  variable: "--font-cardo",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Boutique stay above Palolem Beach, South Goa`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
    images: [{ url: "/images/palolem-beach-aerial.jpg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cardo.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
