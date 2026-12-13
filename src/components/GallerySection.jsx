import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/menuData';
import SafeImage from './SafeImage';
import './GallerySection.css';

export default function GallerySection({ hideHeader = false, standalone = false }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section
      id="gallery"
      className={`section ${standalone ? '' : 'section-beige'} gallery`}
      aria-labelledby={hideHeader ? undefined : 'gallery-heading'}
    >
      <div className="container">
        {!hideHeader && (
          <motion.div
            className="section-header section-header--split"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <div>
              <span className="eyebrow">Atmosphere &amp; Plates</span>
              <h2 id="gallery-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
                Moments Inside Brew &amp; Bite
              </h2>
            </div>
            <p className="section-subtitle">
              From slow-poured latte art and toasted sourdough sandwiches to afternoon catch-ups
              in warm sunlight. Click any frame to preview.
            </p>
          </motion.div>
        )}

        <div className={`gallery__mosaic ${hideHeader ? 'gallery__mosaic--flush' : ''}`}>
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              className={`gallery__card gallery__card--${item.span}`}
              onClick={() => setSelectedPhoto(item)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              aria-label={`View ${item.title}`}
            >
              <SafeImage src={item.image} alt={item.title} className="gallery__img" />
              <div className="gallery__overlay">
                <div>
                  <span className="gallery__cat">{item.category}</span>
                  <h3 className="gallery__caption">{item.title}</h3>
                </div>
                <span className="gallery__zoom" aria-hidden="true">
                  <Maximize2 size={16} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="gallery__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
          >
            <motion.div
              className="gallery__lightbox-box"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gallery__lightbox-close"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close image preview"
              >
                <X size={20} />
              </button>
              <SafeImage
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                className="gallery__lightbox-img"
              />
              <div className="gallery__lightbox-meta">
                <span>{selectedPhoto.category}</span>
                <h3>{selectedPhoto.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
