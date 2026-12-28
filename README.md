# RYZEE STORE

Website katalog layanan robot chatbot WhatsApp. Dibuat dengan HTML, CSS, dan JavaScript murni sehingga tidak memerlukan proses build atau database.

## Isi folder

- `index.html` — struktur halaman dan konten berbahasa Indonesia.
- `style.css` — desain responsif untuk desktop dan ponsel.
- `script.js` — tautan pemesanan WhatsApp dan menu navigasi.
- `vercel.json` — konfigurasi deployment Vercel.

## Wajib dilakukan sebelum dipublikasikan

1. Buka `script.js`.
2. Cari `whatsappNumber: "6282278793732"`.
3. Ganti dengan nomor WhatsApp admin RYZEE dalam format internasional, tanpa `+`, spasi, atau tanda hubung. Contoh: `6281234567890`.
4. Simpan file.

Nomor WhatsApp admin yang sudah dikonfigurasi: 6282278793732. Semua tombol pemesanan akan mengarah ke nomor tersebut.

## Menjalankan di komputer

Cara paling mudah: buka `index.html` di browser. Untuk pengalaman lokal yang lebih konsisten, jalankan server statis, misalnya ekstensi Live Server di Visual Studio Code.

## Deploy ke Vercel

### Cara A — lewat GitHub (disarankan)

1. Ekstrak ZIP ini.
2. Buat repository baru di https://github.com.
3. Upload seluruh isi folder (pastikan `index.html` ada di root repository).
4. Masuk ke https://vercel.com dan login.
5. Pilih **Add New → Project**.
6. Import repository GitHub yang berisi RYZEE STORE.
7. Pada Framework Preset pilih **Other**. Build Command dan Output Directory dapat dibiarkan kosong/default untuk situs statis ini.
8. Klik **Deploy**.
9. Setelah selesai, Vercel akan memberikan alamat seperti `nama-project.vercel.app`.

### Cara B — lewat dashboard Vercel

1. Login ke Vercel.
2. Buat project baru dan pilih opsi import/deploy project sesuai pilihan yang tersedia di dashboard.
3. Jika menggunakan Vercel CLI, pasang Node.js terlebih dahulu, lalu jalankan `npm i -g vercel`.
4. Buka terminal di folder project, jalankan `vercel`, ikuti instruksi, lalu jalankan `vercel --prod` untuk deployment production.

## Mengubah konten

- Nama, teks, paket, FAQ: edit `index.html`.
- Warna, ukuran, layout: edit `style.css`.
- Nomor WhatsApp dan teks pesan otomatis: edit `script.js`.

## Catatan

- Website ini belum memiliki checkout, database, login admin, atau pembayaran otomatis. Pemesanan dilakukan dengan membuka WhatsApp.
- Harga paket sengaja ditulis “Hubungi admin” agar tidak mengarang harga layanan.
- Desain dan susunan konten dibuat sebagai implementasi orisinal dengan inspirasi umum dari pola toko digital, bukan menyalin aset atau kode situs referensi.


## Harga paket yang dikonfigurasi

- Starter: Rp25.000
- Pro: Rp50.000
- Business: Rp100.000

Harga ditampilkan tanpa periode penagihan karena periode belum ditentukan. Konfirmasikan masa aktif dan detail layanan kepada pelanggan melalui WhatsApp.
