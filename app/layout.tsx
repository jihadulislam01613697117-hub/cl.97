import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jihadul Islam | Web Developer",
  description: "My Personal Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}