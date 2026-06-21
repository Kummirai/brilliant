import type { Metadata } from "next";
import { Fira_Sans, Work_Sans } from "next/font/google";
import "./globals.css";

const firaSans = Fira_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const workSans = Work_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
    <html lang="en" className={`${firaSans.variable} ${workSans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
