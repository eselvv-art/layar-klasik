// Daftar film domain publik — diverifikasi lewat Internet Archive (metadata API)
// pada 9 Des 2026. Setiap item punya file video MP4 + thumbnail di archive.org.
// Embed: https://archive.org/embed/<identifier>
// Poster: https://archive.org/services/img/<identifier>
// Semua film di sini berstatus domain publik (public domain).

const FILMS = [
  {
    id: "night-of-the-living-dead-1968_202110",
    title: "Night of the Living Dead",
    year: 1968,
    genre: "Horor",
    durationMin: 96,
    synopsis: "Sekelompok orang terjebak di sebuah rumah pertanian saat orang mati bangkit dari kubur dan menyerang. Film zombie pertama yang mengubah genre horor selamanya."
  },
  {
    id: "nosferatu-1922_202504",
    title: "Nosferatu",
    year: 1922,
    genre: "Horor",
    durationMin: 79,
    synopsis: "Vampir misterius Count Orlok membawa teror ke sebuah kota kecil di Jerman. Film bisu legendaris yang menginspirasi semua film vampir sesudahnya."
  },
  {
    id: "metropolis-1927-4-k-u-rnemls-bwry",
    title: "Metropolis",
    year: 1927,
    genre: "Fiksi Ilmiah",
    durationMin: 145,
    synopsis: "Di kota masa depan yang megah, putra pemilik kota jatuh cinta pada seorang pekerja dan menemukan rahasia kelam di balik kemewahan Metropolis."
  },
  {
    id: "TheGeneral",
    title: "The General",
    year: 1926,
    genre: "Komedi",
    durationMin: 75,
    synopsis: "Seorang masinis kereta berjuang merebut kembali lokomotif kesayangannya yang dicuri mata-mata musuh, dalam komedi aksi Buster Keaton yang legendaris."
  },
  {
    id: "sherlock-jr_202506",
    title: "Sherlock Jr.",
    year: 1924,
    genre: "Komedi",
    durationMin: 45,
    synopsis: "Seorang penjaga bioskop yang bermimpi jadi detektif tiba-tiba masuk ke dalam layar film dan memecahkan misteri dengan cara yang mustahil."
  },
  {
    id: "ATripToTheMoon20Fps",
    title: "A Trip to the Moon",
    year: 1902,
    genre: "Fiksi Ilmiah",
    durationMin: 11,
    synopsis: "Sekelompok ilmuwan meluncur ke bulan dengan roket dan bertemu makhluk aneh di sana. Film fiksi ilmiah pertama dalam sejarah sinema."
  },
  {
    id: "battleship-potemkin-1925_202510",
    title: "Battleship Potemkin",
    year: 1925,
    genre: "Drama",
    durationMin: 72,
    synopsis: "Para pelaut kapal perang Potemkin memberontak melawan perwira kejam mereka, memicu pemberontakan rakyat di pelabuhan Odessa."
  },
  {
    id: "CarnivalOfSouls_823",
    title: "Carnival of Souls",
    year: 1962,
    genre: "Horor",
    durationMin: 83,
    synopsis: "Seorang wanita selamat dari kecelakaan mobil, lalu dihantui penampakan aneh dan tertarik ke sebuah paviliun karnaval yang menyeramkan."
  },
  {
    id: "his-girl-friday-1940_202404",
    title: "His Girl Friday",
    year: 1940,
    genre: "Komedi",
    durationMin: 91,
    synopsis: "Seorang wartawan wanita yang hendak berhenti dan menikah malah terseret kembali ke dunia berita oleh mantan suaminya yang juga bosnya."
  },
  {
    id: "the-cabinet-of-dr-caligari-1920",
    title: "The Cabinet of Dr. Caligari",
    year: 1920,
    genre: "Horor",
    durationMin: 77,
    synopsis: "Seorang dokter pameran mempertontonkan Cesare, manusia tidur yang meramal kematian. Tapi mungkinkah sang dokter sendiri pelakunya?"
  }
];

function posterUrl(film) {
  return "https://archive.org/services/img/" + encodeURIComponent(film.id);
}

function embedUrl(film) {
  return "https://archive.org/embed/" + encodeURIComponent(film.id);
}

function archiveUrl(film) {
  return "https://archive.org/details/" + encodeURIComponent(film.id);
}

function durationLabel(min) {
  if (min < 60) return min + " mnt";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? h + "j " + m + "mnt" : h + "j";
}

function findFilm(id) {
  return FILMS.find(function (f) { return f.id === id; });
}

// Dipakai di browser (window.FILMS) maupun di Node (module.exports).
if (typeof module !== "undefined" && module.exports) {
  module.exports = { FILMS: FILMS, posterUrl: posterUrl, embedUrl: embedUrl, archiveUrl: archiveUrl, durationLabel: durationLabel, findFilm: findFilm };
}
