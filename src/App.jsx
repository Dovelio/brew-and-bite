import { useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const navigate = useNavigate();

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const cartMap = useMemo(() => {
    const map = {};
    for (const item of cartItems) {
      map[item.id] = item.qty;
    }
    return map;
  }, [cartItems]);

  const showToast = (message) => {
    setToastMsg(message);
    window.clearTimeout(window.__brewToastTimer);
    window.__brewToastTimer = window.setTimeout(() => {
      setToastMsg('');
    }, 2400);
  };

  const handleAddToCart = (product, openDrawer = false) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    if (openDrawer) {
      setCartOpen(true);
    } else {
      showToast(`Added ${product.name} to your bag`);
    }
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleSelectMenuCategory = (category) => {
    setActiveCategory(category);
    if (category === 'All') {
      navigate('/menu');
    } else {
      navigate(`/menu?category=${encodeURIComponent(category)}`);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <ScrollToTop />
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage onOrderCombo={(combo) => handleAddToCart(combo, true)} />
              }
            />
            <Route
              path="/menu"
              element={
                <MenuPage
                  activeCategory={activeCategory}
                  onSelectCategory={setActiveCategory}
                  cartMap={cartMap}
                  onAddToCart={(item) => handleAddToCart(item, false)}
                  onUpdateQty={handleUpdateQty}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer onSelectMenuCategory={handleSelectMenuCategory} />

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        {/* Subtle Interactive Cart Toast */}
        <AnimatePresence>
          {toastMsg && (
            <motion.button
              type="button"
              className="cart-toast"
              onClick={() => {
                setToastMsg('');
                setCartOpen(true);
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.22 }}
            >
              <ShoppingBag size={16} />
              <span>{toastMsg}</span>
              <span className="cart-toast__action">View Bag</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
