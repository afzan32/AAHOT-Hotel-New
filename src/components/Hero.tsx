import { ArrowRight, MapPin, Phone, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/restaurant';
import { FoodVisual } from './FoodVisual';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#111111] text-white"
    >
      {/* Subtle warm orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,107,0,0.65) 0%, rgba(255,194,71,0.15) 45%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(255,107,0,0.5) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#FFC247] uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#FF6B00]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.cityLabel}</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-white/75">Dine-in &amp; Takeaway</span>
            </div>

            <h1 className="font-display mt-5 text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.04] font-extrabold tracking-tight text-white [text-wrap:balance]">
              CRAVINGS?
              <br />
              <span className="text-[#FF6B00]">WE&apos;VE GOT YOU.</span>
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              From juicy burgers to flavour-packed kottu, discover delicious food made for every craving.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-all duration-150 hover:bg-[#e55f00] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC247]"
              >
                <span>EXPLORE OUR MENU</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-[#1B1B1B] px-6 py-3.5 text-sm font-bold tracking-wide text-white transition-colors duration-150 hover:border-[#FF6B00] hover:bg-[#242424] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00]"
              >
                <Phone className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                <span>CALL NOW</span>
              </a>
            </div>
          </motion.div>

          {/* Right Food Photography Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col lg:col-span-7"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-white/10 bg-[#1B1B1B] shadow-2xl sm:min-h-[380px] lg:min-h-[440px]">
              <FoodVisual
                src="/src/assets/images/hero_chicken_burger_1797499077344.jpg"
                alt="AAHOT signature crispy chicken burger with melted cheddar cheese, fresh lettuce, tomato, and sauce"
                title="AAHOT Signature Chicken Burger"
                className="h-full w-full"
                imgClassName="object-center"
                priority
              />

              {/* Subtle dark scrim at bottom edge for legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-transparent"
              />

              {/* Floating minimal food graphic accent (top right decorative culinary ring) */}
              <motion.div
                aria-hidden="true"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute top-5 right-5 hidden sm:block"
              >
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <circle
                    cx="28"
                    cy="28"
                    r="26"
                    stroke="#FFC247"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <circle cx="28" cy="28" r="10" stroke="#FF6B00" strokeOpacity="0.7" strokeWidth="1.5" />
                </svg>
              </motion.div>

              {/* Bottom caption inside centerpiece */}
              <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#FFC247] uppercase">
                    Burgers · Kottu · Rice · Shawarma
                  </p>
                  <p className="font-display mt-0.5 text-lg font-bold text-white">
                    7 Mohideen Masjid Road, Colombo 01000
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Business Facts Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-white/55">Google Rating</span>
            <div className="flex items-center gap-2 text-sm font-semibold text-white tabular-nums">
              <Star className="h-4 w-4 fill-[#FFC247] text-[#FFC247]" aria-hidden="true" />
              <span>
                {RESTAURANT_INFO.googleRating.score} / {RESTAURANT_INFO.googleRating.outOf}
              </span>
              <span className="text-white/50">
                ({RESTAURANT_INFO.googleRating.reviewCount} reviews)
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-white/55">Price Range</span>
            <p className="text-sm font-semibold text-white tabular-nums">
              {RESTAURANT_INFO.priceRange}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-white/55">Services</span>
            <p className="text-sm font-semibold text-white">
              {RESTAURANT_INFO.services.join(' & ')}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-white/55">Direct Phone</span>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="text-sm font-semibold text-[#FFC247] transition-colors hover:text-[#FF6B00] tabular-nums"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
