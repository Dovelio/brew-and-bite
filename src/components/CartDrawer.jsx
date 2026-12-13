import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import SafeImage from './SafeImage';
import './CartDrawer.css';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const handleClose = useCallback(() => {
    setOrderPlaced(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + taxes;
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cart-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
        >
          <motion.aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Your Café Order Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-drawer__header">
              <div>
                <h2 className="cart-drawer__title">Your Café Bag</h2>
                <p className="cart-drawer__sub">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} selected for pickup or table
                </p>
              </div>
              <button
                type="button"
                className="cart-drawer__close"
                onClick={handleClose}
                aria-label="Close order bag"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cart-drawer__body">
              {orderPlaced ? (
                <motion.div
                  className="cart-drawer__empty"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <span className="cart-drawer__success-icon">
                    <CheckCircle2 size={38} />
                  </span>
                  <h3>Demo Order Confirmed</h3>
                  <p>
                    Thank you! Your café order has been prepared in this interactive preview.
                    Our baristas would have your drinks steaming in 8–10 minutes.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={handleClose}>
                    Continue Browsing
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="cart-drawer__empty">
                  <span className="cart-drawer__empty-icon">
                    <ShoppingBag size={30} strokeWidth={1.6} />
                  </span>
                  <h3>Your bag is empty</h3>
                  <p>
                    Add a freshly pulled cappuccino, crispy burger, or chilled juice from our
                    menu to start your order.
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      handleClose();
                      navigate('/menu');
                    }}
                  >
                    Browse Our Menu
                  </button>
                </div>
              ) : (
                <ul className="cart-drawer__list">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        className="cart-item"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          className="cart-item__img"
                        />
                        <div className="cart-item__info">
                          <div className="cart-item__top">
                            <h4 className="cart-item__name">{item.name}</h4>
                            <button
                              type="button"
                              className="cart-item__remove"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <span className="cart-item__unit">₹{item.price} each</span>
                          <div className="cart-item__bottom">
                            <div className="cart-item__qty">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus size={13} />
                              </button>
                              <span>{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                            <strong className="cart-item__line-total">
                              ₹{item.price * item.qty}
                            </strong>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && !orderPlaced && (
              <div className="cart-drawer__footer">
                <div className="cart-drawer__row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="cart-drawer__row">
                  <span>Café GST (5%)</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="cart-drawer__row cart-drawer__row--total">
                  <span>Total Payable</span>
                  <strong>₹{total}</strong>
                </div>

                <div className="cart-drawer__actions">
                  <button
                    type="button"
                    className="btn btn-accent cart-drawer__checkout"
                    onClick={handlePlaceOrder}
                  >
                    Place Demo Order · ₹{total}
                  </button>
                  <button
                    type="button"
                    className="cart-drawer__clear"
                    onClick={onClearCart}
                  >
                    Clear bag
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
