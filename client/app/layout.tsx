import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "BloomLens - Global Flowering Phenology Explorer",
    template: "%s | BloomLens",
  },
  description:
    "Explore global flowering patterns with NASA satellite data. Interactive 3D globe visualization of vegetation blooms, NDVI trends, and AI-powered predictions for climate science education.",
  keywords: [
    "NASA",
    "flowering phenology",
    "vegetation",
    "NDVI",
    "satellite data",
    "climate science",
    "bloom prediction",
    "Earth observation",
    "MODIS",
    "environmental monitoring",
    "space apps challenge",
  ],
  authors: [{ name: "BloomLens Team" }],
  creator: "BloomLens",
  publisher: "BloomLens",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"),
  openGraph: {
    title: "BloomLens - Global Flowering Phenology Explorer",
    description:
      "Explore global flowering patterns with NASA satellite data. Interactive 3D globe with NDVI visualization and AI bloom predictions.",
    url: "/",
    siteName: "BloomLens",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BloomLens - Interactive global flowering visualization",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BloomLens - Global Flowering Phenology Explorer",
    description:
      "Explore global flowering patterns with NASA satellite data. Interactive 3D globe with NDVI visualization.",
    images: ["/og-image.jpg"],
    creator: "@bloomlens",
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
  verification: {
    // Add verification codes when available
    // google: "google-site-verification-code",
    // yandex: "yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
