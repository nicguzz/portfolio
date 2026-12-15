import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import { themeInitScript } from "@/lib/theme";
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
  title: "Nicolás Guzzetti — Product Engineer",
  description:
    "Product engineer in Barcelona who owns features from user problem to release: scoping with product, shaping UX with design and building with React, TypeScript and Next.js.",
  openGraph: {
    title: "Nicolás Guzzetti — Product Engineer",
    description:
      "Product engineer who owns features from user problem to release. Not just code: product, UX/UI and data.",
    images: ["/nic.webp"],
  },
};

export const viewport: Viewport = {
  // Matches the default (dark) theme; the in-page toggle can't change this meta.
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      // The init script may switch data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="grain min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
