import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
// Fontsource: font disimpan di dalam proyek (seperti bawa bekal sendiri, tidak perlu beli ke Google Fonts)
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ubuntu/400.css";
import "@fontsource/space-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "DontScroll — Gerbang Niat",
  description: "Pikirkan niatmu sebelum masuk TikTok",
  // Pengaturan saat ditambahkan ke layar utama (khususnya iPhone)
  appleWebApp: { capable: true, title: "DontScroll" },
  // Ikon di tab browser dan layar utama
  icons: { icon: "/icon-192.png", apple: "/icon-192.png" },
};
export const viewport: Viewport = { themeColor: "#0a0b10" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">
        <main className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col gap-7 px-6 py-7">{children}</main>
      </body>
    </html>
  );
}
