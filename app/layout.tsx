import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Kashifa Shah | Backend Developer Portfolio",
  description:
    "Backend Developer and Node.js Developer portfolio for Kashifa Shah, focused on APIs, authentication, databases, DSA, internships, and production-ready MERN/PERN projects.",
  keywords: [
    "Kashifa Shah",
    "Backend Developer",
    "Node.js Developer",
    "MERN Developer",
    "Software Engineer Intern",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "REST APIs"
  ],
  openGraph: {
    title: "Kashifa Shah | Backend Developer",
    description:
      "Recruiter-focused backend portfolio showcasing Node.js APIs, databases, internships, DSA progress, and product-style project case studies.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
