import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenVitae | Multi-Template Resume & CV Engine",
  description:
    "A clean, JSON-driven, A4 printable CV and resume creation application with live preview and SQLite persistence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-stone-100 text-stone-900">
        {children}
      </body>
    </html>
  );
}
