import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import SafeImage from './SafeImage';
import './MenuSection.css';

export default function MenuSection({
  hideHeader = false,
  activeCategory,
  onSelectCategory,
  cartMap,
  onAddToCart,
  onUpdateQty,
}) {
  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="section menu" aria-labelledby={hideHeader ? undefined : 'menu-heading'}>
      <div className="container">
        {!hideHeader && (
          <motion.div
            className="section-header section-header--split"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <span className="eyebrow">Freshly Prepared Menu</span>
              <h2 id="menu-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
                Crafted to Order, Served Warm
              </h2>
            </div>
            <p className="section-subtitle">
              Browse our full house menu from single-origin espresso pours and spiced chai to
              crisp burgers, cold-pressed juices, and evening café bites.
            </p>
          </motion.div>
        )}

        {/* Category Filter Tabs */}
        <div className={`menu__controls ${hideHeader ? 'menu__controls--flush' : ''}`}>
          <div className="menu__tabs" role="tablist" aria-label="Menu categories">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`menu__tab ${isActive ? 'menu__tab--active' : ''}`}
                  onClick={() => onSelectCategory(category)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="menu-tab-pill"
                      className="menu__tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="menu__tab-label">{category}</span>
                </button>
              );
            })}
          </div>

          <span className="menu__count">
            Showing <strong>{filteredItems.length}</strong>{' '}
            {filteredItems.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {/* Product Grid */}
        <motion.div layout className="menu__grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const qtyInCart = cartMap[item.id] || 0;

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.03, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="menu-card"
                >
                  <div className="menu-card__media">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="menu-card__img"
                    />
                    {item.badge && (
                      <span className="menu-card__badge">{item.badge}</span>
                    )}
                  </div>

                  <div className="menu-card__body">
                    <div className="menu-card__meta-row">
                      <span className="menu-card__category">{item.category}</span>
                      <span className="menu-card__price">₹{item.price}</span>
                    </div>

                    <h3 className="menu-card__title">{item.name}</h3>
                    <p className="menu-card__desc">{item.description}</p>

                    <div className="menu-card__footer">
                      {qtyInCart === 0 ? (
                        <button
                          type="button"
                          className="menu-card__add-btn"
                          onClick={() => onAddToCart(item)}
                        >
                          <ShoppingBag size={15} strokeWidth={2.1} />
                          <span>Add to Cart</span>
                        </button>
                      ) : (
                        <div className="menu-card__stepper" aria-label={`Quantity for ${item.name}`}>
                          <button
                            type="button"
                            className="menu-card__step-btn"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="menu-card__step-val">{qtyInCart} in bag</span>
                          <button
                            type="button"
                            className="menu-card__step-btn"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
