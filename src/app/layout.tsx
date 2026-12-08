import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { personalInfo } from "@/data/personal";
import { ThemeProvider } from "@/hooks/useTheme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.name} | Data Analyst & Data Engineering Portfolio`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.summary,
  keywords: [
    personalInfo.name,
    "Data Analyst Portfolio",
    "Data Engineering",
    "SQL",
    "Snowflake",
    "Power BI",
    "Python",
    "MySQL",
    "CMR Engineering College",
  ],
  authors: [{ name: personalInfo.name, url: siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${personalInfo.name} Portfolio`,
    title: `${personalInfo.name} | Data Analyst & Data Engineering Portfolio`,
    description: personalInfo.summary,
    images: [
      {
        url: "/images/profile-avatar.svg",
        width: 800,
        height: 800,
        alt: `${personalInfo.name} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | Data Analyst & Data Engineering Portfolio`,
    description: personalInfo.summary,
    images: ["/images/profile-avatar.svg"],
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-[#fafafa] text-zinc-900 antialiased transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
