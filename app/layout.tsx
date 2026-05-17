import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tích Lũy Nạp Webshop",
  description: "Tích lũy nạp webshop - Khai mở 12 cấp quà hấp dẫn",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="antialiased">
      <body>
        <div className="w-full max-w-[1440px] mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
