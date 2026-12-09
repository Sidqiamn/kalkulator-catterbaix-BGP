# Kalkulator Cat Terbaix 3D · React + Tailwind CSS

Halaman kalkulator dengan model 3D ember Terbaix, tanpa keunggulan, data teknis, panduan dan FAQ.

- **Hero 3D**: ember bisa diseret untuk diputar dan ada tombol **Buka tutup**. Saat halaman digulir, hero tertahan sebentar: ember berputar satu putaran dan tutupnya terbuka, lalu kalkulator naik menutupi hero.
- **Kalkulator**: informasi proyek, popup hitung luas (persegi panjang, lingkaran, persegi), ringkasan kebutuhan dengan pilihan kemasan pail 25 kg / galon 5 kg, simpan hasil sebagai PDF, PNG atau teks, bagikan ke WhatsApp, riwayat.

Dibangun dengan React 19, Tailwind CSS 4, Vite 8, three.js (model 3D), GSAP ScrollTrigger + Lenis (animasi scroll) dan jsPDF.

## Menjalankan

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev        # buka http://localhost:5173/
```

## Build untuk hosting

```bash
npm run build      # hasilnya di folder dist/
npm run preview    # cek hasil build di http://localhost:4173/
```

Upload isi folder `dist/` ke hosting statis apa saja. Alamat file di hasil build relatif, jadi tetap jalan bila diletakkan di subfolder.

## Mengubah data produk

Semua angka ada di **`src/config.js`**: daya sebar (11–13 m²/kg), pengenceran maksimal, berat dan sebutan kemasan (pail/galon), loss factor, dan nomor WhatsApp bisnis.

## Model 3D

- `src/assets/models/terbaix_bucket_web.glb` (terkompresi Meshopt, ±0,9 MB) dipakai lebih dulu; `terbaix_bucket_std.glb` (±2,3 MB) menjadi cadangan bila browser tidak mendukung WebAssembly. Untuk mengganti model, timpa kedua file dengan nama yang sama. Tutup ember harus bernama `Lid` agar animasi buka tutup bekerja.
- Bila model ingin disimpan di CDN, buat file `.env` lalu build ulang:

  ```
  VITE_MODEL_WEB=https://cdn.contoh.com/terbaix_bucket_web.glb
  VITE_MODEL_STD=https://cdn.contoh.com/terbaix_bucket_std.glb
  ```

- Lama hero tertahan (`PIN_LVH`) dan seberapa jauh kalkulator naik menutupi hero (`OVERLAP_LVH`) diatur di `src/components/hero/CalcHero3D.jsx`.
- Bila browser tidak mendukung WebGL, hero menampilkan gambar ember biasa dan kalkulator tetap berfungsi.

## Struktur

```
src/
  App.jsx                    halaman: header, hero 3D, kalkulator, footer
  config.js                  data produk
  styles/index.css           Tailwind: warna merek, font, breakpoint, animasi (@theme)
  three/                     adegan three.js, kontrol pose/seret, hook panggung, alamat model
  components/hero/           hero, hero 3D dengan timeline scroll, scroll halus Lenis
  components/three/          lapisan canvas, poster, tombol buka tutup
  components/calculator/     formulir, popup hitung luas, kartu ringkasan, bar ponsel, header/footer
  components/ui/             tombol, ikon, logo
  lib/                       rumus, format angka, laporan PDF/PNG, unduh file, localStorage
  context/                   state kalkulator, notifikasi, gulir
  assets/                    font, gambar ember, model 3D
```

## Catatan

- Draf isian dan riwayat disimpan di perangkat pengunjung (localStorage), tidak dikirim ke server.
- Kode yang memeriksa `window.claude` di `src/lib/files.js` hanya dipakai saat halaman dibuka sebagai pratinjau di Claude; di hosting sendiri bagian itu dilewati.
- Hasil kalkulator bersifat estimasi.
