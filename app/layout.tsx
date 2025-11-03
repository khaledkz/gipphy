// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SearchBar from "@/components/SearchBar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Giphy Gallery",
  description: "A modern GIF search app built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-900`}>
        <header className="py-6 px-4 bg-gray-800 shadow-lg">
          <SearchBar />
        </header>
        {children}
      </body>
    </html>
  );
}
