import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oral Cancer Care AI",
  description: "Gentle support for mindful care",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-primary-bg min-h-screen">
        {children}
      </body>
    </html>
  );
}
