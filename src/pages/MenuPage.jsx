import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import MenuSection from '../components/MenuSection';
import PageHeader from '../components/PageHeader';
import { MENU_CATEGORIES } from '../data/menuData';

export default function MenuPage({
  activeCategory,
  onSelectCategory,
  cartMap,
  onAddToCart,
  onUpdateQty,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  useEffect(() => {
    if (categoryParam && MENU_CATEGORIES.includes(categoryParam)) {
      onSelectCategory(categoryParam);
    } else if (!categoryParam) {
      onSelectCategory('All');
    }
  }, [categoryParam, onSelectCategory]);

  const handleSelectCategory = (category) => {
    onSelectCategory(category);
    if (category === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <PageHeader
        pageName="Our Menu"
        eyebrow="Freshly Prepared Menu"
        title="Crafted to Order, Served Warm"
        subtitle="Browse our complete house menu—from single-origin espresso pours and spiced masala chai to crispy burgers, cold-pressed juices, and evening snacks."
      />
      <MenuSection
        hideHeader
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        cartMap={cartMap}
        onAddToCart={onAddToCart}
        onUpdateQty={onUpdateQty}
      />
    </motion.div>
  );
}
