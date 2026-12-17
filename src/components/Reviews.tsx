import { ExternalLink, MessageSquareQuote, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { RESTAURANT_INFO } from '../data/restaurant';
import { CUSTOMER_REVIEW_SUMMARIES } from '../data/reviews';

export function Reviews() {
  const { score, outOf, reviewCount, sourceLabel, profileUrl } =
    RESTAURANT_INFO.googleRating;

  return (
    <section id="reviews" className="bg-[#F8F6F2] py-20 text-[#111111] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Google Rating Block */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#111111]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-[#FF6B00] uppercase">
              Guest Feedback
            </p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl [text-wrap:balance]">
              WHAT OUR CUSTOMERS SAY
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#4A4A4A]">
              Summaries of customer feedback based on supplied business review themes—presented transparently without fabricated quotes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-[#111111]/10 bg-white px-6 py-4 shadow-sm">
            <div>
              <div className="flex items-baseline gap-1 tabular-nums">
                <span className="font-display text-3xl font-extrabold text-[#111111]">
                  {score}
                </span>
                <span className="text-sm font-semibold text-[#666666]">
                  / {outOf}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#666666] tabular-nums">
                {reviewCount} Google reviews · {sourceLabel}
              </p>
            </div>

            <div className="flex items-center gap-1" aria-label={`Rated ${score} out of ${outOf}`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= 4
                      ? 'fill-[#FFC247] text-[#FFC247]'
                      : 'fill-transparent text-[#111111]/20'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Three Supplied Feedback Theme Summaries */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CUSTOMER_REVIEW_SUMMARIES.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-[#111111]/10 bg-white p-7 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#666666]">
                  <span className="font-semibold text-[#FF6B00]">{review.label}</span>
                  <MessageSquareQuote className="h-4 w-4 text-[#111111]/30" aria-hidden="true" />
                </div>

                <h3 className="font-display mt-3 text-base font-bold text-[#111111]">
                  {review.topic}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#3D3D3D]">
                  {review.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#111111]/10 pt-4 text-xs text-[#666666]">
                <span>Mentioned</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#111111]">{review.highlightNote}</span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Read Google Reviews Link */}
        <div className="mt-10 flex justify-center sm:justify-start">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#111111]/20 bg-white px-6 py-3 text-xs font-bold tracking-wider text-[#111111] uppercase transition-colors hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00]"
          >
            <span>READ GOOGLE REVIEWS</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
