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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="transition-colors duration-500">{children}</body>
    </html>
  );
}
export const metadata = {
  title: "Sai Jana | Full Stack Java Developer",
  description:
    "Portfolio of Sai Jana, a Full Stack Developer specializing in Java, Spring Boot, React, and modern web technologies.",
  icons: {
  icon: "/favicon.svg",
  },
    keywords: [
    "Sai Jana",
    "Java Developer",
    "Spring Boot",
    "React",
    "Full Stack Developer",
  ],
};
