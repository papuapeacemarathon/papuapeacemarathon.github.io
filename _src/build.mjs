/* =========================================================
   Papua Peace Marathon 2027 — pembangkit halaman statis (tanpa dependensi)

   Jalankan dari folder proyek:   node _src/build.mjs

   Sumber  : _src/layout.html            (head, navbar, footer, widget mengambang)
             _src/pages/<slug>.html      (isi tiap halaman)
             _src/partials/<nama>.html   (potongan yang dipakai ulang: {{> nama}})
   Keluaran: index.html                  → https://papuapeacemarathon.com/
             <slug>/index.html           → https://papuapeacemarathon.com/<slug>/  (URL tanpa .html)
             sitemap.xml, robots.txt

   Placeholder: {{root}} jalur relatif ke akar situs ("./" atau "../"), {{title}}, {{description}},
   {{url}}, {{slug}}, {{on:<slug>}} (kelas aktif), {{nav-header}}, {{nav-footer}}.
   Blok <!-- @feature nama --> … <!-- @end --> di layout hanya ikut bila FEATURES[nama] bernilai true.
   ========================================================= */
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = dirname(fileURLToPath(import.meta.url));
const OUT = join(SRC, '..');
const SITE = 'https://papuapeacemarathon.com/';
const BRAND = 'Papua Peace Marathon 2027';

/* Fitur yang bisa dinyalakan/dimatikan tanpa menghapus kodenya. */
const FEATURES = {
  floatingCountdown: false,   // widget hitung mundur mengambang (kanan bawah, desktop)
};

/* Urutan array = urutan menu.
   header: tampil di menu navbar desktop · footer: tampil di menu footer.
   hidden: true → halaman disembunyikan (tidak dibangun, keluar dari menu & sitemap; sumber di _src/pages tetap disimpan).
   Untuk menampilkan lagi cukup hapus `hidden: true` lalu jalankan build. */
const ALL_PAGES = [
  { slug: 'index', label: 'Beranda',
    title: `${BRAND} — Satu Hati, Satu Papua`,
    description: 'Papua Peace Marathon 2027 — lari perdamaian lintas komunitas. 5K, 10K, 21K, 42K di Jayapura & Muara Tami, Papua, Sabtu 20 Maret 2027. Info terbaru di Instagram @officialpapuapeacemarathon.' },
  { slug: 'tentang', label: 'Tentang', icon: 'fa-dove', header: true, footer: true,
    lead: 'Visi, misi, dan alasan kami berlari: dari pulau perang menjadi pulau damai. Tonton juga trailer resminya.',
    description: 'Tentang Papua Peace Marathon 2027 — visi, misi, dan trailer resmi gerakan lari lintas komunitas untuk perdamaian di Papua.' },
  { slug: 'tiket', label: 'Tiket', icon: 'fa-ticket', header: true, footer: true,
    lead: 'Harga Early Bird & Regular untuk 5K, 10K, 21K, dan 42K beserta race pack yang kamu dapatkan.',
    description: 'Harga tiket Papua Peace Marathon 2027: Early Bird mulai Rp179K untuk 100 pendaftar pertama. Lihat harga 5K, 10K, 21K, 42K dan isi race pack.' },
  { slug: 'rute', hidden: true, label: 'Rute', icon: 'fa-route', header: true, footer: true,
    lead: 'Satu lintasan, tiga perjumpaan: jantung Jayapura, Teluk Youtefa, hingga Muara Tami.',
    description: 'Pengalaman rute Papua Peace Marathon 2027 — dari pusat kota Jayapura, Teluk & Jembatan Youtefa, hingga Muara Tami.' },
  { slug: 'kategori', label: 'Kategori', icon: 'fa-person-running', header: true, footer: true,
    lead: 'Cut-Off Time, jadwal pelepasan, dan fasilitas untuk setiap kategori lari.',
    description: 'Kategori lomba Papua Peace Marathon 2027 (5K, 10K, 21K, 42K), Cut-Off Time, jadwal pelepasan, dan fasilitas tiap kategori.' },
  { slug: 'dampak', hidden: true, label: 'Dampak', icon: 'fa-hands-holding-circle', footer: true,
    lead: 'Bagaimana pesan perdamaian menjadi pengalaman nyata bagi sekitar 2.000 orang.',
    description: 'Dampak Papua Peace Marathon 2027 — 1.000+ peserta, 1.000+ penonton, dan perjumpaan positif lintas komunitas di Papua.' },
  { slug: 'kampung', hidden: true, label: 'Kampung', icon: 'fa-people-roof', header: true, footer: true,
    lead: 'Setelah garis finis: Kampung Perdamaian di Vtekya Restaurant dan susunan acara hari-H.',
    description: 'Kampung Perdamaian Papua Peace Marathon 2027 di Vtekya Restaurant — stan UMKM, musik, PeaceGen, dan susunan acara hari-H.' },
  { slug: 'lokasi', hidden: true, label: 'Lokasi', icon: 'fa-location-dot', header: true, footer: true,
    lead: 'Titik start, lintasan, dan garis finis di Jayapura & Muara Tami.',
    description: 'Lokasi Papua Peace Marathon 2027 — garis start, lintasan, dan garis finis di Jayapura & Muara Tami, Papua.' },
  { slug: 'faq', label: 'FAQ', icon: 'fa-circle-question', header: true, footer: true,
    lead: 'Jawaban atas pertanyaan yang paling sering ditanyakan peserta.',
    description: 'Pertanyaan umum (FAQ) Papua Peace Marathon 2027 — jadwal, pendaftaran, harga tiket, race pack, COT, dan relawan.' },
  { slug: 'daftar', label: 'Daftar', icon: 'fa-pen-to-square',
    lead: 'Pindai QR code atau klik tautan resmi untuk mendaftar sekarang.',
    description: 'Daftar Papua Peace Marathon 2027 — pindai QR code atau buka bit.ly/EarlyBirdPPM. Early Bird khusus 100 pendaftar pertama.' },
];
const PAGES = ALL_PAGES.filter((p) => !p.hidden);

