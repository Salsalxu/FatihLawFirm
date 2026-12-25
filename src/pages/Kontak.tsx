import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, ExternalLink } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { FIRM, SERVICES, waLink } from '../lib/content';

type Errors = Partial<Record<'name' | 'phone' | 'service' | 'message', string>>;

export default function Kontak() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Mohon isi nama lengkap Anda.';
    const digits = phone.replace(/[^0-9]/g, '');
    if (digits.length < 9) next.phone = 'Nomor WhatsApp minimal 9 angka, contoh 085755094586.';
    if (!service) next.service = 'Pilih jenis layanan yang Anda butuhkan.';
    if (message.trim().length < 15)
      next.message = 'Ceritakan kronologi singkat, minimal 15 karakter.';
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSent(false);
      return;
    }

    const text = [
      'Selamat datang di Fatih Law Firm. Saya ingin berkonsultasi.',
      '',
      `Nama: ${name.trim()}`,
      `Nomor WhatsApp: ${phone.trim()}`,
      `Jenis layanan: ${service}`,
      '',
      'Ringkasan perkara:',
      message.trim(),
    ].join('\n');

    window.open(waLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  const inputBase =
    'mt-2 w-full border bg-ink px-4 py-3 text-sm text-cream placeholder:text-muted/70 transition-colors focus:border-gold';

  return (
    <>
      <section className="relative overflow-hidden border-b border-accent bg-ink">
        <div className="grid-lines absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <Reveal>
            <SectionHeading
              eyebrow="Kontak"
              title="Hubungi Fatih Law Firm"
              description="Kami tersedia setiap hari selama 24 jam. Sampaikan kronologi perkara Anda dan kami akan menjelaskan langkah yang dapat ditempuh."
            />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-accent bg-ink">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Info kontak + peta */}
          <Reveal>
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  label: 'Alamat kantor',
                  value: FIRM.address,
                },
                {
                  icon: Phone,
                  label: 'Telepon / WhatsApp',
                  value: FIRM.phoneDisplay,
                  href: `tel:+${FIRM.waNumber}`,
                },
                {
                  icon: Mail,
                  label: 'Email',
                  value: FIRM.email,
                  href: `mailto:${FIRM.email}`,
                },
                {
                  icon: Clock,
                  label: 'Jam operasional',
                  value: FIRM.hours,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex gap-4 border border-accent bg-panel p-5"
                  >
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-accent bg-accent text-gold"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-widest text-muted">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-1 block break-words text-sm leading-relaxed text-cream transition-colors hover:text-gold"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-1 break-words text-sm leading-relaxed text-cream">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <div className="corner-frame border border-accent bg-panel p-2">
                <iframe
                  title="Peta lokasi Fatih Law Firm"
                  src={FIRM.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 grayscale-[35%] sm:h-80"
                  allowFullScreen
                />
              </div>
              <a
                href={FIRM.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 border border-gold/60 px-5 py-3 font-display text-sm font-semibold uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-goldink"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Buka di Google Maps
              </a>
            </div>
          </Reveal>

          {/* Formulir konsultasi */}
          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-accent bg-panel p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl font-semibold uppercase text-cream">
                Formulir Konsultasi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Isi data berikut. Setelah dikirim, pesan Anda akan dirangkai
                otomatis dan dibuka di WhatsApp kami.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-cream">
                    Nama lengkap
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`${inputBase} ${
                      errors.name ? 'border-red-400/70' : 'border-accent'
                    }`}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-2 text-xs text-red-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="text-sm font-medium text-cream">
                    Nomor WhatsApp
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 085755094586"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`${inputBase} ${
                      errors.phone ? 'border-red-400/70' : 'border-accent'
                    }`}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-2 text-xs text-red-300">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="service" className="text-sm font-medium text-cream">
                    Jenis layanan
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                    className={`${inputBase} ${
                      errors.service ? 'border-red-400/70' : 'border-accent'
                    }`}
                  >
                    <option value="">Pilih jenis layanan</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Lainnya">Lainnya</option>
                  </select>
                  {errors.service && (
                    <p id="service-error" className="mt-2 text-xs text-red-300">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="text-sm font-medium text-cream">
                    Ringkasan perkara
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan secara singkat kronologi permasalahan hukum Anda, termasuk tanggal dan pihak yang terlibat bila ada."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`${inputBase} resize-y ${
                      errors.message ? 'border-red-400/70' : 'border-accent'
                    }`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-xs text-red-300">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-goldink transition-all duration-300 hover:-translate-y-0.5 hover:bg-cream"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Kirim ke WhatsApp
              </button>

              {sent && (
                <p
                  role="status"
                  className="mt-4 border border-gold/50 bg-accent px-4 py-3 text-sm leading-relaxed text-cream"
                >
                  WhatsApp terbuka di tab baru. Jika tidak terbuka otomatis, izinkan
                  pop-up atau hubungi kami langsung di {FIRM.phoneDisplay}.
                </p>
              )}

              <p className="mt-5 text-xs leading-relaxed text-muted">
                Informasi yang Anda kirimkan melalui formulir ini hanya digunakan
                untuk menanggapi permintaan konsultasi dan diperlakukan sebagai
                rahasia klien.
              </p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
