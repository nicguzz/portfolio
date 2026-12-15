import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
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
    "Product engineer in Barcelona turning large, complex datasets into clear, usable tools. React, TypeScript, Next.js and data visualization.",
  openGraph: {
    title: "Nicolás Guzzetti — Product Engineer",
    description:
      "Product engineer turning large, complex datasets into clear, usable tools.",
    images: ["/nic.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="grain min-h-screen">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
