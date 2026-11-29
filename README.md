# Portofolio - deployment Vercel

Situs HTML, CSS, dan JavaScript dengan build statis Vite. Tidak membutuhkan
database, backend, atau environment variable untuk menampilkan portofolio.

## Persiapan dan pemeriksaan lokal

Gunakan Node.js 22, minimal 22.12. Jalankan dari folder proyek:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run preview
```

Buka alamat lokal yang dicetak terminal. Preview menyajikan hasil produksi dari
`dist`, bukan seluruh folder proyek. Hentikan dengan Ctrl+C.
Untuk mengedit sambil melihat perubahan, gunakan `npm.cmd run dev`.

## Deploy tanpa mengatur dashboard Vercel

Autentikasi akun tetap diperlukan untuk deployment permanen. Pada komputer yang
belum login, jalankan satu kali:

```powershell
npm.cmd run vercel:login
```

Ikuti persetujuan login yang ditampilkan CLI. Ini bukan pengaturan proyek di
dashboard. Jangan menaruh token atau kode pemulihan akun di proyek atau chat.

Setelah login:

```powershell
npm.cmd run deploy
```

Perintah ini menjalankan build lokal terlebih dahulu, lalu mengunggah sumber
yang diizinkan ke Vercel untuk deployment production. Pada deployment pertama,
pilih akun/team yang benar dan gunakan nama proyek `portofolio-maratul-azizah`
(tanpa spasi atau tanda petik). Hubungkan ke proyek lama hanya jika memang
ingin memperbarui situs tersebut.

Framework, instalasi, build, dan output sudah ditentukan di `vercel.json`;
tidak perlu diisi lewat dashboard. Tunggu CLI menampilkan deployment berhasil
dan URL production. Build lokal yang berhasil belum berarti situs sudah online.

Untuk deployment berikutnya, jalankan lagi `npm.cmd run deploy`. Jika tersedia
beberapa team, gunakan `npm.cmd run deploy -- --scope nama-team`.
Vercel CLI diambil melalui `npx`, sehingga memerlukan koneksi internet.

## Berkas publik dan pribadi

- Hanya `dist` yang disajikan kepada pengunjung.
- Vite memproses aset yang dirujuk halaman dan memberi nama hash untuk cache.
  Penyalinan otomatis seluruh folder `public` dinonaktifkan.
- `.vercelignore` menggunakan daftar izin: hanya kode situs, konfigurasi build,
  dan sebelas foto yang diperlukan yang boleh diunggah. Berkas lain, termasuk
  dokumen pemulihan akun di folder aset, tidak disertakan.
- Jika menambah atau mengganti foto, sesuaikan referensi HTML dan daftar izin
  `.vercelignore`, lalu build ulang.
- `.gitignore` juga mengecualikan berkas lokal sensitif. Pengecualian ini tidak
  menghapus berkas yang sudah terlanjur diunggah atau dilacak Git.
- Pindahkan dokumen pemulihan akun ke penyimpanan pribadi di luar proyek.
  Jika pernah dipublikasikan, ganti kode tersebut melalui pengaturan akun.

Font menggunakan Google Fonts dengan font sistem sebagai cadangan.
Navigasi menggunakan anchor pada satu halaman; tidak diperlukan rewrite semua
URL ke halaman utama. URL berkas yang tidak ada tetap harus menghasilkan 404.
