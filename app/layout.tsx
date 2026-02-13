import React from "react";
import type { Metadata } from "next";
import "./globals.css";

// Fonts are loaded via index.html in this environment to prevent runtime errors 
// with next/font/google in browser-based bundlers.

export const metadata: Metadata = {
  title: "GodisLove",
  description: "A faith-centered interactive web experience guiding users through gratitude, surrender, and spiritual rebirth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-stone-900 text-amber-900/90 antialiased overflow-hidden selection:bg-[#E6B65C]/30 selection:text-amber-900">
        {children}
      </body>
    </html>
  );
}