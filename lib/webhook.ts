// Semua urusan webhook dikumpulkan di sini.
// Webhook = "bel rumah": website menekan sebuah link, MacroDroid di HP mendengar lalu bertindak.

const KEY = "dontscroll.webhook";

// localStorage = "laci" kecil di browser. Link rahasia tidak ikut masuk ke kode/GitHub.
export function getWebhook(): string {
  try {
    return localStorage.getItem(KEY) ?? "";
  } catch {
    return ""; // laci bisa terkunci, misalnya browser memblokir penyimpanan
  }
}

export function saveWebhook(url: string): boolean {
  try {
    localStorage.setItem(KEY, url);
    return true;
  } catch {
    return false;
  }
}

export function isValidWebhook(url: string): boolean {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

export async function sendWebhook(url: string, niat: string, durasi: number) {
  const target = new URL(url);
  target.searchParams.set("niat", niat);
  target.searchParams.set("durasi", String(durasi)); // satuan: menit

  // no-cors = kirim surat tanpa minta balasan. Error hanya muncul kalau surat gagal dikirim.
  // Batas 8 detik supaya tombol tidak "menggantung" saat sinyal jelek.
  await fetch(target, { mode: "no-cors", cache: "no-store", signal: AbortSignal.timeout(8000) });
}
