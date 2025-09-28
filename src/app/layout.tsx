import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "My Simple Next.js 15 Website",
  description: "A basic website built with Next.js 15 and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-indigo-600 text-white p-4">
          <nav className="flex justify-center space-x-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/about" className="hover:underline">
              About
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </nav>
        </header>
        <main className="flex-1 p-8">{children}</main>
        <footer className="bg-gray-100 text-center py-4">
          <p className="text-sm">&copy; 2025 My Simple Next.js Website</p>
        </footer>
      </body>
    </html>
  );
}
