import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { FIRM, waLink } from '../lib/content';

const NAV = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/tim-advokat', label: 'Tim Advokat' },
  { to: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-accent/80 bg-ink/95 backdrop-blur'
          : 'border-transparent bg-ink'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20">
        <Link to="/" className="group flex items-center gap-3" aria-label="Fatih Law Firm — Beranda">
          <span className="flex h-10 w-10 items-center justify-center border border-gold/60 bg-accent font-display text-lg font-bold text-gold transition-colors group-hover:bg-gold group-hover:text-goldink">
            F
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold uppercase tracking-wide text-cream sm:text-xl">
              Fatih Law Firm
            </span>
            <span className="hidden text-[11px] uppercase tracking-[0.18em] text-muted sm:block">
              Pengacara &amp; Konsultan Hukum
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-2 font-display text-sm uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'text-gold'
                    : 'text-muted hover:text-cream'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={waLink(
              'Selamat datang di Fatih Law Firm. Saya ingin berkonsultasi mengenai permasalahan hukum.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex items-center gap-2 bg-gold px-4 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-goldink transition-colors hover:bg-cream"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Konsultasi Sekarang
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center border border-accent text-cream transition-colors hover:border-gold hover:text-gold lg:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-accent bg-panel lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `border-b border-accent/60 py-3.5 font-display text-base uppercase tracking-wider last:border-b-0 ${
                    isActive ? 'text-gold' : 'text-cream'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={waLink(
                'Selamat datang di Fatih Law Firm. Saya ingin berkonsultasi mengenai permasalahan hukum.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 bg-gold px-4 py-3 font-display text-sm font-semibold uppercase tracking-wider text-goldink"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Konsultasi via WhatsApp
            </a>
            <p className="mt-4 pb-2 text-center text-xs text-muted">
              {FIRM.hours} · {FIRM.phoneDisplay}
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
