import { Link } from 'react-router-dom';
import { ArrowRight, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';
import IconBox from '../components/IconBox';
import SectionHeading from '../components/SectionHeading';
import { ADVANTAGES, FIRM, SERVICES, waLink } from '../lib/content';

const CONSULT_LINK = waLink(
  'Selamat datang di Fatih Law Firm. Saya ingin berkonsultasi mengenai permasalahan hukum.',
);

export default function Beranda() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-accent bg-ink">
        <div className="grid-lines absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
                <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                MALANG, JAWA TIMUR
              </p>
              <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
                Penanganan Perkara dan{' '}
                <span className="text-gold">Konsultasi Hukum</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Fatih Law Firm mendampingi klien perorangan maupun perusahaan di
                seluruh Indonesia, dengan penjelasan yang jelas, kerahasiaan yang
                terjaga, dan biaya yang disepakati sejak awal.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CONSULT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-goldink transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Konsultasi via WhatsApp
                </a>
                <Link
                  to="/layanan"
                  className="inline-flex items-center justify-center gap-2 border border-gold/60 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-goldink"
                >
                  Lihat Layanan
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <dl className="mt-10 grid gap-4 border-t border-accent pt-6 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">Jam layanan</dt>
                  <dd className="mt-1 font-display text-base uppercase text-cream">
                    {FIRM.hours}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">Telepon / WhatsApp</dt>
                  <dd className="mt-1 font-display text-base uppercase text-cream">
                    {FIRM.phoneDisplay}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-muted">Cakupan klien</dt>
                  <dd className="mt-1 font-display text-base uppercase text-cream">
                    Seluruh Indonesia
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={140}>
              <div className="corner-frame border border-accent bg-panel p-7 sm:p-8">
                <span className="inline-flex items-center gap-2 border border-accent bg-accent px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Kerahasiaan terjaga
                </span>
                <p className="mt-6 font-display text-2xl font-semibold uppercase leading-snug text-cream">
                  Langkah pertama: ceritakan permasalahan Anda
                </p>
                <ul className="mt-6 space-y-4 text-sm text-muted">
                  {[
                    'Kami dengarkan kronologi perkara yang Anda hadapi.',
                    'Kami jelaskan posisi hukum dan pilihan langkah yang tersedia.',
                    'Struktur biaya disampaikan sebelum pendampingan dimulai.',
                  ].map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center border border-gold/40 text-[11px] font-semibold text-gold">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={CONSULT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 border border-gold/60 px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-goldink"
                >
                  Mulai Konsultasi
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Ringkasan layanan */}
      <section className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Bidang Praktik"
              title="Layanan Hukum Kami"
              description="Enam bidang utama yang kami tangani. Pilih bidang yang sesuai untuk melihat rincian lingkup pekerjaannya."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <Link
                  to="/layanan"
                  className="group flex h-full flex-col border border-accent bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
                >
                  <IconBox name={s.icon} />
                  <h3 className="mt-5 font-display text-xl font-semibold uppercase leading-snug text-cream transition-colors group-hover:text-gold">
                    {s.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {s.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
                    Selengkapnya
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="border-b border-accent bg-panel/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Keunggulan Kantor"
              title="Cara Kami Mendampingi"
              description="Empat hal yang kami jaga dalam setiap penanganan perkara klien."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {ADVANTAGES.map((a, i) => (
              <Reveal key={a.title} delay={i * 80}>
                <div className="flex h-full gap-5 border border-accent bg-panel p-6 transition-colors duration-300 hover:border-gold/50">
                  <IconBox name={a.icon} />
                  <div>
                    <h3 className="font-display text-lg font-semibold uppercase leading-snug text-cream">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Penutup */}
      <section className="bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <Reveal>
            <div className="corner-frame border border-accent bg-panel px-6 py-10 text-center sm:px-12 sm:py-14">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                Konsultasi
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-semibold uppercase leading-tight text-cream sm:text-4xl">
                Sampaikan permasalahan hukum Anda kepada kami
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
                Kami membantu Anda memahami pilihan hukum yang tersedia. Konsultasi
                dapat dimulai melalui WhatsApp, setiap hari selama 24 jam.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={CONSULT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-goldink transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Hubungi via WhatsApp
                </a>
                <Link
                  to="/kontak"
                  className="inline-flex items-center justify-center gap-2 border border-gold/60 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-goldink"
                >
                  Lihat Halaman Kontak
                </Link>
              </div>
              <p className="mt-8 inline-flex items-center gap-2 text-xs text-muted">
                <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Setiap perkara ditangani secara langsung oleh advokat
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
