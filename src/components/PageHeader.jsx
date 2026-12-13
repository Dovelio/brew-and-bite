import { motion } from 'framer-motion';
import './PageHeader.css';

export default function PageHeader({ eyebrow, title, subtitle, pageName }) {
  return (
    <section className="page-header" aria-label={pageName}>
      <div className="container">
        <motion.div
          className="page-header__inner"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-header__title">{title}</h1>
          {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
