import { useEffect, useState } from 'react';
import { Pencil, Phone, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  INITIAL_MENU_ITEMS,
  MENU_CATEGORIES,
  type MenuCategory,
  type MenuItem,
} from '../data/menu';
import { RESTAURANT_INFO } from '../data/restaurant';
import { MenuCard } from './MenuCard';

const STORAGE_KEY = 'aahot_editable_menu_v1';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('ALL');
  const [isEditing, setIsEditing] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [items, setItems] = useState<MenuItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MenuItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return INITIAL_MENU_ITEMS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  const handleUpdateItem = (id: string, patch: Partial<MenuItem>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleResetMenu = () => {
    setItems(INITIAL_MENU_ITEMS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage clear errors
    }
  };

  const filteredItems =
    activeCategory === 'ALL'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-[#F8F6F2] pb-20 pt-4 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Admin Edit Toolbar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#FF6B00] uppercase">
              Menu Preview
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl [text-wrap:balance]">
              EXPLORE OUR MENU
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#4A4A4A]">
              Something delicious for every craving.
            </p>
            <p className="mt-2 text-xs text-[#666666]">
              Menu ideas based on available business information · Displayed as &ldquo;Contact for price&rdquo; until confirmed by AAHOT.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00] ${
                isEditing
                  ? 'border-[#FF6B00] bg-[#FF6B00] text-white'
                  : 'border-[#111111]/15 bg-white text-[#111111] hover:border-[#111111]/35'
              }`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEditing ? 'Done Editing Prices' : 'Edit Menu & Prices'}</span>
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={handleResetMenu}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#111111]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#111111]/5 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-[#111111]/10 bg-white p-1.5 sm:inline-flex"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00] ${
                  isActive
                    ? 'bg-[#111111] text-white shadow-sm'
                    : 'text-[#4A4A4A] hover:bg-[#F8F6F2] hover:text-[#111111]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                isEditing={isEditing}
                onUpdateItem={handleUpdateItem}
                onEnquire={setSelectedItem}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Honest Phone / Dine-In / Takeaway Enquiry Modal (No fake checkout) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1B1B1B] p-6 text-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#FFC247] uppercase">
                    Order Enquiry · {selectedItem.categoryLabel}
                  </p>
                  <h3
                    id="enquiry-modal-title"
                    className="font-display mt-1 text-xl font-extrabold text-white"
                  >
                    {selectedItem.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Close enquiry dialog"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Please call AAHOT directly to confirm today&apos;s availability and pricing for dine-in or takeaway.
              </p>

              <div className="mt-5 space-y-2 rounded-xl border border-white/10 bg-[#111111] p-4 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/60">Listed price</span>
                  <span className="font-semibold text-white tabular-nums">
                    {selectedItem.price || 'Contact for price'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/60">Service options</span>
                  <span className="font-semibold text-white">Dine-in &amp; Takeaway</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/60">Location</span>
                  <span className="text-right font-medium text-white/90">
                    7 Mohideen Masjid Rd, Colombo
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#e55f00]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>CALL {RESTAURANT_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
