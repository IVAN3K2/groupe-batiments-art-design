import { FaWhatsapp } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { WHATSAPP_LINK } from '../../config/site';
import './WhatsAppButton.css';

export default function WhatsAppButton({ floating = true, className = '' }) {
  const { t } = useTranslation('common');

  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-btn ${floating ? 'whatsapp-btn--floating' : ''} ${className}`}
      aria-label={t('cta.whatsapp')}
    >
      <FaWhatsapp className="whatsapp-btn__icon" aria-hidden="true" />
      {floating && <span className="whatsapp-btn__pulse" aria-hidden="true" />}
    </a>
  );
}
