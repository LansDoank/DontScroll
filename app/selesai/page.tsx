"use client";

// Halaman penutup: MacroDroid membuka alamat /selesai ketika timer habis
import Link from "next/link";
import { useState } from "react";
import GateIcon from "@/components/GateIcon";

export default function Selesai() {
  const [done, setDone] = useState(false);

  return (
    <section className="my-auto flex flex-col items-center gap-5 text-center">
      <GateIcon />
      <h1 className="font-display text-2xl font-bold">{done ? "Misi terkendali 🎉" : "Waktu habis. Sudah ketemu?"}</h1>
      {done ? (
        <p className="text-sm text-silver">Tutup tab ini dan lanjutkan harimu.</p>
      ) : (
        <>
          <button onClick={() => setDone(true)} className="w-full rounded-2xl bg-cyan-neon py-4 font-display font-bold text-pitch">
            Sudah, selesai
          </button>
          <Link href="/" className="text-sm text-rose underline">
            Belum, tulis niat baru
          </Link>
        </>
      )}
    </section>
  );
}
