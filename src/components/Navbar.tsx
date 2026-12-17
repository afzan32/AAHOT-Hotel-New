import { useState, useEffect } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/restaurant';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'About Us', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#111111]/95 backdrop-blur-md'
          : 'border-b border-white/5 bg-[#111111]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B00]"
        >
          AAHOT
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-white/85 transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B00]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#FF6B00] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2.5 text-xs font-bold tracking-wide text-white transition-all duration-150 hover:bg-[#e55f00] active:scale-[0.98] whitespace-nowrap shrink-0 lg:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC247]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ORDER / CALL NOW</span>
          </a>

          {/* Mobile Phone Quick Tap */}
          <a
            href={RESTAURANT_INFO.phoneHref}
            aria-label={`Call AAHOT at ${RESTAURANT_INFO.phoneDisplay}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FF6B00] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#e55f00] whitespace-nowrap shrink-0 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC247]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CALL NOW</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/10 bg-[#1B1B1B] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={RESTAURANT_INFO.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#e55f00]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>CALL {RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
