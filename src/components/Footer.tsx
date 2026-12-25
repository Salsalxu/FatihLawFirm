import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FIRM } from '../lib/content';

export default function Footer() {
  return (
    <footer className="border-t border-accent bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold uppercase tracking-wide text-cream">
            Fatih Law Firm
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gold">
            {FIRM.tagline}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Kantor advokat di Kepanjen, Kabupaten Malang, yang mendampingi klien
            perorangan maupun perusahaan di seluruh Indonesia.
          </p>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-widest text-gold">
            Halaman
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              { to: '/', label: 'Beranda' },
              { to: '/tentang-kami', label: 'Tentang Kami' },
              { to: '/layanan', label: 'Layanan' },
              { to: '/tim-advokat', label: 'Tim Advokat' },
              { to: '/kontak', label: 'Kontak' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-muted transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-widest text-gold">
            Kontak
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{FIRM.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`tel:+${FIRM.waNumber}`} className="transition-colors hover:text-gold">
                {FIRM.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${FIRM.email}`} className="transition-colors hover:text-gold">
                {FIRM.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{FIRM.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accent">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <p className="text-xs leading-relaxed text-muted">
            Informasi pada situs ini bersifat umum dan tidak merupakan nasihat
            hukum atas perkara tertentu. Untuk pandangan atas perkara Anda,
            silakan berkonsultasi langsung dengan advokat kami.
          </p>
          <p className="mt-3 text-xs text-muted">
            © {new Date().getFullYear()} Fatih Law Firm. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
