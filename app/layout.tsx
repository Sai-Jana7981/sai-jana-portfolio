import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Sai Jana | Full Stack Java Developer",
  description:
    "Portfolio of Sai Jana, a Full Stack Developer specializing in Java, Spring Boot, React, and modern web technologies.",
  keywords: [
    "Sai Jana",
    "Java Developer",
    "Spring Boot",
    "React",
    "Full Stack Developer",
  ],
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="transition-colors duration-500">
        {children}
      </body>
    </html>
  );
}