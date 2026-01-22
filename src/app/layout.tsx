import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "@/styles/globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://patrickkingsley.dev"),
  title: "Patrick Ubong Kingsley | Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer with 6+ years experience building production-grade web and mobile applications. Specializing in React, Next.js, Node.js, and React Native.",
  keywords: [
    "Patrick Ubong Kingsley",
    "Full-Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "React Native Developer",
    "Web Developer",
    "Mobile Developer",
    "Nigeria Developer",
  ],
  authors: [{ name: "Patrick Ubong Kingsley" }],
  creator: "Patrick Ubong Kingsley",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://patrickkingsley.dev",
    siteName: "Patrick Ubong Kingsley Portfolio",
    title: "Patrick Ubong Kingsley | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer with 6+ years experience building production-grade web and mobile applications.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Patrick Ubong Kingsley - Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patrick Ubong Kingsley | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer with 6+ years experience building production-grade web and mobile applications.",
    images: ["/og-image.png"],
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

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="bg-cyber-black antialiased">{children}</body>
    </html>
  );
}
