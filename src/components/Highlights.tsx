import { Flame, ShoppingBag, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'BIG FLAVOURS',
    description: 'Delicious burgers and flavour-packed meals.',
    icon: Flame,
  },
  {
    index: '02',
    title: 'MADE FOR CRAVINGS',
    description: 'A variety of fast-food favourites.',
    icon: Sparkles,
  },
  {
    index: '03',
    title: 'YOUR FOOD, YOUR WAY',
    description: 'Dine-in and takeaway options.',
    icon: ShoppingBag,
  },
];

export function Highlights() {
  return (
    <section className="bg-[#F8F6F2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-7 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] transition-colors duration-200 group-hover:bg-[#FF6B00] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-widest text-[#111111]/35 tabular-nums">
                    {item.index}
                  </span>
                </div>

                <div className="mt-6">
                  <h2 className="font-display text-lg font-extrabold tracking-tight text-[#111111]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
