/* =========================================================
   Papua Peace Marathon 2027 — logika halaman (Alpine.js)
   Dimuat (defer) sebelum Alpine agar site() sudah tersedia.
   ========================================================= */

function site() {
  return {
    /* ====== Tautan pendaftaran resmi (sama dengan poster & QR code img/qr-daftar.*) ====== */
    // bit.ly diteruskan ke halaman booking resmi; ganti tujuan cukup dari dasbor bit.ly
    registerUrl: 'https://bit.ly/EarlyBirdPPM',
    registerLabel: 'bit.ly/EarlyBirdPPM',

    /* ====== Tiket (sesuai poster) ======
       ticketPhase: 'regular' — kuota Early Bird (100 pendaftar pertama) sudah habis, kini hanya tiket Regular. */
    ticketPhase: 'regular',
    tab: 'regular',
    phases: {
      early:   { label: 'Early Bird',     note: 'Khusus 100 pendaftar pertama' },
      regular: { label: 'Regular Tiket',  note: 'Jang tunggu lama, amankan tiketnya!' },
    },
    tickets: [
      { km: '5K',  cls: 'cat-5k',  cot: '1,5 Jam', early: { normal: '199K', price: '179K' }, regular: { normal: '250K', price: '199K' },
        perks: ['Exclusive Event T-Shirt', 'Finisher Medal', 'Exclusive Participant Bag', 'E-Certificate'] },
      { km: '10K', cls: 'cat-10k', cot: '2,5 Jam', early: { normal: '399K', price: '359K' }, regular: { normal: '449K', price: '399K' },
        perks: ['Exclusive Event T-Shirt', 'Finisher Medal', 'Exclusive Participant Bag', 'E-Certificate'] },
      { km: '21K', cls: 'cat-21k', cot: '4 Jam',   early: { normal: '499K', price: '449K' }, regular: { normal: '550K', price: '499K' },
        perks: ['Exclusive Event T-Shirt', 'Finisher Medal', 'Exclusive Participant Bag', 'Finisher Jersey', 'E-Certificate'] },
      { km: '42K', cls: 'cat-42k', cot: '7 Jam',   early: { normal: '650K', price: '585K' }, regular: { normal: '700K', price: '650K' },
        perks: ['Exclusive Event T-Shirt', 'Finisher Medal', 'Exclusive Participant Bag', 'Finisher Jersey', 'E-Certificate'] },
    ],

    /* ====== Kontak WhatsApp panitia ====== */
    waNumber: '+62 823-5394-4890',
    waUrl: 'https://wa.me/6282353944890',

    socials: [
      { icon: 'fa-instagram',  label: 'Instagram',        href: 'https://www.instagram.com/officialpapuapeacemarathon/' },
      { icon: 'fa-youtube',    label: 'YouTube Channel',  href: 'https://www.youtube.com/@papuapeacemarathon' },
      { icon: 'fa-whatsapp',   label: 'WhatsApp Channel', href: 'https://whatsapp.com/channel/0029VbDzDmp6buMKJ9QRLf1z' },
      { icon: 'fa-tiktok',     label: 'TikTok',           href: 'https://www.tiktok.com/@papuapeacemarathon' },
      { icon: 'fa-facebook-f', label: 'Facebook',         href: 'https://www.facebook.com/p/Papua-Peace-Marathon-61595313266921/' },
    ],

    /* ====== Video di modal yang muncul otomatis saat beranda dibuka ====== */
    videoId: '9wlQATPmbuI',
    videoSound: false,
    videoModal: false,
    videoStartMuted: true,   // dipakai sekali saat iframe dibuat (mengubah src akan memuat ulang video)

    scrolled: false,
    floatTimer: true,
    progress: 0,
    countdown: { days: 0, hours: 0, mins: 0, secs: 0 },

    /* Menu navigasi kini dibangkitkan statis oleh _src/build.mjs (daftar PAGES). */

    misi: [
      { icon: 'fa-people-group', text: 'Menghadirkan ruang perjumpaan nyata melalui olahraga bagi orang dari beragam suku, agama, komunitas, dan latar belakang.' },
      { icon: 'fa-hands-holding-circle', text: 'Mengajak peserta berlari, saling mendukung, dan merayakan bersama sebagai satu Papua.' },
      { icon: 'fa-hand-holding-heart', text: 'Membuka kesempatan bagi masyarakat, komunitas, organisasi, dan mitra untuk melayani serta membangun relasi lintas perbedaan.' },
      { icon: 'fa-dove', text: 'Mengubah stereotip Papua pulau perang menjadi Papua pulau damai, dan mengundang Indonesia mengalami Papua yang sebenarnya.' },
    ],

    stages: [
      { no: '01', title: 'Jantung Jayapura', desc: 'Berangkat saat fajar dari pusat kota — aspal datar, sorak warga, dan langkah pertama ribuan pelari yang bergerak sebagai satu barisan.', tags: ['Garis Start', 'Kota', 'Fajar'] },
      { no: '02', title: 'Teluk Youtefa', desc: 'Menyusuri lengkung jembatan dan garis pantai teluk; angin laut, bukit hijau, dan panorama ikonik Papua di setiap kilometer.', tags: ['Teluk', 'Jembatan', 'Pesisir'] },
      { no: '03', title: 'Muara Tami', desc: 'Lanskap terbuka, kampung-kampung yang menyambut, lalu kembali untuk merayakan garis finis bersama di Kampung Perdamaian.', tags: ['Kampung', 'Garis Finis', 'Perayaan'] },
    ],

    categories: [
      { km: '5K',  cls: 'cat-5k',  cot: '1,5 Jam', tag: 'Lari Jarak Pendek', desc: 'Langkah pertama untuk keluarga, pelajar, dan komunitas yang baru memulai.', points: ['Ramah pemula', 'Rute dalam kota', 'Finisher medal'], start: '06.30' },
      { km: '10K', cls: 'cat-10k', cot: '2,5 Jam', tag: 'Lari Komunitas',    desc: 'Jarak favorit komunitas lari dan kantor untuk berlari berdampingan.', points: ['Pos air tiap 2,5 km', 'Pendamping laju lari', 'Finisher medal'], start: '06.00' },
      { km: '21K', cls: 'cat-21k', cot: '4 Jam',   tag: 'Setengah Maraton',  desc: 'Setengah maraton menyusuri teluk — tantangan serius dengan pemandangan terbaik.', points: ['Cip pencatat waktu', 'Finisher jersey', 'Finisher medal'], start: '05.30' },
      { km: '42K', cls: 'cat-42k', cot: '7 Jam',   tag: 'Maraton Penuh',     desc: 'Maraton penuh: keluar dari zona nyaman fisik dan sosial, hingga Muara Tami.', points: ['Cip pencatat waktu', 'Finisher jersey', 'Paket penamat lengkap'], start: '05.00' },
    ],

    stats: [
      { value: 1000, suffix: '+', label: 'Peserta Lomba', shown: 0 },
      { value: 1000, suffix: '+', label: 'Penonton & Pendukung', shown: 0 },
      { value: 4,    suffix: '',  label: 'Kategori Lomba', shown: 0 },
      { value: 2000, suffix: '+', label: 'Orang Terjangkau', shown: 0 },
    ],

    impacts: [
      { icon: 'fa-handshake', text: 'Menciptakan perjumpaan positif antar-komunitas melalui olahraga.' },
      { icon: 'fa-school',    text: 'Melibatkan komunitas lari, sekolah, kampus, kantor, kelompok keagamaan, dan organisasi masyarakat.' },
      { icon: 'fa-hands-helping', text: 'Mendorong relawan dari beragam latar belakang untuk melayani dalam satu kegiatan.' },
    ],

    rundown: [
      { time: '04.30 WIT', title: 'Area lomba dibuka',     desc: 'Penitipan barang, pemanasan bersama, dan doa lintas iman.' },
      { time: '05.00 WIT', title: 'Pelepasan 42K',         desc: 'Maraton penuh memulai perjalanan menuju Muara Tami.' },
      { time: '05.30–06.30', title: 'Pelepasan 21K · 10K · 5K', desc: 'Gelombang keberangkatan berurutan dari pusat kota Jayapura.' },
      { time: '09.00 WIT', title: 'Kampung Perdamaian',    desc: 'Stan UMKM, musik, PeaceGen, dan ruang perjumpaan di Vtekya Restaurant.' },
      { time: '12.00 WIT', title: 'Seremoni & Penutupan',  desc: 'Penyerahan penghargaan dan perayaan bersama satu Papua.' },
    ],

    titik: [
      { label: 'Garis Start', name: 'Pusat Kota Jayapura',     desc: 'Jl. Raya Abepura, Kota Jayapura, Papua' },
      { label: 'Lintasan',    name: 'Teluk & Jembatan Youtefa', desc: 'Menyusuri garis pantai teluk menuju Muara Tami' },
      { label: 'Garis Finis', name: 'Vtekya Restaurant',       desc: 'Kampung Perdamaian · Area lomba' },
    ],

    penyelenggara: ['Peace Generation', 'Peacemaker Papua', 'Beyond Education Centre'],

    faqs: [
      { q: 'Kapan dan di mana acara berlangsung?', a: 'Sabtu, 20 Maret 2027 di Jayapura dan Muara Tami, Papua. Garis finis dan acara penutup berlangsung di Vtekya Restaurant — Kampung Perdamaian.' },
      { q: 'Bagaimana cara mendaftar?', a: 'Pendaftaran sudah dibuka! Klik tombol Daftar Sekarang, buka bit.ly/EarlyBirdPPM, atau pindai QR code pendaftaran di halaman ini. Pilih kategori, isi data peserta, lalu selesaikan pembayaran.' },
      { q: 'Ke mana saya bisa bertanya?', a: 'Hubungi panitia lewat WhatsApp di +62 823-5394-4890 (wa.me/6282353944890).' },
      { q: 'Berapa harga tiketnya?', a: 'Kuota Early Bird sudah habis. Harga tiket Regular: 5K Rp199K · 10K Rp399K · 21K Rp499K · 42K Rp650K. Kuota terbatas.' },
      { q: 'Apa saja yang didapat peserta?', a: 'Semua kategori mendapat Exclusive Event T-Shirt, Finisher Medal, Exclusive Participant Bag, dan E-Certificate. Kategori 21K dan 42K juga mendapat Finisher Jersey.' },
      { q: 'Berapa batas waktu (Cut-Off Time) tiap kategori?', a: '5K: 1,5 jam · 10K: 2,5 jam · 21K: 4 jam · 42K: 7 jam. Atur waktu, taklukkan jarak!' },
      { q: 'Kategori apa saja yang tersedia?', a: 'Tersedia empat kategori: 5K, 10K, 21K (setengah maraton), dan 42K (maraton penuh), terbuka untuk pelari dari berbagai tingkat kemampuan.' },
      { q: 'Apakah tersedia kesempatan menjadi relawan?', a: 'Ya. Kami mengundang relawan dari beragam suku, agama, dan komunitas untuk melayani bersama — pendaftaran relawan dibuka bersamaan dengan pendaftaran peserta.' },
    ],

    /* ---------------- behaviour ---------------- */
    init() {
      this.tab = this.ticketPhase;
      this.tick();
      setInterval(() => this.tick(), 1000);
      this.onScroll();
      window.addEventListener('scroll', () => this.onScroll(), { passive: true });
      this.observe();
      this.parallax();
      if (document.body.dataset.page === 'index') setTimeout(() => this.openVideo(), 600);
    },

    /* Browser tidak mengizinkan situs memaksa video bersuara sebelum pengunjung berinteraksi.
       1) Uji dulu: bila browser mengizinkan autoplay bersuara, video langsung diputar dengan suara.
       2) Bila tidak, video diputar tanpa suara lalu suara dinyalakan pada sentuhan/klik/tombol pertama. */
    async openVideo() {
      let soundAllowed = false;
      try {
        const probe = new Audio('data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');
        await probe.play();
        probe.pause();
        soundAllowed = true;
      } catch (e) { /* diblokir browser */ }

      this.videoStartMuted = !soundAllowed;
      this.videoSound = soundAllowed;
      this.videoModal = true;
      document.documentElement.style.overflow = 'hidden';

      if (!soundAllowed) {
        const onGesture = () => {
          ['pointerdown', 'touchstart', 'keydown'].forEach(t => window.removeEventListener(t, onGesture, true));
          if (this.videoModal && !this.videoSound) this.unmuteVideo();
        };
        ['pointerdown', 'touchstart', 'keydown'].forEach(t => window.addEventListener(t, onGesture, true));
      }
    },

    // Iframe dibuang (x-if) saat modal ditutup, jadi video ikut berhenti.
    closeVideo() {
      this.videoModal = false;
      document.documentElement.style.overflow = '';
    },

    /* Video diputar otomatis tanpa suara (aturan autoplay browser);
       tombol "Nyalakan suara" mengirim perintah ke pemutar YouTube (butuh enablejsapi=1). */
    unmuteVideo() {
      const frame = this.$refs.trailer;
      if (!frame) return;
      this.videoSound = true;
      const cmd = (func, args = []) =>
        frame.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
      [0, 600, 1500].forEach(ms => setTimeout(() => { cmd('unMute'); cmd('setVolume', [100]); cmd('playVideo'); }, ms));
    },

    tick() {
      const target = new Date('2027-03-20T05:00:00+09:00').getTime();
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000); diff -= d * 86400000;
      const h = Math.floor(diff / 3600000);  diff -= h * 3600000;
      const m = Math.floor(diff / 60000);    diff -= m * 60000;
      this.countdown = { days: d, hours: h, mins: m, secs: Math.floor(diff / 1000) };
    },

    onScroll() {
      const y = window.scrollY;
      this.scrolled = y > 60;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      this.progress = h > 0 ? Math.min(100, (y / h) * 100) : 0;
    },

    observe() {
      // Elemen [data-reveal] di dalam <template x-for> baru dirender Alpine setelah init(),
      // jadi pantau juga node yang ditambahkan belakangan.
      if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('is-in'));
        return;
      }
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      const watch = (root) => {
        if (root.matches?.('[data-reveal]:not(.is-in)')) io.observe(root);
        root.querySelectorAll?.('[data-reveal]:not(.is-in)').forEach(el => io.observe(el));
      };
      watch(document);
      new MutationObserver((muts) => muts.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && watch(n))))
        .observe(document.body, { childList: true, subtree: true });

      const co = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          co.unobserve(e.target);
          this.stats.forEach((s, i) => {
            const dur = 1600, t0 = performance.now();
            const step = (t) => {
              const p = Math.min(1, (t - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              this.stats[i].shown = Math.round(s.value * eased).toLocaleString('id-ID');
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        });
      }, { threshold: 0.3 });
      const statsEl = document.querySelector('#dampak');
      if (statsEl) co.observe(statsEl);
    },

    parallax() {
      const els = [...document.querySelectorAll('[data-parallax]')];
      if (!els.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let ticking = false;
      const run = () => {
        const vh = window.innerHeight;
        els.forEach(el => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const speed = parseFloat(el.dataset.parallax) || 0;
          const offset = (r.top + r.height / 2 - vh / 2) * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
        ticking = false;
      };
      const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      run();
    },
  }
}
