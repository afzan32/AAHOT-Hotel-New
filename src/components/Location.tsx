import { Compass, MapPin, Navigation, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/restaurant';

export function Location() {
  return (
    <section id="location" className="bg-white py-20 text-[#111111] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact & Address Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-[#F8F6F2] p-8 sm:p-10 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#FF6B00] uppercase">
                Location &amp; Contact
              </p>
              <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl [text-wrap:balance]">
                FIND YOUR WAY TO AAHOT
              </h2>

              <dl className="mt-8 space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
                    <MapPin className="h-5 w-5 text-[#FF6B00]" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#666666] uppercase">
                      Address
                    </dt>
                    <dd className="mt-1 text-base font-bold text-[#111111]">
                      {RESTAURANT_INFO.name}
                    </dd>
                    <dd className="text-sm leading-relaxed text-[#4A4A4A]">
                      {RESTAURANT_INFO.addressLine1}
                      <br />
                      {RESTAURANT_INFO.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
                    <Phone className="h-5 w-5 text-[#FFC247]" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#666666] uppercase">
                      Phone
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="text-lg font-extrabold text-[#111111] transition-colors hover:text-[#FF6B00] tabular-nums"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
                    <Compass className="h-5 w-5 text-[#FF6B00]" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-[#666666] uppercase">
                      Google Maps Plus Code
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[#111111] tabular-nums">
                      {RESTAURANT_INFO.plusCode}
                    </dd>
                    <dd className="mt-1 text-xs text-[#666666]">
                      Services: {RESTAURANT_INFO.services.join(' & ')}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3 pt-6 border-t border-[#111111]/10">
              <a
                href={RESTAURANT_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#e55f00] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>GET DIRECTIONS</span>
              </a>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#262626] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <Phone className="h-4 w-4 text-[#FFC247]" aria-hidden="true" />
                <span>CALL AAHOT</span>
              </a>
            </div>
          </motion.div>

          {/* Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#111111]/10 bg-[#1B1B1B] lg:col-span-7"
          >
            <div className="relative min-h-[360px] flex-1">
              <iframe
                title="AAHOT Colombo Location Map"
                src={RESTAURANT_INFO.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111111] px-6 py-3.5 text-xs text-white/80">
              <span>
                {RESTAURANT_INFO.fullAddress} · Plus Code: {RESTAURANT_INFO.plusCode}
              </span>
              <a
                href={RESTAURANT_INFO.maps.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#FFC247] transition-colors hover:text-[#FF6B00]"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
