import { useState } from 'react';
import { Flame, UtensilsCrossed } from 'lucide-react';
import type { MenuVisualVariant } from '../data/menu';

interface FoodVisualProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  variant?: MenuVisualVariant | 'atmosphere';
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

function CustomCulinaryGraphic({
  variant,
  title,
  subtitle,
}: {
  variant?: MenuVisualVariant | 'atmosphere';
  title: string;
  subtitle?: string;
}) {
  if (variant === 'seafood-rice') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B1B1B] via-[#151515] to-[#111111] p-6 text-center">
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-25 blur-2xl"
          style={{ background: 'radial-gradient(circle, #FF6B00 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 220 140"
          className="mb-3 h-28 w-44 text-[#FFC247]"
          fill="none"
          aria-hidden="true"
        >
          {/* Steam lines */}
          <path
            d="M84 36C80 28 88 22 84 14M110 32C106 24 114 18 110 10M136 36C132 28 140 22 136 14"
            stroke="#FF6B00"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Rice mound */}
          <path
            d="M52 72C52 50 78 38 110 38C142 38 168 50 168 72H52Z"
            fill="#242424"
            stroke="#FFC247"
            strokeWidth="2"
          />
          {/* Garnish & seafood silhouettes */}
          <path
            d="M78 60C84 52 96 52 100 59C95 63 85 64 78 60Z"
            fill="#FF6B00"
          />
          <path
            d="M122 57C128 50 140 52 144 60C136 63 128 62 122 57Z"
            fill="#FF6B00"
          />
          <circle cx="110" cy="54" r="4" fill="#FFC247" />
          <circle cx="96" cy="64" r="2.5" fill="#FFC247" opacity="0.8" />
          <circle cx="126" cy="65" r="2.5" fill="#FFC247" opacity="0.8" />
          {/* Wok Bowl */}
          <path
            d="M42 72H178C174 102 148 116 110 116C72 116 46 102 42 72Z"
            fill="#111111"
            stroke="#F8F6F2"
            strokeOpacity="0.25"
            strokeWidth="2"
          />
          <path
            d="M82 116H138L132 124H88L82 116Z"
            fill="#FF6B00"
          />
        </svg>
        <p className="font-display text-sm font-bold tracking-wide text-white uppercase">
          {title}
        </p>
        {subtitle && (
          <p className="mt-1 text-xs text-white/60">{subtitle}</p>
        )}
      </div>
    );
  }

  if (variant === 'atmosphere') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111111] p-7 text-white">
        <div
          className="pointer-events-none absolute right-0 bottom-0 h-56 w-56 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FF6B00 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-display text-xl font-extrabold tracking-tight text-white">
            AAHOT
          </span>
          <span className="text-xs font-medium tracking-wider text-[#FFC247] uppercase">
            Colombo 01000
          </span>
        </div>

        <div className="relative z-10 my-auto py-4">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00]">
            <Flame className="h-5 w-5" />
          </div>
          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
            Built for Colombo Cravings
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/70">
            Stop by 7 Mohideen Masjid Road for hot burgers off the grill, sizzling kottu, and freshly cooked fast-food favourites.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-4 text-xs text-white/75">
          <span>Dine-in</span>
          <span aria-hidden="true" className="text-[#FF6B00]">·</span>
          <span>Takeaway</span>
          <span aria-hidden="true" className="text-[#FF6B00]">·</span>
          <span className="tabular-nums">WVJ7+35 Colombo</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1B1B1B] to-[#111111] p-6 text-center text-white">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF6B00]/15 text-[#FF6B00]">
        <UtensilsCrossed className="h-6 w-6" />
      </div>
      <p className="font-display text-sm font-bold tracking-wide uppercase">{title}</p>
      {subtitle && <p className="mt-1 text-xs text-white/60">{subtitle}</p>}
    </div>
  );
}

export function FoodVisual({
  src,
  alt,
  title,
  subtitle,
  variant,
  className = '',
  imgClassName = '',
  priority = false,
}: FoodVisualProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <CustomCulinaryGraphic variant={variant} title={title} subtitle={subtitle} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1B1B1B] ${className}`}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#232323] via-[#1B1B1B] to-[#141414]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
