import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import SocialLinks from '../ui/SocialLinks';
import {
  SITE_NAME,
  WHATSAPP_LINK,
  WHATSAPP_DISPLAY,
  EMAIL,
  ADDRESS,
  NAV_LINKS,
} from '../../config/site';
import { SERVICE_KEYS } from '../../data/services';
import './Footer.css';

export default function Footer() {
  const { t } = useTranslation(['common', 'services']);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-mark">GBAD</span>
            </Link>
            <p className="footer__tagline">{t('common:footer.tagline')}</p>
            <SocialLinks variant="footer" />
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">{t('common:footer.navigation')}</h3>
            <ul>
              {NAV_LINKS.map(({ key, path }) => (
                <li key={key}>
                  <Link to={path}>{t(`common:nav.${key}`)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">{t('common:footer.services')}</h3>
            <ul>
              {SERVICE_KEYS.slice(0, 4).map((key) => (
                <li key={key}>
                  <Link to="/services">{t(`services:items.${key}.title`)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">{t('common:footer.contact')}</h3>
            <ul className="footer__contact">
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`tel:${WHATSAPP_DISPLAY.replace(/\s/g, '')}`}>
                  <FaPhone aria-hidden="true" />
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>
                  <FaEnvelope aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li>
                <span>
                  <FaMapMarkerAlt aria-hidden="true" />
                  {ADDRESS}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} {SITE_NAME}. {t('common:footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}
