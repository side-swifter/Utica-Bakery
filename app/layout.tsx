import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { business } from "@/lib/data";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = "Utica Bakery | Handcrafted Italian-European Bakery in Apex, NC";
const description =
  "The Triangle's go-to Italian-European bakery in Apex, NC for fresh-filled artisan pastries, house-made creams, breads, cakes, cookies, and weekend hours.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://uticabakery.com"),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: business.name,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <div className="grain-overlay" aria-hidden />
      </body>
    </html>
  );
}
