import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BootstrapClient from "@/components/BootstrapClient";

export const metadata: Metadata = {
  title: "Movie & Series App",
  description: "Browse movies and TV series powered by TMDB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-bs-theme="dark">
      <body>
        <BootstrapClient />
        <Navbar />
        <main className="container-fluid py-4">{children}</main>
      </body>
    </html>
  );
}
