import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FeaturedCategories from '../components/FeaturedCategories';
import Hero from '../components/Hero';
import ReviewsSection from '../components/ReviewsSection';
import SpecialOffer from '../components/SpecialOffer';

export default function HomePage({ onOrderCombo }) {
  const navigate = useNavigate();

  const handleExploreCategory = (category) => {
    navigate(`/menu?category=${encodeURIComponent(category)}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Hero />
      <FeaturedCategories onExploreCategory={handleExploreCategory} />
      <SpecialOffer onOrderCombo={onOrderCombo} />
      <ReviewsSection />
    </motion.div>
  );
}
