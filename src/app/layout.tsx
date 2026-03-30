import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "JAPEX Motors | Quality Pre-Owned Cars",
    template: "%s | JAPEX Motors",
  },
  description:
    "Find your perfect pre-owned car at JAPEX Motors. Browse our curated selection of quality used cars with full inspection reports.",
  keywords: ["used cars", "pre-owned cars", "JAPEX Motors", "car dealership"],
  openGraph: {
    type: "website",
    siteName: "JAPEX Motors",
    title: "JAPEX Motors | Quality Pre-Owned Cars",
    description:
      "Find your perfect pre-owned car at JAPEX Motors. Quality guaranteed.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${syne.variable} antialiased bg-white text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
