// Manifest = "KTP" aplikasi: dibaca HP untuk tahu nama, ikon, dan cara membukanya
import type { MetadataRoute } from "next";

// Buat sekali saat build, supaya bisa jadi file statis
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DontScroll",
    short_name: "DontScroll",
    description: "Pikirkan niatmu sebelum masuk TikTok",
    start_url: "/",
    display: "standalone", // tampil tanpa bilah alamat browser
    background_color: "#0a0b10",
    theme_color: "#0a0b10",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      // "maskable" = Android boleh memotong ikon jadi bulat/kotak (gambarnya sudah diberi jarak)
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
