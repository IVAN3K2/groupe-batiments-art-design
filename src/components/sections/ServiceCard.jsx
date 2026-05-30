import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SERVICE_ICONS } from '../../data/services';
import './ServiceCard.css';

export default function ServiceCard({ serviceKey, index = 0, linkToDetail = true }) {
  const { t } = useTranslation('services');
  const Icon = SERVICE_ICONS[serviceKey];

  const content = (
  <>
      <div className="service-card__icon-wrap">
        {Icon && <Icon className="service-card__icon" aria-hidden="true" />}
      </div>
      <h3 className="service-card__title">{t(`items.${serviceKey}.title`)}</h3>
      <p className="service-card__desc">{t(`items.${serviceKey}.description`)}</p>
      <span className="service-card__line" aria-hidden="true" />
    </>
  );

  const className = 'service-card';

  if (linkToDetail) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
      >
        <Link to="/services" className={className}>
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.article
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      {content}
    </motion.article>
  );
}
