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
  title: "AI Engineering Consulting - Expert AI Solutions",
  description: "Transform your business with expert AI engineering solutions. Decades of experience building production AI systems from strategy to deployment.",
  keywords: "AI consulting, machine learning, artificial intelligence, AI development, LLM, GenAI",
  openGraph: {
    title: "AI Engineering Consulting - Expert AI Solutions",
    description: "Transform your business with expert AI engineering solutions. Decades of experience building production AI systems from strategy to deployment.",
    type: "website",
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
