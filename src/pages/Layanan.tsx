import { Link } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import Reveal from '../components/Reveal';
import IconBox from '../components/IconBox';
import SectionHeading from '../components/SectionHeading';
import { SERVICES, waLink } from '../lib/content';

export default function Layanan() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-accent bg-ink">
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Layanan"
              title="Bidang Hukum yang Kami Tangani"
              description="Setiap bidang ditangani dengan langkah kerja yang jelas. Pilih bidang yang paling sesuai dengan perkara Anda, lalu sampaikan kronologinya kepada kami melalui WhatsApp."
            />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <article
                  id={s.slug}
                  className="flex h-full flex-col border border-accent bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
                >
                  <IconBox name={s.icon} />
                  <h2 className="mt-5 font-display text-xl font-semibold uppercase leading-snug text-cream">
                    {s.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.summary}</p>

                  <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-gold">
                    Lingkup pekerjaan
                  </p>
                  <ul className="mt-3 flex-1 space-y-2.5 text-sm text-muted">
                    {s.scope.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(
                      `Selamat datang di Fatih Law Firm. Saya ingin berkonsultasi mengenai ${s.title}.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 border border-gold/60 px-4 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-goldink"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Konsultasi Bidang Ini
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 border border-accent bg-panel p-7 sm:p-8">
              <h2 className="font-display text-2xl font-semibold uppercase text-cream">
                Perkara Anda belum tercantum di atas?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                Sampaikan kronologi permasalahan Anda melalui WhatsApp. Kami akan
                menjelaskan apakah perkara tersebut dapat kami tangani dan langkah
                apa yang dapat ditempuh.
              </p>
              <Link
                to="/kontak"
                className="mt-6 inline-flex items-center gap-2 bg-gold px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-goldink transition-colors hover:bg-cream"
              >
                Isi Formulir Konsultasi
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
