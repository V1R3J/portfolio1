import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Headlines: bold, characterful display font
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

// Body text: clean and very readable
const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

// Code and small labels
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Viraj's Portfolio",
  description: "Building ideas into products, one line of code at a time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} scroll-smooth antialiased`}
    >
      <head>
        {/* Applies the display font to all headings without touching globals.css */}
        <style>{`
          h1, h2, h3, h4 {
            font-family: var(--font-display), system-ui, sans-serif;
            letter-spacing: -0.02em;
          }
          code, pre, kbd {
            font-family: var(--font-mono), ui-monospace, monospace;
          }
        `}</style>
      </head>
      <body
        className="min-h-screen bg-black text-white"
        style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}