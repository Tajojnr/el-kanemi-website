import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El-Kanemi",
  description: "El-Kanemi website — Phase 1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-body">{children}</body>
    </html>
  );
}