const read = (p) => readFileSync(join(SRC, p), 'utf8').replace(/\r\n/g, '\n');
const esc = (s) => s.replace(/&(?!amp;|lt;|gt;|quot;)/g, '&amp;').replace(/"/g, '&quot;');
const href = (slug) => (slug === 'index' ? '{{root}}' : `{{root}}${slug}/`);
const layout = read('layout.html');

const navItems = (cur, key) => PAGES.filter((p) => p[key]).map((p) => {
  const on = p.slug === cur;
  return `        <li><a href="${href(p.slug)}" class="link-underline transition hover:text-gold${on ? ' text-gold' : ''}"${on ? ' aria-current="page"' : ''}>${p.label}</a></li>`;
}).join('\n');

const includePartials = (s) => s.replace(/\{\{> ([\w-]+)\}\}/g, (_, n) => read(`partials/${n}.html`));
// Judul utama section pertama menjadi <h1> di halaman detail (tanpa banner judul halaman).
const promoteH1 = (s) => { const a = s.indexOf('<h2'); if (a < 0) return s; const b = s.indexOf('</h2>', a);
  return s.slice(0, a) + '<h1' + s.slice(a + 3, b) + '</h1>' + s.slice(b + 5); };

PAGES.forEach((p, i) => {
  const isHome = p.slug === 'index';
  const root = isHome ? './' : '../';
  let content = includePartials(read(`pages/${p.slug}.html`));
  if (!isHome) content = '<div aria-hidden="true" class="h-24 bg-forest"></div>\n' + promoteH1(content);

  let html = layout
    .replace(/<!-- @feature (\w+) -->\n?([\s\S]*?)<!-- @end -->\n?/g, (_, f, block) => (FEATURES[f] ? block : ''))
    .replace('{{content}}', () => content)
    .replace('{{head-extra}}', isHome ? '<link rel="preload" as="image" href="{{root}}img/logo-light.webp" type="image/webp" fetchpriority="high">\n' : '')
    .replace('{{topbar}}', () => (isHome ? read('partials/topbar.html') : ''))
    .replace('{{nav-header}}', () => navItems(p.slug, 'header'))
    .replace('{{nav-footer}}', () => navItems(p.slug, 'footer'))
    .replaceAll('{{title}}', esc(p.title || `${p.label} — ${BRAND}`))
    .replaceAll('{{description}}', esc(p.description))
    .replaceAll('{{url}}', isHome ? SITE : `${SITE}${p.slug}/`)
    .replaceAll('{{slug}}', p.slug)
    .replace(/\{\{on:([\w-]+)\}\}/g, (_, s) => (s === p.slug ? ' text-gold' : ''))
    .replaceAll('{{root}}', root);

  const left = html.match(/\{\{[^}]*\}\}/);
  if (left) throw new Error(`Placeholder belum terisi di ${p.slug}: ${left[0]}`);

  const dir = isHome ? OUT : join(OUT, p.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
  console.log('✓', isHome ? 'index.html' : `${p.slug}/index.html`);
});

// Hapus keluaran lama halaman yang kini disembunyikan (hanya file hasil build).
for (const p of ALL_PAGES.filter((x) => x.hidden)) {
  const dir = join(OUT, p.slug), file = join(dir, 'index.html');
  if (!existsSync(file)) continue;
  rmSync(file);
  if (!readdirSync(dir).length) rmSync(dir, { recursive: true });
  console.log('✗', p.slug + '/ (disembunyikan)');
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${p.slug === 'index' ? SITE : SITE + p.slug + '/'}</loc><lastmod>${today}</lastmod><priority>${p.slug === 'index' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
if (!existsSync(join(OUT, 'robots.txt')))
  writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nDisallow: /_src/\nDisallow: /backup/\nDisallow: /_reports/\n\nSitemap: ${SITE}sitemap.xml\n`);
console.log('✓ sitemap.xml, robots.txt');
