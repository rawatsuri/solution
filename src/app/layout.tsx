import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Solution AI - AI Customer Service That Remembers",
  description: "The only AI customer service platform with unified memory across all channels. Your customers never repeat themselves again.",
  keywords: ["AI customer service", "omnichannel", "unified memory", "chatbot", "customer support"],
  authors: [{ name: "Solution AI" }],
  openGraph: {
    title: "Solution AI - AI Customer Service That Remembers",
    description: "One brain. Seven channels. Infinite memory.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solution AI - AI Customer Service That Remembers",
    description: "The only AI customer service platform with unified memory across all channels.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
