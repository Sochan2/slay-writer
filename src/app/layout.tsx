import type { Metadata } from "next";
import { Inter, Caveat, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display face for headings: a rounded grotesk, close to the type in the design references.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SLAY Writer - AI LinkedIn Post Generator",
  description:
    "Turn your story into a viral LinkedIn post in seconds. Fill in 4 fields, get 2 scroll-stopping posts using the proven SLAY Framework.",
  keywords: ["LinkedIn post generator", "AI writing tool", "LinkedIn growth", "SLAY framework", "social media content"],
  openGraph: {
    title: "SLAY Writer - AI LinkedIn Post Generator",
    description: "Turn your story into a viral LinkedIn post in seconds.",
    url: "https://slay-writer.vercel.app",
    siteName: "SLAY Writer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SLAY Writer - AI LinkedIn Post Generator",
    description: "Turn your story into a viral LinkedIn post in seconds.",
    images: ["https://slay-writer.vercel.app/slay-writer-twitter-thumbnail.png"],
  },
  verification: {
    google: "qCMsFnFOMnPie7emQx5ixkry6EFFrS2r134wwTs8_r8",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable} ${caveat.variable} font-sans antialiased bg-[#FAF8FF] text-[#1A1B21]`}>
        {children}
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
