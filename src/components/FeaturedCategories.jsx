import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_CATEGORIES } from '../data/menuData';
import SafeImage from './SafeImage';
import './FeaturedCategories.css';

export default function FeaturedCategories({ onExploreCategory }) {
  return (
    <section className="section section-beige categories" aria-labelledby="categories-heading">
      <div className="container">
        <motion.div
          className="section-header section-header--split"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="eyebrow">Curated Craft</span>
            <h2 id="categories-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Four Ways to Satisfy Every Craving
            </h2>
          </div>
          <p className="section-subtitle">
            Click any category below to jump straight into our freshly prepared selections.
          </p>
        </motion.div>

        <div className="categories__grid">
          {FEATURED_CATEGORIES.map((category, idx) => (
            <motion.button
              key={category.id}
              type="button"
              className="category-card"
              onClick={() => onExploreCategory(category.filterTarget)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="category-card__media">
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  className="category-card__img"
                />
                <span className="category-card__index">{category.number}</span>
              </div>

              <div className="category-card__body">
                <div className="category-card__top">
                  <h3 className="category-card__title">{category.name}</h3>
                  <span className="category-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <p className="category-card__desc">{category.description}</p>
                <span className="category-card__link">Explore category</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
