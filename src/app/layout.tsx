import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Coding Best Practices",
    template: "%s | Coding Best Practices",
  },
  description:
    "A comprehensive guide to coding best practices, design patterns, and engineering principles.",
  keywords: [
    "coding",
    "best practices",
    "software engineering",
    "design patterns",
    "clean code",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
