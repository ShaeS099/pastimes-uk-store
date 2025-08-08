import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pastimes UK - Nostalgic Treasures from the 2000s",
  description: "Discover nostalgic treasures from the 2000s - LEGO sets, vintage toys, collectibles, and Y2K fashion that bring back the golden era of childhood.",
  keywords: "nostalgic toys, LEGO, vintage clothing, collectibles, Y2K fashion, 2000s, UK",
  authors: [{ name: "Pastimes UK" }],
  openGraph: {
    title: "Pastimes UK - Nostalgic Treasures from the 2000s",
    description: "Discover nostalgic treasures from the 2000s - LEGO sets, vintage toys, collectibles, and Y2K fashion.",
    type: "website",
    locale: "en_GB",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
