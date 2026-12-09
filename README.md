# Layar Klasik — Nonton Film Klasik Gratis & Legal

Website statis berbahasa Indonesia untuk menonton film klasik **domain publik**,
di-streaming langsung dari [Internet Archive](https://archive.org/) lewat embed
resmi mereka (`https://archive.org/embed/<identifier>`). Situs ini tidak meng-host
file film apa pun — semua video dan poster dimuat dari archive.org.

## Film yang tersedia (10 judul, terverifikasi 9 Des 2026)

| Film | Tahun | Genre | Durasi | Identifier archive.org |
|---|---|---|---|---|
| Night of the Living Dead | 1968 | Horor | 1j 36mnt | `night-of-the-living-dead-1968_202110` |
| Nosferatu | 1922 | Horor | 1j 19mnt | `nosferatu-1922_202504` |
| Metropolis | 1927 | Fiksi Ilmiah | 2j 25mnt | `metropolis-1927-4-k-u-rnemls-bwry` |
| The General | 1926 | Komedi | 1j 15mnt | `TheGeneral` |
| Sherlock Jr. | 1924 | Komedi | 45 mnt | `sherlock-jr_202506` |
| A Trip to the Moon | 1902 | Fiksi Ilmiah | 11 mnt | `ATripToTheMoon20Fps` |
| Battleship Potemkin | 1925 | Drama | 1j 12mnt | `battleship-potemkin-1925_202510` |
| Carnival of Souls | 1962 | Horor | 1j 23mnt | `CarnivalOfSouls_823` |
| His Girl Friday | 1940 | Komedi | 1j 31mnt | `his-girl-friday-1940_202404` |
| The Cabinet of Dr. Caligari | 1920 | Horor | 1j 17mnt | `the-cabinet-of-dr-caligari-1920` |

Verifikasi: tiap identifier dicek lewat metadata API archive.org — item ada,
punya file video MP4 (plus turunan streaming `.ia.mp4` / `512Kb`) dan thumbnail
`__ia_thumb.jpg`. Catatan: identifier lama `night_of_the_living_dead`,
`TheKid`, dan `SherlockJr` ternyata gelap/tidak bisa diakses publik, jadi diganti
dengan salinan lain yang terverifikasi di atas. `GirlFriday` ternyata film lain
(The Saint's Girl Friday, 1953), jadi dipakai `his-girl-friday-1940_202404`.
Plan 9 from Outer Space tidak dimasukkan — satu-satunya salinan lengkap yang
ditemukan berdurasi 122 menit, tidak cocok dengan durasi film aslinya (79 mnt).

## Struktur file

- `index.html` — beranda: filter genre, kotak pencarian, grid kartu film
- `watch.html` — halaman nonton (`watch.html?film=<identifier>`), iframe embed archive.org
- `films.js` — data film (judul, tahun, genre, durasi, sinopsis, identifier)
- `styles.css` — tema bioskop gelap, responsif
- `server.js` — server statis Node.js (hanya modul bawaan, tanpa dependensi)
- `package.json` — `npm start` menjalankan `node server.js`

## Menjalankan lokal

```bash
node server.js
# buka http://localhost:3000
```

## Deploy ke Altare (akun potatokrip, paket Always Free)

### Opsi A — dari GitHub (disarankan)
1. Buat repo GitHub baru, push semua file folder ini ke repo itu.
2. Di console Altare (https://console.altare.gg/apps) klik **Create app** →
   **GitHub repository** → hubungkan repo tersebut.
3. Altare mendeteksi Node.js; pastikan **Start command** = `node server.js`
   (atau `npm start`) dan port mengikuti `process.env.PORT`.
4. Deploy — aplikasi mendapat alamat `https://<nama-app>.go.altare.global`.

### Opsi B — lewat CLI `altr`
1. Install CLI: `curl -fsSL https://altare.gg/install.sh | sh`, lalu `altr login`.
2. Dari folder ini jalankan `altr` untuk membuat dan men-deploy aplikasi
   (lihat `altr --help` / `altr apps --help`).

## Menghasilkan uang — Google AdSense

Slot iklan sudah disiapkan sebagai placeholder kosong di `index.html` dan
`watch.html` (atribut `data-ad-slot`):

| Slot | Lokasi | Ukuran |
|---|---|---|
| `header-leaderboard` | Atas halaman (semua halaman) | 728×90 |
| `midpage-banner` | Tengah beranda | 970×90 |
| `below-player` | Di bawah pemutar (halaman nonton) | 336×280 |
| `footer-banner` | Footer (semua halaman) | 970×90 |

Langkahnya:
1. Daftar [Google AdSense](https://adsense.google.com/) dan tambahkan situs ini
   (situs harus sudah live di Altare dan punya konten — AdSense meninjau situs
   sebelum menyetujui).
2. Setelah disetujui, buat unit iklan di AdSense dan salin kodenya.
3. Di `index.html` / `watch.html`, tempel kode unit iklan ke dalam div slot
   yang sesuai (ganti isi placeholder "Ruang Iklan"), dan hapus komentar
   `<!-- ADSENSE: ... -->` di `<head>` lalu isi Publisher ID (`ca-pub-XXXX`).
4. Deploy ulang.

Catatan jujur: AdSense butuh trafik dan persetujuan Google — penghasilan tidak
instan. Jangan klik iklan sendiri dan jangan minta orang mengklik iklan
(itu melanggar kebijakan AdSense dan bisa membuat akun diblokir).

## Menambah film baru

1. Cari film domain publik di https://archive.org/ (koleksi `feature_films`).
2. Verifikasi identifier lewat `https://archive.org/metadata/<identifier>` —
   pastikan item ada, tidak gelap (`is_dark`), dan punya file MP4.
3. Tambahkan satu objek ke array `FILMS` di `films.js` (judul, tahun, genre,
   durasi menit, sinopsis Bahasa Indonesia, identifier).
4. Poster otomatis dari `https://archive.org/services/img/<identifier>`; kalau
   poster gagal dimuat, kartu menampilkan judul sebagai pengganti.
