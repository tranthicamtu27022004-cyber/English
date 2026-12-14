import type { Metadata } from "next";
import "./globals.css";

export const metadata={title:"English for Work",description:"Learn English. Work with Confidence."};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">{children}</body>
    </html>
  );
}
