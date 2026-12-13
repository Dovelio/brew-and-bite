import { motion } from 'framer-motion';
import AboutSection from '../components/AboutSection';
import PageHeader from '../components/PageHeader';

export default function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        pageName="About Us"
        eyebrow="Our Story & Craft"
        title="Brewed with Care, Served with Warmth."
        subtitle="Discover the story behind Brew & Bite, our Chikmagalur roasting philosophy, and the four craft pillars we bring to every table."
      />
      <AboutSection />
    </motion.div>
  );
}
