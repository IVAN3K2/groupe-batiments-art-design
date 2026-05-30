import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './TeamCard.css';

export default function TeamCard({ memberId, image, index = 0 }) {
  const { t } = useTranslation('about');

  return (
    <motion.article
      className="team-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="team-card__image-wrap">
        <img
          src={image}
          alt={t(`team.members.${memberId}.name`)}
          className="team-card__image"
          loading="lazy"
        />
      </div>
      <h3 className="team-card__name">{t(`team.members.${memberId}.name`)}</h3>
      <p className="team-card__role">{t(`team.members.${memberId}.role`)}</p>
    </motion.article>
  );
}
