import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KOMINFO - Komunikasi dan Informasi",
  description: "Platform Digital untuk Informasi dan Komunikasi Publik",
  keywords: ["kominfo", "komunikasi", "informasi", "digital"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gradient-to-br from-slate-50 to-slate-100">
        {children}
      </body>
    </html>
  );
}
