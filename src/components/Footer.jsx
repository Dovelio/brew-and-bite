import { Link } from 'react-router-dom';
import { BRAND, NAV_LINKS } from '../data/brand';
import { MENU_CATEGORIES } from '../data/menuData';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function SocialIcon({ label }) {
  if (label === 'Instagram') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (label === 'Facebook') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}

export default function Footer({ onSelectMenuCategory }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__wordmark">{BRAND.name}</span>
              <span className="footer__tagline">{BRAND.tagline}</span>
            </Link>
            <p className="footer__desc">{BRAND.description}</p>
            <div className="footer__socials">
              {BRAND.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="footer__social-btn"
                >
                  <SocialIcon label={soc.label} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer__col">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="footer__col">
            <h3 className="footer__heading">Our Menu</h3>
            <ul className="footer__list">
              {MENU_CATEGORIES.filter((cat) => cat !== 'All').map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    className="footer__menu-btn"
                    onClick={() => onSelectMenuCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer__col">
            <h3 className="footer__heading">Visit Us</h3>
            <div className="footer__contact">
              <p>
                {BRAND.address.line1}
                <br />
                {BRAND.address.line2}
              </p>
              <p>
                <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
              </p>
              <p>
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              </p>
              <p className="footer__hours">Daily · 8:00 AM – 10:30 PM</p>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {CURRENT_YEAR} {BRAND.name}. All rights reserved. Crafted as a
            specialty café brand showcase.
          </p>
          <p className="footer__note">Prices in INR · Freshly prepared to order</p>
        </div>
      </div>
    </footer>
  );
}
