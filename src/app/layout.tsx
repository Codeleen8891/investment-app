import "../styles/globals.css";
import { ReactNode } from "react";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Gab Investment",
  description: "Investment platform UI",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 py-6">{children}</main>
        <footer className="text-center py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Gab Investment
        </footer>
      </body>
    </html>
  );
}
