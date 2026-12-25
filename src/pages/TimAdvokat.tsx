import { MessageCircle, Scale, UserRound } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { waLink } from '../lib/content';

const PRACTICE = [
  'Hukum pidana',
  'Hukum perdata',
  'Hukum keluarga',
  'Hukum bisnis dan perusahaan',
  'Sengketa tanah dan properti',
  'Ketenagakerjaan',
];

export default function TimAdvokat() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-accent bg-ink">
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Tim Advokat"
              title="Advokat yang Mendampingi Anda"
              description="Setiap perkara ditangani secara langsung oleh advokat, dengan komunikasi yang jelas pada setiap tahap."
            />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              {/* Tempat foto advokat — rasio 3:4 */}
              <div className="corner-frame relative aspect-[3/4] w-full overflow-hidden border border-accent bg-panel">
                <div className="grid-lines absolute inset-0 opacity-70" aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
                  <span className="inline-flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-accent font-display text-2xl font-bold uppercase text-gold">
                    RE
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted">
                    <UserRound className="h-4 w-4 text-gold" aria-hidden="true" />
                    Foto advokat
                  </span>
                  <p className="max-w-[15rem] text-xs leading-relaxed text-muted">
                    Ruang untuk foto Adv. Rischy Eka, S.H., M.H. berukuran 3:4.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="flex h-full flex-col border border-accent bg-panel p-7 sm:p-9">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                  Advokat
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-tight text-cream sm:text-4xl">
                  Adv. Rischy Eka, S.H., M.H.
                </h2>
                <p className="mt-2 font-display text-sm uppercase tracking-widest text-muted">
                  Fatih Law Firm — Kepanjen, Kabupaten Malang
                </p>

                <div className="mt-7 space-y-4 text-base leading-relaxed text-muted">
                  <p>
                    Adv. Rischy Eka, S.H., M.H. adalah advokat pada Fatih Law Firm
                    yang mendampingi klien perorangan maupun perusahaan. Beliau
                    menangani perkara dengan terlebih dahulu memahami kronologi
                    secara utuh, kemudian menjelaskan posisi hukum klien beserta
                    pilihan langkah yang tersedia.
                  </p>
                  <p>
                    Dalam setiap penugasan, beliau menekankan keterbukaan informasi,
                    kerahasiaan klien, dan kesepakatan biaya yang jelas sebelum
                    pendampingan dimulai.
                  </p>
                </div>

                <div className="mt-8">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                    <Scale className="h-4 w-4" aria-hidden="true" />
                    Bidang praktik
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {PRACTICE.map((p) => (
                      <li
                        key={p}
                        className="border border-accent bg-accent px-3 py-1.5 text-xs text-cream"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waLink(
                    'Selamat datang di Fatih Law Firm. Saya ingin berkonsultasi dengan Adv. Rischy Eka, S.H., M.H.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center justify-center gap-2 self-start bg-gold px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-goldink transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Konsultasi via WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted">
              Catatan: Fatih Law Firm tidak memberikan jaminan hasil akhir atas
              suatu perkara. Setiap perkara dinilai berdasarkan fakta, alat bukti,
              dan ketentuan hukum yang berlaku.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
