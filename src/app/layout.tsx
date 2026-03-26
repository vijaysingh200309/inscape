import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "INSCAPE — by Ayushi Gupta | Clinical Psychology",
  description:
    "A calm, safe digital therapy space. Clinical psychology practice by Ayushi Gupta — helping you navigate stress, anxiety, burnout, and personal growth.",
  keywords: [
    "therapy",
    "clinical psychology",
    "mental health",
    "anxiety",
    "stress",
    "burnout",
    "Ayushi Gupta",
    "INSCAPE",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
