import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { Cursor } from "@/components/layout/cursor";
import { NoiseOverlay } from "@/components/ui/noise-overlay";
import { ScrollProgress } from "@/components/ui/scroll-progress";

/**
 * Fonts
 * ----------------------------------------------------------------------------
 * - Inter: workhorse body text — clean, highly legible, neutral.
 * - Inter Tight: a tighter-tracked variant used as the display/heading
 *   face. (If you have a license for "Clash Display" or "Satoshi", drop
 *   the font files into /public/fonts and swap them in here for an even
 *   more distinctive display face — see README "Swapping the display font".)
 * - JetBrains Mono: technical accents — nav indices, tags, labels — nodding
 *   to the subject's coding background.
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

const siteUrl = "https://elhamrafatmahmud.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Elham Rafat Mahmud — Creative Multimedia Professional",
    template: "%s · Elham Rafat Mahmud",
  },
  description:
    "Elham Rafat Mahmud is a creative multimedia professional from Dhaka, Bangladesh, bridging design and technology — video production, graphic design, software testing, and business analytics.",
  keywords: [
    "Elham Rafat Mahmud",
    "Multimedia Professional",
    "Video Editor Dhaka",
    "Graphic Designer Bangladesh",
    "Video Production",
    "Logo Design",
    "Software Testing",
    "Business Analytics",
    "UITS",
  ],
  authors: [{ name: "Elham Rafat Mahmud" }],
  creator: "Elham Rafat Mahmud",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Elham Rafat Mahmud — Creative Multimedia Professional",
    description:
      "Bridging design & technology — video production, graphic design, and technical solutions.",
    siteName: "Elham Rafat Mahmud",
    // Using the profile photo as the share preview for now. Swap this for a
    // dedicated 1200×630 OG banner (e.g. a hero screenshot or a designed
    // card with your name + tagline) once you have one — drop it in
    // /public/images and update this path.
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Elham Rafat Mahmud — Creative Multimedia Professional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elham Rafat Mahmud — Creative Multimedia Professional",
    description:
      "Bridging design & technology — video production, graphic design, and technical solutions.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07070a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <ThemeProvider>
          <SmoothScrollProvider>
            <ScrollProgress />
            <Cursor />
            <NoiseOverlay />
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}