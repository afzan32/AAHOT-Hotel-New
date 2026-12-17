import { ArrowRight, MapPin, Utensils } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/restaurant';
import { FoodVisual } from './FoodVisual';

export function About() {
  return (
    <section id="about" className="bg-[#111111] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photography Composition Column */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col lg:col-span-6"
          >
            {/* Decorative orange corner accent */}
            <div
              aria-hidden="true"
              className="absolute -top-3 -left-3 h-24 w-24 rounded-tl-3xl border-t-2 border-l-2 border-[#FF6B00]"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 -bottom-3 h-24 w-24 rounded-br-3xl border-r-2 border-b-2 border-[#FFC247]/70"
            />

            <div className="relative grid h-full min-h-[360px] grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B1B]">
                <FoodVisual
                  src="/src/assets/images/kottu_griddle_prep_1797499079068.jpg"
                  alt="Freshly chopped kottu preparation on the sizzling griddle at AAHOT"
                  title="Sizzling Kottu Preparation"
                  className="h-full min-h-[320px] w-full"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-4">
                <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B1B]">
                  <FoodVisual
                    src="/src/assets/images/special_beef_burger_1797499078208.jpg"
                    alt="Loaded AAHOT double burger with melted cheese"
                    title="Special Burger"
                    className="h-full min-h-[150px] w-full"
                  />
                </div>
                <div className="flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B1B]">
                  <FoodVisual
                    src="/src/assets/images/bbq_chicken_chapati_1797499080845.jpg"
                    alt="Smoky BBQ chicken with chapati"
                    title="BBQ Chicken & Chapati"
                    className="h-full min-h-[150px] w-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-[0.16em] text-[#FF6B00] uppercase">
              About Us
            </p>
            <h2 className="font-display mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              GOOD FOOD. GREAT CRAVINGS. <span className="text-[#FFC247]">AAHOT.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
              Welcome to AAHOT, your Colombo food destination for satisfying burgers and flavour-packed meals. Whether you&apos;re stopping by for a quick bite or enjoying a meal with friends, there&apos;s something delicious waiting for you.
            </p>

            {/* Clean factual metadata strip */}
            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-white/10 pt-7 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00]/15 text-[#FF6B00]">
                  <Utensils className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Dine-in &amp; Takeaway
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/65">
                    {RESTAURANT_INFO.priceRange}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFC247]/15 text-[#FFC247]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Colombo 01000
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/65">
                    {RESTAURANT_INFO.fullAddress}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#location"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#e55f00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC247]"
              >
                <span>VISIT US IN COLOMBO</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
