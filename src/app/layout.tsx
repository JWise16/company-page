import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mee - Design, Create, and Manage Multiple AI Influencers",
  description: "A one-stop platform for content creators to build, generate, and manage realistic, personalized AI avatars that remain visually consistent over time.",
  keywords: "AI influencers, content creation, avatar design, creator economy, AI avatars",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
