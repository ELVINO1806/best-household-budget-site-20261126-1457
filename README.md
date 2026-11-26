# Dompet Keluarga — Situs Anggaran Rumah Tangga

[![Dompet Keluarga di make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Peringkat Dompet Keluarga](https://make.fun/badge/best-household-budget-site-20261126-1457/ELVINO1806/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![Hadiah Dompet Keluarga](https://make.fun/badge/best-household-budget-site-20261126-1457/ELVINO1806/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga statis untuk keluarga di Indonesia, dibuat untuk kompetisi
make.fun "Make the best household budget site". Situs ini berjalan sepenuhnya di peramban,
tanpa jaringan saat dibuka: tidak ada data yang dikirim ke mana pun.

## Yang ada di situs ini

Situs ini memakai satu keluarga contoh — ayah, ibu, dan dua anak di Jakarta, berpenghasilan
Rp10.000.000 sebulan pada November 2026 — dan semua angka di keempat halaman konsisten
satu sama lain.

- **Dasbor** (`index.html`): angka utama, diagram alokasi 50/30/20 yang bisa diklik dan
  diganti tampilannya antara rupiah dan persen, ringkasan kesehatan anggaran, progres
  dana darurat, dan daftar angka acuan resmi.
- **Perencana** (`planner.html`): kalkulator 50/30/20 yang berubah langsung saat penghasilan
  diketik, lengkap dengan tombol contoh (UMP Jakarta 2025, keluarga contoh, Rp15.000.000),
  plus perencana target tabungan yang menghitung berapa bulan sampai target tercapai.
- **Pelacak** (`tracker.html`): tabel pemasukan dan pengeluaran 16 baris contoh yang bisa
  ditambah dan dihapus, dengan total per kategori dan saldo yang langsung berubah.
  Baris tabungan dicatat sebagai alokasi dari sisa, bukan belanja: menambah tabungan tidak
  mengubah "sisa untuk ditabung", tetapi mengubah "sisa belum dialokasikan".
- **Tips Hemat** (`tips.html`): enam tips praktis, masing-masing dengan angka dan sumbernya,
  plus alat hitung kecil untuk mengubah penghematan bulanan menjadi total setahun dan lima tahun.

## Angka yang dipakai

Setiap angka acuan di situs ini diverifikasi dari sumbernya dan diberi sumber beserta tahun:

- UMP DKI Jakarta 2025: Rp5.396.761 per bulan — Keputusan Gubernur DKI Jakarta No. 829 Tahun 2024.
- Pengeluaran rata-rata per kapita sebulan 2024: Rp1.500.556 (makanan Rp751.789, bukan makanan
  Rp748.767) — BPS, Indikator Kesejahteraan Rakyat 2024 (Susenas Maret 2024).
- BI-Rate: 4,75% per tahun — Bank Indonesia, Rapat Dewan Gubernur 18–19 November 2025.
- Aturan 50/30/20 — Warren & Tyagi, All Your Worth (2005).

Angka keluarga contoh (pemasukan, pembagian 50/30/20, dan baris-baris tabel) dihitung sendiri
dan saling cocok: belanja Rp8.000.000 + tabungan Rp2.000.000 = pemasukan Rp10.000.000.

## Cara menjalankan

Tidak ada build step. Jalankan server statis apa pun dengan `app/` sebagai root, lalu buka
`index.html`. Contoh:

```sh
cd app
python3 -m http.server 8123
```

Lalu buka `http://127.0.0.1:8123/index.html` di peramban desktop atau ponsel.

## Struktur berkas

- `main.ts` — program penyerahan: menyalin `app/` dan `screenshots/` ke direktori output
  (`MAKEFUN_OUTPUT_DIR` bila disetel, kalau tidak `/output`) dan menulis `dossier.json`
  dengan `buildDossier` dari `vendor/makefun-frontend.ts`.
- `vendor/makefun-frontend.ts` — salinan kit yang tidak diubah.
- `app/index.html`, `app/planner.html`, `app/tracker.html`, `app/tips.html` — empat halaman.
- `app/style.css` — seluruh tampilan situs.
- `app/figures.js` — angka keluarga contoh, baris awal pelacak, dan angka acuan beserta sumbernya.
- `app/chart.js` — diagram donat alokasi sebagai SVG inline.
- `app/main.js` — navigasi, menu ponsel, kalkulator, tabel pelacak, dan alat hitung tips.
- `screenshots/` — empat tangkapan layar asli dari situs ini di peramban:
  `1-dashboard.jpg` (dasbor, desktop, sampul), `2-planner.jpg` (perencana, desktop),
  `3-tracker.jpg` (pelacak, desktop), `4-dashboard-phone.jpg` (dasbor, ponsel 390 px).

## Catatan desain

Palet situs ini hijau tua, krem, dan kuning kunyit — warna dompet dan buku catatan, bukan
warna bank atau aplikasi keuangan mana pun. Semua teks ditulis sendiri untuk situs ini;
tidak ada merek, teks, atau gambar dari situs lain. Huruf memakai tumpukan font sistem
sehingga tidak ada font yang diunduh saat situs dibuka.

## Validasi yang dilakukan

Situs diuji di Chromium headless (Playwright build 1248) pada lebar 1280 px dan 390 px:
47 pemeriksaan, semuanya lolos. Yang diklik dan diperiksa: keempat tautan navigasi di
setiap halaman, tombol menu ponsel, kalkulator dengan beberapa penghasilan (termasuk
preset UMP Jakarta 2025), tombol contoh target tabungan, bagian diagram dan tombol
rupiah/persen, tambah dan hapus baris pelacak beserta totalnya, tombol reset pelacak,
dan alat hitung penghematan di halaman tips. Konsol bersih, tidak ada permintaan jaringan
yang gagal, dan tidak ada luapan horizontal di lebar ponsel. `main.ts` dijalankan dua kali
ke dua direktori berbeda dan menghasilkan byte yang identik.

## Lisensi

MIT. Lihat `LICENSE`.
