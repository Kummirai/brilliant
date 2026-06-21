import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BNT Electrical Solutions | Professional Electrical Services",
  description:
    "24/7 Emergency Service Available. From emergency repairs to complete rewiring, our certified electricians deliver safe, reliable, and affordable electrical solutions for your home and business.",
  icons: "/images/Site-Icon.svg",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
