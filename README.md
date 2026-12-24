# DontScroll — Gerbang Niat

## Jalankan
    npm install
    npm run dev      # buka http://localhost:3000

## Atur MacroDroid (di HP)
1. Macro "Penjaga Pintu": Trigger = TikTok dibuka. Constraint = izin_tiktok = False.
   Action = ke Home, lalu buka alamat website ini.
2. Macro "Pemberi Izin": Trigger = Webhook (URL). Simpan parameter `niat` dan `durasi` ke variabel.
   Action = izin_tiktok = True, buka TikTok, notifikasi "Misi: niat",
   tunggu `durasi` menit, izin_tiktok = False, buka alamat-website/selesai.
3. Salin URL webhook, tempel di website lewat tombol "Webhook" di bagian bawah.

Catatan: kecualikan MacroDroid dari penghemat baterai.

## Online-kan di Netlify
Unggah ke GitHub, lalu di Netlify pilih "Import from Git" dan isi:
- Build command: `npm run build`
- Publish directory: `out`

Catatan: karena hasilnya file statis, `npm run start` tidak dipakai lagi.

## Pasang di layar utama HP
1. Buka alamat Netlify-mu di Chrome Android.
2. Ketuk menu titik tiga > "Tambahkan ke layar utama" / "Install app".
3. Buka dari ikon DontScroll. Cek tulisan "Webhook" di bawah, isi ulang jika "Belum diatur".

Belum ada service worker, jadi aplikasi tetap butuh internet.
