import { Suspense } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AfterdarkProvider } from "@/context/AfterdarkContext";
import { AppShell } from "@/components/layout/AppShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "AFTERDARK — Access Beyond the Ordinary",
  description:
    "India's premier creator-first social networking and exclusive membership platform. Designed for editorial creators, private communities, and discerning subscribers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-palette="midnight-seduction"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <AfterdarkProvider>
          <Suspense
            fallback={<div className="min-h-screen bg-[var(--bg-canvas)]" />}
          >
            <AppShell>{children}</AppShell>
          </Suspense>
        </AfterdarkProvider>
      </body>
    </html>
  );
}
