import { motion } from 'framer-motion';
import { Award, Flame, HeartHandshake, Leaf } from 'lucide-react';
import { HERO_MEDIA } from '../data/menuData';
import SafeImage from './SafeImage';
import './AboutSection.css';

const PILLARS = [
  {
    icon: Flame,
    title: 'Freshly Prepared',
    description:
      'Every espresso is pulled, every juice cold-pressed, and every sandwich grilled to order—never pre-made.',
  },
  {
    icon: Leaf,
    title: 'Quality Ingredients',
    description:
      'Single-estate Chikmagalur coffee beans, organic orchard produce, farm dairy, and stone-baked sourdough.',
  },
  {
    icon: Award,
    title: 'Great Taste',
    description:
      'Balanced flavor profiles crafted by passionate baristas and kitchen chefs who care about every plate.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Service',
    description:
      'Unrushed warm hospitality, cozy sunlit tables, reliable Wi-Fi, and a space built for real conversations.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about__split">
          {/* Left Layered Editorial Photography */}
          <motion.div
            className="about__media"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about__img-main-wrap">
              <SafeImage
                src={HERO_MEDIA.storyMain}
                alt="Sunlit interior of Brew & Bite café with warm wooden seating"
                className="about__img-main"
              />
            </div>

            <div className="about__img-sub-wrap">
              <SafeImage
                src={HERO_MEDIA.storyDetail}
                alt="Barista crafting fresh coffee behind the café counter"
                className="about__img-sub"
              />
            </div>

            <div className="about__stat-card">
              <span className="about__stat-num">04+</span>
              <span className="about__stat-label">Years of daily roasting &amp; warm hospitality</span>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            className="about__content"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">Our Story</span>
            <h2 id="about-heading" className="section-title">
              More Than Just a Café.
            </h2>

            <p className="about__lead">
              Every cup has a story, every bite brings happiness. We believe in serving
              freshly prepared food, quality beverages, and memorable moments.
            </p>

            <p className="about__body">
              Born from a shared love for honest coffee and unhurried neighborhood mornings,
              BREW &amp; BITE brings together specialty espresso culture and vibrant Indian
              café comfort. Whether you drop in for a quick morning chai, an afternoon iced
              latte with friends, or warm garlic bread and loaded nachos after work, our
              tables are always ready for you.
            </p>

            <div className="about__highlights">
              <div>
                <strong>18+</strong>
                <span>Crafted Beverages</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Fresh Ingredients</span>
              </div>
              <div>
                <strong>Daily</strong>
                <span>Small-Batch Brews</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Why Choose Us — Clean Editorial 4-Column Hairline Strip */}
        <div className="why-us" aria-labelledby="why-us-heading">
          <motion.div
            className="why-us__header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">Why Choose Us</span>
            <h3 id="why-us-heading" className="why-us__title">
              Crafted Around Freshness &amp; Warmth
            </h3>
          </motion.div>

          <div className="why-us__grid">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  className="why-us__item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="why-us__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h4 className="why-us__item-title">{pillar.title}</h4>
                  <p className="why-us__item-desc">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
