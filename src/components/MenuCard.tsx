import { PhoneCall } from 'lucide-react';
import { motion } from 'framer-motion';
import type { MenuItem } from '../data/menu';
import { FoodVisual } from './FoodVisual';

interface MenuCardProps {
  item: MenuItem;
  isEditing: boolean;
  onUpdateItem: (id: string, patch: Partial<MenuItem>) => void;
  onEnquire: (item: MenuItem) => void;
}

export function MenuCard({
  item,
  isEditing,
  onUpdateItem,
  onEnquire,
}: MenuCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#111111]/10 bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg"
    >
      {/* Food Image (4:3) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B1B1B]">
        <FoodVisual
          src={item.image}
          alt={item.imageAlt}
          title={item.name}
          subtitle={item.categoryLabel}
          variant={item.visualVariant}
          className="h-full w-full"
          imgClassName={`${item.imagePositionClass ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#666666]">
            <span>{item.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Dine-in &amp; Takeaway</span>
          </div>

          {isEditing ? (
            <div className="mt-3 space-y-3">
              <div>
                <label
                  htmlFor={`name-${item.id}`}
                  className="block text-xs font-semibold text-[#111111]/70"
                >
                  Item Name
                </label>
                <input
                  id={`name-${item.id}`}
                  type="text"
                  value={item.name}
                  onChange={(e) => onUpdateItem(item.id, { name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-[#111111]/20 bg-[#F8F6F2] px-3 py-1.5 text-sm font-bold text-[#111111] focus:border-[#FF6B00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`desc-${item.id}`}
                  className="block text-xs font-semibold text-[#111111]/70"
                >
                  Description
                </label>
                <textarea
                  id={`desc-${item.id}`}
                  rows={2}
                  value={item.description}
                  onChange={(e) =>
                    onUpdateItem(item.id, { description: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-[#111111]/20 bg-[#F8F6F2] px-3 py-1.5 text-xs text-[#111111] focus:border-[#FF6B00] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor={`price-${item.id}`}
                  className="block text-xs font-semibold text-[#111111]/70"
                >
                  Price (e.g., LKR 850 or Contact for price)
                </label>
                <input
                  id={`price-${item.id}`}
                  type="text"
                  value={item.price}
                  onChange={(e) =>
                    onUpdateItem(item.id, {
                      price: e.target.value,
                      isPlaceholderPrice:
                        e.target.value.trim().toLowerCase() !== 'contact for price' &&
                        e.target.value.trim().length > 0,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-[#111111]/20 bg-[#F8F6F2] px-3 py-1.5 text-sm font-semibold text-[#111111] tabular-nums focus:border-[#FF6B00] focus:outline-none"
                />
              </div>
            </div>
          ) : (
            <>
              <h3 className="font-display mt-2 text-lg font-extrabold tracking-tight text-[#111111]">
                {item.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                {item.description}
              </p>
            </>
          )}
        </div>

        {/* Footer: Price & Enquiry CTA */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#111111]/10 pt-4">
          <div className="min-w-0">
            <span className="block text-xs text-[#666666]">
              {item.isPlaceholderPrice ? 'Sample / Editable Price' : 'Price'}
            </span>
            <p className="truncate text-sm font-bold text-[#111111] tabular-nums">
              {item.price || 'Contact for price'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onEnquire(item)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#FF6B00] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00]"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Order Enquiry</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
