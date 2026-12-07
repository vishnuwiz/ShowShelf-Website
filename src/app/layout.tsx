import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { Motion } from "@/components/Motion";

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const inter = localFont({
  src: [
    { path: "./fonts/Inter-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Inter-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Inter-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "ShowShelf — Every story. One shelf.", template: "%s · ShowShelf" },
  description: site.description,
  applicationName: "ShowShelf",
  keywords: ["movie tracker", "TV series tracker", "anime tracker", "watchlist app", "release calendar", "ShowShelf"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", siteName: "ShowShelf", url: "/",
    title: "ShowShelf — Every story. One shelf.",
    description: "Your movies, series and anime. Discover, collect and keep track of every story you love.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ShowShelf: track movies, series and anime" }],
  },
  twitter: { card: "summary_large_image", title: "ShowShelf — Every story. One shelf.", description: site.description, images: ["/og.png"] },
  icons: { icon: "/brand/showshelf-app-icon.svg", apple: "/brand/app-icon-512.png" },
};

export const viewport: Viewport = { themeColor: "#111216", colorScheme: "dark", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "ShowShelf",
  description: site.description,
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Android, iOS",
  url: site.url,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
