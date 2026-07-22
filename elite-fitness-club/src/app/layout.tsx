import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import BackToTop from "@/components/shared/back-to-top";
import LoadingScreen from "@/components/shared/loading-screen";
import ScrollProgress from "@/components/shared/scroll-progress";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://elitefitnessclub.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Elite Fitness Club | Premium Gym & Personal Training",
    template: "%s | Elite Fitness Club",
  },
  description:
    "Elite Fitness Club is a premium fitness destination offering strength training, HIIT, personal training, nutrition coaching, and a community built for real results.",
  keywords: [
    "gym",
    "fitness club",
    "personal training",
    "strength training",
    "HIIT classes",
    "nutrition coaching",
    "membership",
  ],
  authors: [{ name: "Elite Fitness Club" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Elite Fitness Club",
    title: "Elite Fitness Club | Premium Gym & Personal Training",
    description:
      "Train harder, recover smarter, and transform with Elite Fitness Club's premium coaching, classes, and facilities.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Elite Fitness Club gym floor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elite Fitness Club | Premium Gym & Personal Training",
    description:
      "Train harder, recover smarter, and transform with Elite Fitness Club's premium coaching, classes, and facilities.",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-background text-foreground antialiased`}
      >
        <LoadingScreen />
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
