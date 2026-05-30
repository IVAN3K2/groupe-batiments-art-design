import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaWhatsapp } from 'react-icons/fa';
import AnimateOnScroll from '../ui/AnimateOnScroll';
import { WHATSAPP_LINK } from '../../config/site';
import './CTASection.css';

export default function CTASection({
  title,
  text,
  variant = 'dark',
  showQuote = true,
  namespace = 'home',
  titleKey = 'ctaMid.title',
  textKey = 'ctaMid.text',
}) {
  const { t } = useTranslation([namespace, 'common']);
  const resolvedTitle = title ?? t(`${namespace}:${titleKey}`);
  const resolvedText = text ?? t(`${namespace}:${textKey}`);

  return (
    <section className={`cta-section cta-section--${variant} section`}>
      <div className="container">
        <AnimateOnScroll className="cta-section__inner">
          <div className="cta-section__content">
            <h2 className="cta-section__title display-title display-title--md">
              {resolvedTitle}
            </h2>
            <p className="cta-section__text">{resolvedText}</p>
          </div>
          <div className="cta-section__actions">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <FaWhatsapp aria-hidden="true" />
              {t('common:cta.whatsapp')}
            </a>
            {showQuote && (
              <Link to="/contact" className={`btn ${variant === 'dark' ? 'btn--gold' : 'btn--primary'}`}>
                {t('common:cta.quote')}
              </Link>
            )}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
