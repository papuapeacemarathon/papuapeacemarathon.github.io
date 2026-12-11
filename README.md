#OVERVIEW

Nama Kegiatan: Papua Peace Run 2027

Papua Peace Run 2027 adalah gerakan lari lintas komunitas yang mengajak Papua dan Indonesia untuk mengalami, membangun, dan merayakan perdamaian bersama. Kami mengundang perusahaan, lembaga, usaha lokal, dan individu untuk menjadi mitra dalam gerakan ini.
Dukungan Anda membantu menghadirkan perlombaan yang aman, tertib, terbuka, dan bermakna, sekaligus memperluas pengalaman perdamaian bagi peserta dan masyarakat.
Visi
Menunjukkan Papua kepada Indonesia sebagai pulau yang indah, ramah, beragam, dan damai; tempat di mana perbedaan suku, agama, dan latar belakang tidak harus menjadi alasan perpecahan.
Misi
Menghadirkan ruang perjumpaan nyata melalui olahraga bagi orang dari beragam suku, agama, komunitas, dan latar belakang.
Mengajak peserta berlari, saling mendukung, dan merayakan bersama sebagai satu Papua.
Membuka kesempatan bagi masyarakat, komunitas, organisasi, dan mitra untuk melayani serta membangun relasi lintas perbedaan.
Mengubah stereotip Papua pulau perang menjadi Papua pulau damai.
Mengundang Indonesia untuk melihat dan mengalami Papua yang sebenarnya.
Tentang Papua Peace Run
Papua Peace Run adalah ajakan untuk berlari berdampingan sebagai orang Papua. Terlalu lama pulau kita dibagi-bagi oleh suku, agama, latar belakang, dan perbedaan. Acara ini hadir untuk menantang pola tersebut melalui perjumpaan yang nyata dan positif.
Kebencian tumbuh ketika orang-orang tetap menjadi orang asing satu sama lain. Namun ketika kita berjalan, mendengar, dan berlari berdampingan, orang asing dapat menjadi sahabat, dan persahabatan tidak memberi ruang bagi kebencian. Melalui langkah, semangat, dan perayaan bersama, kita dapat memilih persatuan daripada perpecahan serta membangun Papua yang lebih damai.
Papua Peace Run bukan sekadar lomba dengan tema perdamaian. Perlombaan itu sendiri harus menjadi wadah di mana orang dari berbagai komunitas dapat bekerja bersama, melayani bersama, membangun hubungan, dan mengalami persatuan.
Mengapa Papua dan Mengapa Maraton
Papua Peace Run mengundang Indonesia datang ke Papua bukan hanya untuk berlomba, tetapi untuk mengalami Papua yang sebenarnya: Papua yang indah, ramah, beragam, dan damai. Kami ingin peserta dari seluruh Indonesia bertemu dengan masyarakat lokal, menempuh jalan yang sama, dan melihat Papua melampaui stereotip maupun cerita-cerita konflik.
Maraton penuh mengajak orang keluar dari zona nyaman. Bukan hanya sebagai tantangan fisik, tetapi juga tantangan sosial: untuk melangkah keluar dari batas pergaulan, komunitas, suku, dan agama yang biasa kita kenal.
Jalan yang ditempuh panjang, dan tidak ada yang menyelesaikannya sendirian. Sepanjang perjalanan, pelari saling menyemangati, menerima bantuan saat lelah, dan merayakan garis finis bersama. Inilah Papua yang ingin kami tunjukkan kepada Indonesia: Papua di mana orang asing menjadi sahabat, dan persahabatan membuka ruang bagi perdamaian.
Gambaran Singkat
Tanggal: Sabtu, 20 Maret 2027
Lokasi: Jayapura dan Muara Tami, Papua
Kategori: 5K, 10K, 21K, dan 42K
Target partisipasi: sekitar 1.000 peserta lomba
Target kehadiran: sekitar 1.000 penonton dan pendukung
Finish dan penutup: Vtekya Restaurant; Kampung Perdamaian
Dukungan mitra membantu mengubah pesan perdamaian menjadi pengalaman nyata bagi sekitar 2.000 orang: 1.000 peserta lomba serta 1.000 penonton dan pendukung.
Dampak yang Ingin Dicapai
Menciptakan perjumpaan positif antar-komunitas melalui olahraga.
Melibatkan komunitas lari, sekolah, kampus, kantor, kelompok keagamaan, dan organisasi masyarakat.
Mendorong relawan dari beragam latar belakang untuk melayani dalam satu kegiatan.
Menghadirkan Kampung Perdamaian di Vtekya Restaurant sebagai ruang interaksi, kreativitas, dan perayaan.
Menguatkan narasi Papua sebagai pulau yang beragam, bermartabat, dan damai.
Kampung Perdamaian di Vtekya Restaurant
Setelah perlombaan, Vtekya Restaurant menjadi ruang perjumpaan dan perayaan. Kampung Perdamaian dapat menghadirkan stan mitra dan UMKM lokal, komunitas lari, kegiatan PeaceGen, area foto, musik, serta kesempatan bagi peserta dan penonton untuk saling mengenal.
Di sinilah pesan acara tidak berhenti di garis finis. Peserta, penonton, relawan, organisasi masyarakat, dan mitra dapat bertemu dalam suasana yang positif dan membangun.


# TODOS 
- referensi website: https://biakpacifichalfmarathon.com/ (analisa dan tiru gaya desain paralax, pewarnaan, tata letak, jenis font)
- buatkan landing page khusus untuk "Papua Peace Run 2027" terdiri dari index.html gunakan tailwind css, alpine js, font awesome icons

# STRUKTUR HALAMAN (multi-page, URL tanpa .html)

| URL | Sumber isi |
|---|---|
| `/` | `_src/pages/index.html` (hero, info, kutipan, CTA) |
| `/tentang/` `/tiket/` `/kategori/` `/faq/` `/daftar/` | `_src/pages/<slug>.html` |

- Disembunyikan sementara (sumber tetap ada): `rute`, `dampak`, `kampung`, `lokasi` — hapus `hidden: true` di `PAGES` untuk menampilkan lagi.
- Fitur on/off di `FEATURES` (build.mjs): `floatingCountdown` (hitung mundur mengambang) saat ini `false`.

- `index.html` di akar dan `<slug>/index.html` **dibangkitkan otomatis** — jangan diedit langsung.
- Edit di `_src/` lalu jalankan: `node _src/build.mjs` (tanpa dependensi, cukup Node.js).
- `_src/layout.html` = head, navbar, footer, widget mengambang (dipakai semua halaman).
- `_src/partials/*.html` = potongan yang dipakai ulang lewat `{{> nama}}`.
- Judul, deskripsi SEO, ikon, dan urutan menu tiap halaman diatur di array `PAGES` dalam `_src/build.mjs`.
- Build juga menulis `sitemap.xml` (dan `robots.txt` bila belum ada).
- Pratinjau lokal pakai server statis (mis. VS Code Live Server), karena tautan `tiket/` di `file://` membuka daftar folder.
