import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AOSInitializer from "@/src/lib/AOSInitializer";
import QueryProvider from "../components/QueryProvider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Navbar from "../parts/Navbar";
import Footer from "../parts/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AdPay | Premium Ad Campaign & Payment Link Generator",
  description:
    "Configure ad campaigns, details, and generate secure payment links for customers.",
  icons: {
    icon: [
      { url: "/favicon.png?v=1", type: "image/png" },
      { url: "/favicon.svg?v=1", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.png?v=1",
    apple: "/favicon.png?v=1",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-slate-950 text-slate-100`}
      >
        <AOSInitializer />

        <QueryProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ReactQueryDevtools />
        </QueryProvider>
      </body>
    </html>
  );
}
