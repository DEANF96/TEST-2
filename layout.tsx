import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "הדאנג'ן - מועדון אירועים",
  description: "מועדון האירועים המוביל בישראל - חוויה אולטימטיבית",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className="dark">
      <body className="antialiased min-h-screen bg-[#0a0a0b]">
        {children}
      </body>
    </html>
  );
}
