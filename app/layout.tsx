import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const viewport = {
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  title: "Check IP — Know Your IP, Instantly",
  description: "Free IP address checker. Instantly detect your public IP, location, ISP, and timezone.",
  openGraph: {
    title: "Check IP — Know Your IP, Instantly",
    description: "Free IP address checker. Instantly detect your public IP, location, ISP, and timezone.",
    url: "https://curzy.my.id",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} min-h-screen flex flex-col justify-between`}>
        {children}
      </body>
    </html>
  );
}
