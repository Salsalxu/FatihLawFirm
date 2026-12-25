import { Link } from 'react-router-dom';
import { Check, Compass, Target } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { FIRM } from '../lib/content';

const MISI = [
  'Memberikan pendampingan hukum yang profesional dan terencana pada setiap tahap perkara.',
  'Menjelaskan posisi hukum, pilihan langkah, dan risikonya dengan bahasa yang mudah dipahami klien.',
  'Menjaga kerahasiaan seluruh informasi dan dokumen yang disampaikan klien.',
  'Menyampaikan struktur biaya secara terbuka dan menyepakatinya tertulis sebelum pendampingan dimulai.',
  'Melayani klien perorangan maupun perusahaan, baik di wilayah Malang maupun di seluruh Indonesia.',
];

const NILAI = [
  {
    title: 'Integritas',
    text: 'Kami menyampaikan keadaan perkara apa adanya, termasuk risiko yang mungkin timbul, dan tidak menjanjikan hasil di luar batas kemampuan.',
  },
  {
    title: 'Kerahasiaan',
    text: 'Setiap informasi yang Anda sampaikan kami perlakukan sebagai rahasia jabatan advokat.',
  },
  {
    title: 'Profesionalisme',
    text: 'Setiap penanganan perkara dikerjakan dengan langkah kerja yang terencana, terdokumentasi, dan dapat dipertanggungjawabkan.',
  },
  {
    title: 'Keterbukaan Biaya',
    text: 'Tidak ada biaya yang muncul tanpa persetujuan Anda. Rincian biaya disampaikan sejak awal.',
  },
];

export default function TentangKami() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-accent bg-ink">
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Tentang Kami"
              title="Kantor Advokat di Kepanjen, Kabupaten Malang"
              description="Fatih Law Firm adalah kantor pengacara dan konsultan hukum yang mendampingi klien perorangan maupun perusahaan di seluruh Indonesia."
            />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-accent bg-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold uppercase text-cream sm:text-3xl">
              Profil Kantor
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Fatih Law Firm berkedudukan di Kepanjen, Kabupaten Malang, Jawa
                Timur, dan menerima penugasan dari klien yang berada di berbagai
                daerah di Indonesia. Kami mendampingi perkara pidana, perdata,
                keluarga, bisnis, sengketa tanah dan properti, serta
                ketenagakerjaan.
              </p>
              <p>
                Pendekatan kami sederhana, yaitu mendengarkan kronologi perkara secara
                utuh, menjelaskan posisi hukum Anda dengan bahasa yang jelas,
                lalu menyusun langkah kerja yang disepakati bersama sebelum
                pendampingan dimulai.
              </p>
              <p>
                Kami tidak menjanjikan hasil akhir suatu perkara. Yang kami
                pastikan adalah proses yang tertib, informasi yang terbuka, dan
                kerahasiaan yang terjaga.
              </p>
            </div>
            <Link
              to="/layanan"
              className="mt-8 inline-flex items-center gap-2 border border-gold/60 px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-goldink"
            >
              Lihat Bidang Layanan
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-accent bg-panel p-7">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                Informasi Kantor
              </p>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  { label: 'Nama kantor', value: FIRM.name },
                  { label: 'Bidang', value: FIRM.tagline },
                  { label: 'Alamat', value: FIRM.address },
                  { label: 'Telepon / WhatsApp', value: FIRM.phoneDisplay },
                  { label: 'Email', value: FIRM.email },
                  { label: 'Jam operasional', value: FIRM.hours },
                ].map((row) => (
                  <div key={row.label} className="border-b border-accent pb-4 last:border-b-0 last:pb-0">
                    <dt className="text-xs uppercase tracking-widest text-muted">
                      {row.label}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-cream">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="border-b border-accent bg-panel/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <Reveal>
            <div className="h-full border border-accent bg-panel p-7 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center border border-accent bg-accent text-gold" aria-hidden="true">
                <Compass className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold uppercase text-cream">
                Visi
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Menjadi kantor hukum yang dipercaya masyarakat karena memberikan
                pendampingan yang profesional, jelas, dan dapat dipertanggungjawabkan
                bagi setiap klien yang kami dampingi.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full border border-accent bg-panel p-7 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center border border-accent bg-accent text-gold" aria-hidden="true">
                <Target className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold uppercase text-cream">
                Misi
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {MISI.map((m) => (
                  <li key={m} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Nilai kerja */}
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Nilai Kerja"
              title="Prinsip yang Kami Pegang"
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {NILAI.map((n, i) => (
              <Reveal key={n.title} delay={i * 80}>
                <div className="h-full border border-accent bg-panel p-6 transition-colors duration-300 hover:border-gold/50">
                  <h3 className="font-display text-lg font-semibold uppercase text-cream">
                    {n.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{n.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
