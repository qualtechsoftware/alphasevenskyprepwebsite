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
  title: "Alpha Seven Aviation Skyprep | Pilot Training Institute",
  description:
    "Prepare, learn, and fly high with world-class pilot training, simulator hours, and ground school from Alpha Seven Aviation Skyprep.",
  openGraph: {
    title: "Alpha Seven Aviation Skyprep",
    description:
      "Professional pilot training with modern curriculum and experienced instructors.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white text-foreground">{children}</body>
    </html>
  );
}
