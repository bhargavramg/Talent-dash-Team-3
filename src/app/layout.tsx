import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  title: {
    default: "TalentDash — Career Intelligence Platform",
    template: "%s | TalentDash",
  },
  description:
    "Explore salaries, read real reviews, prepare for interviews, and find the right career opportunities — all in one place. Trusted by 2M+ professionals.",
  keywords: [
    "salary data",
    "company reviews",
    "interview questions",
    "compensation",
    "career growth",
    "job offers",
    "tech salaries",
  ],
  openGraph: {
    type: "website",
    siteName: "TalentDash",
    title: "TalentDash — Career Intelligence Platform",
    description:
      "Explore salaries, read real reviews, prepare for interviews, and find the right career opportunities.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TalentDash — Career Intelligence Platform",
    description:
      "Explore salaries, read real reviews, prepare for interviews, and find the right career opportunities.",
  },
  robots: { index: true, follow: true },
};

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
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
