import { motion } from 'framer-motion';
import { Check, ShoppingBag, Sparkles } from 'lucide-react';
import { SPECIAL_OFFER } from '../data/menuData';
import SafeImage from './SafeImage';
import './SpecialOffer.css';

export default function SpecialOffer({ onOrderCombo }) {
  return (
    <section className="section section-dark offer" aria-labelledby="offer-heading">
      <div className="container offer__grid">
        <motion.div
          className="offer__content"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="offer__eyebrow">
            <Sparkles size={14} />
            <span>{SPECIAL_OFFER.eyebrow}</span>
          </span>

          <h2 id="offer-heading" className="offer__heading">
            {SPECIAL_OFFER.heading}
          </h2>

          <h3 className="offer__combo-title">{SPECIAL_OFFER.title}</h3>

          <p className="offer__desc">{SPECIAL_OFFER.description}</p>

          <ul className="offer__includes">
            {SPECIAL_OFFER.includes.map((line) => (
              <li key={line}>
                <span className="offer__check" aria-hidden="true">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="offer__actions">
            <div className="offer__pricing">
              <div className="offer__price-row">
                <span className="offer__price-now">₹{SPECIAL_OFFER.offerPrice}</span>
                <span className="offer__price-was">₹{SPECIAL_OFFER.originalPrice}</span>
              </div>
              <span className="offer__savings">Save ₹{SPECIAL_OFFER.savings} today</span>
            </div>

            <button
              type="button"
              className="btn btn-accent"
              onClick={() => onOrderCombo(SPECIAL_OFFER.cartItem)}
            >
              <ShoppingBag size={17} />
              <span>Order Now</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          className="offer__visual"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="offer__frame">
            <SafeImage
              src={SPECIAL_OFFER.image}
              alt="Fresh latte coffee paired with warm café sandwich and bites"
              className="offer__img"
            />
            <div className="offer__stamp">
              <span className="offer__stamp-top">Combo Deal</span>
              <strong className="offer__stamp-price">₹{SPECIAL_OFFER.offerPrice}</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
