import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/brand';
import './Navbar.css';

export default function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Custom Editorial Brand Mark */}
        <Link
          to="/"
          className="navbar__brand"
          aria-label={`${BRAND.name} Home`}
          onClick={() => setMobileOpen(false)}
        >
          <span className="navbar__emblem" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M11 16h11.5v5.5a5.75 5.75 0 0 1-11.5 0V16Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M22.5 17.5h2.2a2.3 2.3 0 0 1 0 4.6h-2.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M14.5 12c0-1.4 1.2-2 1.2-3.4M18.8 12c0-1.4 1.2-2 1.2-3.4"
                stroke="#D96B27"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__wordmark">{BRAND.name}</span>
            <span className="navbar__sub">{BRAND.est}</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__order-btn"
            onClick={onOpenCart}
            aria-label={`Order Now, ${cartCount} items in bag`}
          >
            <ShoppingBag size={17} strokeWidth={2} />
            <span>Order Now</span>
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="navbar__badge"
              >
                {cartCount}
              </motion.span>
            )}
          </button>

          <button
            type="button"
            className="navbar__hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key={location.pathname}
            className="navbar__mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              className="navbar__mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="navbar__mobile-top">
                <span className="navbar__wordmark">{BRAND.name}</span>
                <button
                  type="button"
                  className="navbar__mobile-close"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="navbar__mobile-links">
                {NAV_LINKS.map((link, idx) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx + 0.08 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      className={({ isActive }) =>
                        `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                      }
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="navbar__mobile-num">0{idx + 1}</span>
                      <span>{link.label}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <div className="navbar__mobile-footer">
                <button
                  type="button"
                  className="btn btn-accent navbar__mobile-cta"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCart();
                  }}
                >
                  <ShoppingBag size={18} />
                  <span>View Order Bag {cartCount > 0 ? `(${cartCount})` : ''}</span>
                </button>
                <p className="navbar__mobile-hours">
                  Open Daily · 8:00 AM – 10:30 PM
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
