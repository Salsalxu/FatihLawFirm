export const FIRM = {
  name: 'Fatih Law Firm',
  tagline: 'Kantor Pengacara & Konsultan Hukum',
  address:
    'Jl. Sidomulyo, Ngadilangkung, Kec. Kepanjen, Kabupaten Malang, Jawa Timur 65163',
  phoneDisplay: '0857-5509-4586',
  phoneRaw: '085755094586',
  waNumber: '6285755094586',
  email: 'rischylawfirm@gmail.com',
  hours: 'Setiap hari, 24 jam',
  mapsLink: 'https://share.google/WEFLDRVrujYaple3C',
  mapsEmbed:
    'https://www.google.com/maps?q=Jl.%20Sidomulyo%2C%20Ngadilangkung%2C%20Kec.%20Kepanjen%2C%20Kabupaten%20Malang%2C%20Jawa%20Timur%2065163&output=embed',
};

export const WA_LINK = `https://wa.me/${FIRM.waNumber}`;

export function waLink(message: string) {
  return `${WA_LINK}?text=${encodeURIComponent(message)}`;
}

export type Service = {
  slug: string;
  title: string;
  summary: string;
  scope: string[];
  icon: 'gavel' | 'scale' | 'users' | 'briefcase' | 'land' | 'handshake';
};

export const SERVICES: Service[] = [
  {
    slug: 'hukum-pidana',
    title: 'Hukum Pidana',
    summary:
      'Pendampingan bagi pihak yang berhadapan dengan proses pidana, sejak tahap penyelidikan hingga persidangan.',
    scope: [
      'Pendampingan saat pemeriksaan di kepolisian',
      'Pendampingan sebagai saksi, korban, atau tersangka',
      'Penyusunan pembelaan dan pembacaan berkas perkara',
      'Pendampingan pada tahap penuntutan dan persidangan',
    ],
    icon: 'gavel',
  },
  {
    slug: 'hukum-perdata',
    title: 'Hukum Perdata',
    summary:
      'Penyelesaian sengketa keperdataan antara perorangan maupun badan hukum, melalui jalur damai maupun pengadilan.',
    scope: [
      'Sengketa perjanjian dan utang piutang',
      'Gugatan wanprestasi dan perbuatan melawan hukum',
      'Perwakilan dalam mediasi dan persidangan perdata',
      'Peninjauan dan penyusunan dokumen perjanjian',
    ],
    icon: 'scale',
  },
  {
    slug: 'hukum-keluarga',
    title: 'Hukum Keluarga',
    summary:
      'Pendampingan perkara keluarga dengan pendekatan yang hati-hati, termasuk perkara perceraian, hak asuh anak, dan waris.',
    scope: [
      'Perceraian dan gugatan perceraian',
      'Hak asuh anak dan hak bertemu',
      'Pembagian harta bersama',
      'Waris, hibah, dan penetapan ahli waris',
    ],
    icon: 'users',
  },
  {
    slug: 'hukum-bisnis',
    title: 'Hukum Bisnis dan Perusahaan',
    summary:
      'Dukungan hukum bagi pelaku usaha, mulai dari penyusunan kontrak hingga pengurusan legalitas usaha.',
    scope: [
      'Peninjauan dan penyusunan kontrak bisnis',
      'Legalitas usaha dan pendirian badan usaha',
      'Perizinan dan kepatuhan dasar',
      'Pendampingan sengketa bisnis',
    ],
    icon: 'briefcase',
  },
  {
    slug: 'sengketa-tanah',
    title: 'Sengketa Tanah dan Properti',
    summary:
      'Penanganan perselisihan atas hak atas tanah, bangunan, dan properti, termasuk pengumpulan alat bukti.',
    scope: [
      'Sengketa batas dan kepemilikan tanah',
      'Sengketa jual beli tanah dan bangunan',
      'Penyusunan somasi dan gugatan',
      'Pendampingan mediasi di kantor pertanahan',
    ],
    icon: 'land',
  },
  {
    slug: 'ketenagakerjaan',
    title: 'Ketenagakerjaan',
    summary:
      'Pendampingan bagi pekerja maupun pemberi kerja dalam perselisihan hubungan kerja.',
    scope: [
      'Perselisihan pemutusan hubungan kerja',
      'Perundingan bipartit dan mediasi',
      'Peninjauan peraturan perusahaan dan kontrak kerja',
      'Hak dan kewajiban pekerja serta pemberi kerja',
    ],
    icon: 'handshake',
  },
];

export const ADVANTAGES = [
  {
    title: 'Pendampingan Profesional',
    text: 'Setiap perkara ditangani secara langsung oleh advokat, dengan langkah kerja yang terencana dan terdokumentasi.',
    icon: 'briefcase',
  },
  {
    title: 'Kerahasiaan Klien Terjaga',
    text: 'Informasi dan dokumen yang Anda sampaikan diperlakukan sebagai rahasia jabatan advokat.',
    icon: 'lock',
  },
  {
    title: 'Penjelasan Hukum yang Mudah Dipahami',
    text: 'Kami menjelaskan posisi hukum, pilihan langkah, dan risikonya dengan bahasa yang jelas sebelum Anda memutuskan.',
    icon: 'message',
  },
  {
    title: 'Biaya yang Transparan',
    text: 'Struktur biaya disampaikan sejak awal dan disepakati tertulis sebelum pendampingan dimulai.',
    icon: 'receipt',
  },
];
