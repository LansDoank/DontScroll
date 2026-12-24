"use client"; // komponen ini jalan di browser karena butuh klik, ketikan, dan localStorage

import { useEffect, useState } from "react";
import GateIcon from "./GateIcon";
import { getWebhook, isValidWebhook, saveWebhook, sendWebhook } from "@/lib/webhook";

const PRESETS = ["Tutorial", "Referensi", "Resep", "Hiburan"];
const DURATIONS = [
  { menit: 5, label: "5 Menit" },
  { menit: 10, label: "10 Menit" },
  { menit: 30, label: "30 Menit" },
  { menit: 60, label: "1 Jam" },
];

export default function Gate() {
  // state = "ingatan sementara" halaman; kalau berubah, tampilan ikut berubah
  const [niat, setNiat] = useState("");
  const [durasi, setDurasi] = useState(5);
  const [webhook, setWebhook] = useState("");
  const [draft, setDraft] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [sending, setSending] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [message, setMessage] = useState("");

  // Baca link tersimpan setelah halaman tampil (server tidak punya localStorage)
  useEffect(() => {
    const saved = getWebhook();
    setWebhook(saved);
    setDraft(saved);
  }, []);

  // Preset dianggap terpilih selama teksnya masih diawali "Cari <preset>:"
  const prefix = (p: string) => `Cari ${p.toLowerCase()}: `;

  async function openTikTok() {
    const text = niat.trim();
    // Tolak niat kosong, termasuk yang cuma awalan preset tanpa isi
    if (!text || PRESETS.some((p) => text === prefix(p).trim())) {
      return setMessage("Tulis dulu niatmu, ya.");
    }
    if (!webhook) {
      setShowSettings(true);
      return setMessage("Isi link webhook MacroDroid dulu.");
    }
    setSending(true);
    setMessage("");
    try {
      await sendWebhook(webhook, text, durasi);
      setMessage("Sinyal terkirim. Tunggu MacroDroid membuka TikTok.");
    } catch {
      setMessage("Gagal mengirim. Cek internetmu lalu coba lagi.");
    } finally {
      setSending(false);
    }
  }

  function saveSettings() {
    const url = draft.trim();
    if (!isValidWebhook(url)) return setMessage("Link harus diawali https://");
    if (!saveWebhook(url)) return setMessage("Browser menolak menyimpan link.");
    setWebhook(url);
    setShowSettings(false);
    setMessage("Link tersimpan.");
  }

  // Layar "batal": muncul saat memilih Lupa / Cuma Refleks
  if (cancelled) {
    return (
      <section className="my-auto flex flex-col items-center gap-4 text-center">
        <GateIcon />
        <h1 className="font-display text-2xl font-bold">Aman, batal scroll 👏</h1>
        <p className="text-sm text-silver">Tutup tab ini dan lanjutkan harimu.</p>
        <button onClick={() => setCancelled(false)} className="text-sm text-slate underline">
          Kembali ke gerbang
        </button>
      </section>
    );
  }

  return (
    <>
      <header className="text-center">
        <p className="font-display text-xl font-bold">DontScroll</p>
        <p className="text-sm text-slate">Mau ngapain di TikTok?</p>
      </header>

      <div className="my-auto flex flex-col gap-5">
        <section className="flex flex-col items-center gap-3 text-center">
          <GateIcon />
          <div>
            <h1 className="font-display text-[26px] font-bold tracking-wide">DontScroll</h1>
            <p className="text-sm text-silver">Pikirkan niatmu sebelum masuk</p>
          </div>
        </section>

        <label className="flex flex-col gap-2 rounded-[20px] border border-cyan-neon/35 bg-surface p-5 shadow-[0_0_28px_rgba(0,242,254,0.08)] transition-colors focus-within:border-cyan-neon">
          <span className="font-display text-xs font-semibold uppercase text-cyan-muted">Niat Utama</span>
          <textarea
            rows={3}
            maxLength={120}
            value={niat}
            onChange={(e) => setNiat(e.target.value)}
            placeholder="Tulis tujuanmu di sini... (contoh: resep ayam kecap)"
            className="w-full resize-none bg-transparent text-[15px] outline-none placeholder:text-slate"
          />
        </label>

        <section aria-label="Pilihan cepat" className="grid grid-cols-4 gap-2">
          {PRESETS.map((p) => (
            <button
              key={p}
              aria-pressed={niat.startsWith(prefix(p))}
              onClick={() => setNiat(prefix(p))}
              className="rounded-full border border-line bg-elevated py-2 font-display text-xs font-semibold text-silver transition-colors aria-pressed:border-cyan-neon aria-pressed:bg-cyan-neon/15 aria-pressed:text-cyan-neon"
            >
              {p}
            </button>
          ))}
        </section>

        <button
          onClick={() => {
            setNiat("");
            setMessage("");
            setCancelled(true);
          }}
          className="self-center rounded-full border border-rose/50 px-5 py-3 font-display text-[13px] font-medium text-rose hover:bg-rose/10"
        >
          Lupa / Cuma Refleks
        </button>

        <section className="flex flex-col gap-3">
          <h2 className="text-center font-display font-semibold">Berapa Lama?</h2>
          <div className="grid grid-cols-2 gap-3">
            {DURATIONS.map((d) => (
              <button
                key={d.menit}
                aria-pressed={durasi === d.menit}
                onClick={() => setDurasi(d.menit)}
                className="rounded-full border border-line bg-surface py-3 font-display text-[13px] font-medium text-silver transition-colors aria-pressed:border-cyan-neon aria-pressed:bg-elevated aria-pressed:text-white"
              >
                {durasi === d.menit && <span className="mr-2 text-cyan-neon">✓</span>}
                {d.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      <footer className="flex flex-col gap-4">
        {/* role="status" = pengumuman yang juga dibacakan pembaca layar */}
        <p role="status" className="min-h-5 text-center text-sm text-silver">{message}</p>

        {showSettings && (
          <div className="flex gap-2">
            <input
              type="url"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="https://trigger.macrodroid.com/..."
              className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-cyan-neon"
            />
            <button onClick={saveSettings} className="rounded-xl bg-cyan-neon px-4 font-display text-sm font-bold text-pitch">
              Simpan
            </button>
          </div>
        )}

        <button
          onClick={openTikTok}
          disabled={sending}
          className="w-full rounded-2xl bg-magenta py-4 font-display text-[15px] font-bold tracking-wide text-pitch shadow-[0_0_24px_rgba(254,44,85,0.25),0_0_24px_rgba(0,242,254,0.2)] transition-transform active:scale-[0.98] disabled:opacity-60"
        >
          {sending ? "MENGIRIM..." : "BUKA TIKTOK ➔"}
        </button>

        <button onClick={() => setShowSettings(!showSettings)} className="font-mono text-xs text-slate">
          ⚙ Webhook: {webhook ? "Link tersimpan" : "Belum diatur"}
        </button>
      </footer>
    </>
  );
}
