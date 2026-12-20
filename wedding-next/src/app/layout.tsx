import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope, Pinyon_Script } from "next/font/google";
import { wedding } from "@/content/wedding";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });

const title = "Abhishek & Shubha · Wedding Invitation · 23 December 2026";
const description =
  "Join us for the wedding of Abhishek and Shubha. Dhaara Muhurtha on Wednesday, 23 December 2026 at 8:00 AM, Sri Panchadurga Parameshwari Temple, Kakyapadavu.";

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title,
  description,
  keywords: ["Abhishek Shubha wedding", "wedding invitation", "Kakyapadavu", "Dhaara Muhurtha", "Kannada wedding"],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: "Abhishek & Shubha – Wedding Invitation",
    description: "Dhaara Muhurtha · Wednesday, 23 December 2026 · 8:00 AM · Kakyapadavu",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Wedding invitation of Abhishek and Shubha" }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: "Abhishek & Shubha – Wedding Invitation", description, images: ["/og-image.jpg"] },
};

export const viewport: Viewport = { themeColor: "#2a080c", width: "device-width", initialScale: 1, viewportFit: "cover" };

// Skips the envelope for visitors who already opened it in this browser session
const openedScript = `try{if(sessionStorage.getItem("invite-opened")==="1")document.documentElement.dataset.opened="true"}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: openedScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
