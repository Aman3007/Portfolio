import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Aman Singh Chauhan | Full Stack MERN Developer",
  description: "Portfolio of Aman Singh Chauhan, a senior-level Full Stack MERN Developer specializing in React, Node.js, and scalable web applications.",
  keywords: ["Aman Singh Chauhan", "Full Stack Developer", "MERN Stack", "React Developer", "Node.js Developer", "Portfolio"],
  authors: [{ name: "Aman Singh Chauhan" }],
  creator: "Aman Singh Chauhan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased selection:bg-primary/30 selection:text-primary",
          inter.variable,
          jetbrainsMono.variable
        )}
      >
        {children}
      </body>
    </html>
  );
}
