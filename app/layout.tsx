import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STRUKTUR — Design Studio",
  description: "We build brutal digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
