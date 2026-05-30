import { useTranslation } from 'react-i18next';
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import SEO from '../components/seo/SEO';
import PageHero from '../components/sections/PageHero';
import ContactForm from '../components/sections/ContactForm';
import SocialLinks from '../components/ui/SocialLinks';
import {
  WHATSAPP_LINK,
  WHATSAPP_DISPLAY,
  EMAIL,
  ADDRESS,
} from '../config/site';
import heroImage from '../assets/images/IMG-20250811-WA0011.jpg';
import './Contact.css';

export default function Contact() {
  const { t } = useTranslation('contact');

  return (
    <>
      <SEO title={t('seo.title')} description={t('seo.description')} path="/contact" />
      <PageHero title={t('hero.title')} subtitle={t('hero.subtitle')} image={heroImage} />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2 className="display-title display-title--md contact-info__title">
              {t('formTitle')}
            </h2>
            <p className="contact-info__subtitle">{t('formSubtitle')}</p>

            <ul className="contact-info__list">
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" />
                  <div>
                    <strong>{t('info.phone')}</strong>
                    <span>{WHATSAPP_DISPLAY}</span>
                  </div>
                </a>
              </li>
              <li>
                <a href={`tel:+${WHATSAPP_DISPLAY.replace(/\D/g, '')}`}>
                  <FaPhone aria-hidden="true" />
                  <div>
                    <strong>{t('info.phone')}</strong>
                    <span>{WHATSAPP_DISPLAY}</span>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>
                  <FaEnvelope aria-hidden="true" />
                  <div>
                    <strong>{t('info.email')}</strong>
                    <span>{EMAIL}</span>
                  </div>
                </a>
              </li>
              <li>
                <span className="contact-info__static">
                  <FaMapMarkerAlt aria-hidden="true" />
                  <div>
                    <strong>{t('info.address')}</strong>
                    <span>{ADDRESS}</span>
                  </div>
                </span>
              </li>
              <li>
                <span className="contact-info__static">
                  <FaClock aria-hidden="true" />
                  <div>
                    <strong>{t('info.hours')}</strong>
                    <span>{t('info.hoursValue')}</span>
                  </div>
                </span>
              </li>
            </ul>

            <div className="contact-info__social">
              <SocialLinks />
            </div>
          </div>

          <div className="contact-form-wrap">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
