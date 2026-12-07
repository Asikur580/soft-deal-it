import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import WhatsAppWidget from "@/components/layout/whatsapp-widget";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "Soft Deal — Custom Web Apps, Shop POS, E-Commerce & Mobile Apps",
    template: "%s | Soft Deal",
  },
  description:
    "Soft Deal builds custom Sales Management, Shop Management POS, E-Commerce systems, business websites, and React Native apps using PHP, JavaScript, and Python.",
  keywords: [
    "Soft Deal",
    "Sales Management Software",
    "Shop Management POS",
    "E-Commerce Development",
    "Custom Web Application",
    "React Native App Development",
    "PHP Laravel Developer",
    "Python Django FastAPI",
    "Next.js Agency Bangladesh",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Soft Deal",
    title: "Soft Deal — Custom Web Apps, Shop POS & E-Commerce Solutions",
    description:
      "Production-proven Sales Management, Shop Management, E-Commerce systems, and React Native apps built for growing businesses.",
    images: [
      {
        url: "/images/hero-devices.jpg",
        width: 1376,
        height: 768,
        alt: "Soft Deal web and mobile software studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soft Deal — Custom Web Apps, Shop POS & E-Commerce Solutions",
    description:
      "Custom web applications, React Native mobile apps, and business websites powered by PHP, JavaScript & Python.",
    images: ["/images/hero-devices.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-poppins antialiased`}
      >
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
