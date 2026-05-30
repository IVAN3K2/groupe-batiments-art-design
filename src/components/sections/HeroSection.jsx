import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import heroImage from '../../assets/images/IMG-20250811-WA0007A.jpg';
import { WHATSAPP_LINK } from '../../config/site';
import './HeroSection.css';

export default function HeroSection() {
  const { t } = useTranslation(['home', 'common']);

  return (
    <section className="hero">
      <div className="hero__bg">
        <img src={heroImage} alt="" className="hero__image" loading="eager" />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <motion.span
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {t('hero.subtitle')}
        </motion.span>

        <motion.h1
          className="hero__title display-title display-title--xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          {t('hero.title')}
          <br />
          <span className="text-gold">{t('hero.titleAccent')}</span>
        </motion.h1>

        <motion.p
          className="hero__description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {t('hero.description')}
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <FaWhatsapp aria-hidden="true" />
            {t('common:cta.whatsapp')}
          </a>
          <Link to="/portfolio" className="btn btn--outline-light">
            {t('common:cta.discover')}
          </Link>
          <Link to="/contact" className="btn btn--gold hero__btn-quote">
            {t('common:cta.quote')}
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-hidden="true"
      >
        <span className="hero__scroll-line" />
      </motion.div>
    </section>
  );
}
