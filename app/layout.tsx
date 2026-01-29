import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  title: {
    default: "PasteBin Lite - Secure Text Sharing",
    template: "%s | PasteBin Lite",
  },
  description: "Share text snippets securely with automatic expiration and view limits. Fast, simple, and ephemeral.",
  keywords: ["pastebin", "paste", "share", "text", "snippet", "code", "secure", "ephemeral", "temporary"],
  authors: [{ name: "PasteBin Lite" }],
  creator: "PasteBin Lite",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "PasteBin Lite - Secure Text Sharing",
    description: "Share text snippets securely with automatic expiration and view limits.",
    siteName: "PasteBin Lite",
  },
  twitter: {
    card: "summary_large_image",
    title: "PasteBin Lite - Secure Text Sharing",
    description: "Share text snippets securely with automatic expiration and view limits.",
  },
  icons: {
    icon: "/favicon.ico",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
