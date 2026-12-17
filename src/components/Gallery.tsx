import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY_ITEMS, type GalleryItem } from '../data/menu';
import { FoodVisual } from './FoodVisual';

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <section id="gallery" className="bg-[#1B1B1B] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#FFC247] uppercase">
              Food Gallery
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              FRESH FROM THE GRILL &amp; GRIDDLE
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/65">
            Click any dish to inspect up close—from juicy burgers and sizzling kottu to smoky BBQ chicken and shawarma.
          </p>
        </div>

        {/* Responsive Bento Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`View ${item.title} in gallery`}
              className={`group relative min-h-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#111111] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00] ${
                item.spanClass ?? ''
              }`}
            >
              <FoodVisual
                src={item.image}
                alt={item.imageAlt}
                title={item.title}
                subtitle={item.subtitle}
                variant={item.variant === 'atmosphere' ? 'atmosphere' : undefined}
                className="h-full w-full"
                imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {item.variant === 'photo' && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-200"
                  />
                  <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white/80 opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="absolute right-4 bottom-4 left-4">
                    <h3 className="font-display text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/75">{item.subtitle}</p>
                  </div>
                </>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedItem.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-2xl"
            >
              <div className="aspect-[16/10] w-full bg-[#1B1B1B]">
                <FoodVisual
                  src={selectedItem.image}
                  alt={selectedItem.imageAlt}
                  title={selectedItem.title}
                  subtitle={selectedItem.subtitle}
                  variant={selectedItem.variant === 'atmosphere' ? 'atmosphere' : undefined}
                  className="h-full w-full"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {selectedItem.title}
                  </h3>
                  <p className="text-xs text-white/70">{selectedItem.subtitle}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length
                      )
                    }
                    aria-label="Previous gallery item"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                    }
                    aria-label="Next gallery item"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close gallery preview"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FF6B00] text-white transition-colors hover:bg-[#e55f00]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
