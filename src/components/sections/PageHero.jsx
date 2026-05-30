import { motion } from 'framer-motion';
import './PageHero.css';

export default function PageHero({ title, subtitle, image }) {
  return (
    <section
      className="page-hero"
      style={image ? { '--page-hero-bg': `url(${image})` } : undefined}
    >
      <div className="page-hero__overlay" />
      <div className="container page-hero__content">
        <motion.h1
          className="page-hero__title display-title display-title--lg"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className="page-hero__subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
