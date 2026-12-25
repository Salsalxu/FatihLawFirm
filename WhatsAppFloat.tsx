import { MessageCircle } from 'lucide-react';
import { waLink } from '../lib/content';

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink(
        'Selamat datang di Fatih Law Firm. Saya ingin berkonsultasi mengenai permasalahan hukum.',
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi via WhatsApp"
      className="group fixed bottom-5 right-4 z-50 inline-flex items-center gap-3 sm:bottom-7 sm:right-6"
    >
      <span className="pointer-events-none hidden translate-x-2 whitespace-nowrap border border-gold/40 bg-panel px-3 py-2 text-xs font-medium text-cream opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Konsultasi via WhatsApp
      </span>
      <span className="wa-pulse inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold text-goldink transition-transform duration-300 group-hover:scale-105">
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </span>
    </a>
  );
}
