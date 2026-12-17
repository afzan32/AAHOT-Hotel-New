import { MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

function SocialIcon({ id }: { id: 'facebook' | 'instagram' | 'whatsapp' }) {
  if (id === 'facebook') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return <Phone className="h-4 w-4" aria-hidden="true" />;
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-2xl font-extrabold tracking-tight text-white"
            >
              AAHOT
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/65">
              Colombo hamburger and fast-food restaurant serving burgers, chicken fried rice, kottu, BBQ chicken with chapati, and shawarma for dine-in and takeaway.
            </p>

            {/* Editable Social Media Links */}
            <div className="mt-6 flex items-center gap-3">
              {RESTAURANT_INFO.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  title={social.editableNote}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1B1B1B] text-white/80 transition-colors hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00]"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-wider text-white/50 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-[#FF6B00]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Phone */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-wider text-white/50 uppercase">
              Visit or Call
            </h3>
            <div className="mt-4 space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]" aria-hidden="true" />
                <span>
                  {RESTAURANT_INFO.addressLine1} {RESTAURANT_INFO.addressLine2}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FFC247]" aria-hidden="true" />
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-[#FF6B00] tabular-nums"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
              <p className="text-xs text-white/50">
                Plus Code: {RESTAURANT_INFO.plusCode} · {RESTAURANT_INFO.services.join(' & ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} AAHOT. All rights reserved.</p>
          <p>{RESTAURANT_INFO.cityLabel}</p>
        </div>
      </div>
    </footer>
  );
}
