/* ====== Konfigurasi Tailwind CDN — palet brand Papua Peace Marathon ======
   Warna diambil dari poster resmi pendaftaran (Early Bird, Regular, COT, "Satu Hati Satu Papua").
   Dimuat tepat setelah https://cdn.tailwindcss.com */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        forest:   '#163F31',   // hijau tergelap — dasar
        pine:     '#1C4C3B',   // hijau tua
        jungle:   '#225745',   // hijau latar poster
        emerald2: '#198764',   // hijau brand (pil 21K)
        moss:     '#237C60',
        gold:     '#F8C21C',   // kuning judul poster
        amber2:   '#F2A900',   // emas gelap (ujung gradasi judul)
        wine:     '#942949',   // maroon poster
        wine2:    '#B0335A',
        flame:    '#E8353F',   // merah lencana "Kuota Terbatas" & Jembatan Youtefa
        cream:    '#F6EBD8',   // krem poster
        sand:     '#E6D7B8',
        bark:     '#3A2F21',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { ultra: '0.35em' },
    },
  },
};
