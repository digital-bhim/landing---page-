import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bhimtamang.com"),
  title: {
    default: "Bhim Tamang | AI Marketing Strategist",
    template: "%s | Bhim Tamang",
  },
  description:
    "Request a free personalized digital marketing audit and discover practical opportunities to grow your business online with AI-powered strategy.",
  keywords: [
    "Bhim Tamang",
    "AI Marketing Strategist",
    "digital marketing audit",
    "Meta Ads",
    "email marketing",
  ],
  openGraph: {
    title: "Bhim Tamang | AI Marketing Strategist",
    description: "Get your free personalized digital marketing audit.",
    type: "website",
    images: [{ url: "/logo.webp", width: 338, height: 127, alt: "Bhim Tamang – AI Marketing Strategist" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${manrope.variable} antialiased`}>{children}</body>
    </html>
  );
}
