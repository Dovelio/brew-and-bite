import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Coffee } from 'lucide-react';
import { HERO_MEDIA } from '../data/menuData';
import SafeImage from './SafeImage';
import './Hero.css';

export default function Hero() {
  const heroRef = useRef(null);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const insetY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const stampY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section id="home" ref={heroRef} className="hero">
      {/* Subtle Architectural Botanical / Bean Line Art */}
      <div className="hero__ornament" aria-hidden="true">
        <svg viewBox="0 0 220 220" fill="none">
          <circle
            cx="110"
            cy="110"
            r="96"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="110" cy="110" r="68" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      </div>

      <div className="container hero__grid">
        {/* Left Editorial Column */}
        <div className="hero__content">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Specialty Coffee &amp; Food Lounge</span>
          </motion.div>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            Good Food. <em>Great Coffee.</em> Better Moments.
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            From freshly brewed coffee to delicious bites and refreshing juices, discover
            your everyday happy place.
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/menu')}
            >
              <span>Explore Our Menu</span>
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/about')}
            >
              <span>Discover Our Café</span>
              <ArrowDownRight size={17} />
            </button>
          </motion.div>

          <motion.div
            className="hero__meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34 }}
          >
            <div className="hero__meta-item">
              <span className="hero__meta-value">100% Arabica</span>
              <span className="hero__meta-label">Single-origin Chikmagalur roast</span>
            </div>
            <div className="hero__meta-divider" aria-hidden="true" />
            <div className="hero__meta-item">
              <span className="hero__meta-value">Made Fresh</span>
              <span className="hero__meta-label">Juices, burgers &amp; warm puffs</span>
            </div>
            <div className="hero__meta-divider" aria-hidden="true" />
            <div className="hero__meta-item">
              <span className="hero__meta-value">4.9 ★ Rating</span>
              <span className="hero__meta-label">Neighborhood favorite lounge</span>
            </div>
          </motion.div>
        </div>

        {/* Right Editorial Image Composition */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__main-frame">
            <SafeImage
              src={HERO_MEDIA.primary}
              alt="Freshly brewed latte art coffee and breakfast spread at Brew & Bite"
              className="hero__main-img"
              loading="eager"
            />
            <div className="hero__frame-caption">
              <span>Morning Pour · House Espresso Blend</span>
            </div>
          </div>

          <motion.div className="hero__inset-frame" style={{ y: insetY }}>
            <SafeImage
              src={HERO_MEDIA.secondary}
              alt="Handcrafted veggie burger served fresh on a brioche bun"
              className="hero__inset-img"
              loading="eager"
            />
          </motion.div>

          <motion.div
            className="hero__roast-tag"
            style={{ y: stampY }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="hero__roast-icon">
              <Coffee size={18} strokeWidth={1.8} />
            </span>
            <div>
              <strong className="hero__roast-title">Small-Batch Brews</strong>
              <span className="hero__roast-sub">Roasted weekly · Served warm</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
