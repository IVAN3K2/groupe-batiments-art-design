import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HiArrowRight } from 'react-icons/hi';
import './ProjectCard.css';

export default function ProjectCard({ projectId, image, index = 0 }) {
  const { t } = useTranslation('portfolio');
  const category = t(`projects.${projectId}.category`);

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      layout
    >
      <div className="project-card__image-wrap">
        <img
          src={image}
          alt={t(`projects.${projectId}.title`)}
          className="project-card__image"
          loading="lazy"
        />
        <div className="project-card__overlay">
          <span className="project-card__category">{t(`filters.${category}`)}</span>
          <h3 className="project-card__title">{t(`projects.${projectId}.title`)}</h3>
          <p className="project-card__location">{t(`projects.${projectId}.location`)}</p>
          <span className="project-card__arrow" aria-hidden="true">
            <HiArrowRight />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
