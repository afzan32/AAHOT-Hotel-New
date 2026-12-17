import { ArrowUpRight, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/restaurant';

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#111111] py-20 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            'linear-gradient(120deg, #111111 0%, #1B1B1B 45%, rgba(255,107,0,0.92) 100%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 rounded-3xl border border-white/15 bg-[#111111]/65 p-8 backdrop-blur-sm sm:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.16em] text-[#FFC247] uppercase">
              Dine-in &amp; Takeaway · Colombo
            </p>
            <h2 className="font-display mt-3 text-3xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
              YOUR NEXT CRAVING STARTS HERE.
            </h2>
            <p className="mt-4 text-base text-white/80 sm:text-lg">
              Good food is just a call away.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-all duration-150 hover:bg-[#e55f00] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC247]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>CALL NOW</span>
            </a>

            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-colors duration-150 hover:bg-white hover:text-[#111111] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>EXPLORE MENU</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
