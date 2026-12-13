import { motion } from 'framer-motion';
import GallerySection from '../components/GallerySection';
import PageHeader from '../components/PageHeader';

export default function GalleryPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        pageName="Gallery"
        eyebrow="Atmosphere & Plates"
        title="Moments Inside Brew & Bite"
        subtitle="From slow-poured latte art and toasted sourdough sandwiches to afternoon catch-ups in warm sunlight. Click any frame to preview."
      />
      <GallerySection hideHeader standalone />
    </motion.div>
  );
}
