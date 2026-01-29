import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BootstrapClient from "@/components/BootstrapClient";

export const metadata: Metadata = {
  title: "CineVerse — Movies & Series",
  description: "Discover movies and TV series. Powered by TMDB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-bs-theme="dark" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <BootstrapClient />
        <Navbar />
        <main className="container-fluid px-3 px-md-4 py-4 py-lg-5">{children}</main>
      </body>
    </html>
  );
}
