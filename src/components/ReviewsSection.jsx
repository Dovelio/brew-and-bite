import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { REVIEWS } from '../data/reviews';
import './ReviewsSection.css';

export default function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (nextIdx, dir) => {
    setDirection(dir);
    setIndex((nextIdx + REVIEWS.length) % REVIEWS.length);
  };

  const current = REVIEWS[index];

  return (
    <section className="section reviews" aria-labelledby="reviews-heading">
      <div className="container">
        <div className="reviews__shell">
          <div className="reviews__intro">
            <span className="eyebrow">Guest Stories</span>
            <h2 id="reviews-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Loved by Daily Coffee Regulars
            </h2>
            <p className="section-subtitle">
              Sample guest impressions reflecting the everyday atmosphere, warm service, and
              favorite pairings at Brew &amp; Bite.
            </p>

            <div className="reviews__controls">
              <button
                type="button"
                className="reviews__arrow"
                onClick={() => goTo(index - 1, -1)}
                aria-label="Previous customer review"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="reviews__arrow"
                onClick={() => goTo(index + 1, 1)}
                aria-label="Next customer review"
              >
                <ChevronRight size={20} />
              </button>
              <span className="reviews__counter">
                0{index + 1} / 0{REVIEWS.length}
              </span>
            </div>
          </div>

          <div className="reviews__carousel-wrap">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 32 : -32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -32 : 32 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="review-card"
              >
                <div className="review-card__top">
                  <span className="review-card__quote-icon" aria-hidden="true">
                    <Quote size={24} />
                  </span>
                  <div className="review-card__stars" aria-label={`${current.rating} out of 5 stars`}>
                    {Array.from({ length: current.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={16}
                        fill="#D96B27"
                        color="#D96B27"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="review-card__quote">“{current.quote}”</blockquote>

                <div className="review-card__footer">
                  <div>
                    <strong className="review-card__name">{current.name}</strong>
                    <span className="review-card__role">{current.role}</span>
                  </div>
                  <span className="review-card__fav">Order: {current.favorite}</span>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="reviews__dots" role="tablist" aria-label="Choose testimonial">
              {REVIEWS.map((rev, i) => (
                <button
                  key={rev.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Review by ${rev.name}`}
                  className={`reviews__dot ${i === index ? 'reviews__dot--active' : ''}`}
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
