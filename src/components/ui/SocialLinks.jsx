import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../../config/site';
import './SocialLinks.css';

const ICONS = [
  { key: 'facebook', Icon: FaFacebookF, href: SOCIAL_LINKS.facebook, label: 'Facebook' },
  { key: 'instagram', Icon: FaInstagram, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
  { key: 'linkedin', Icon: FaLinkedinIn, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { key: 'whatsapp', Icon: FaWhatsapp, href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp' },
];

export default function SocialLinks({ variant = 'default', size = 'md' }) {
  return (
    <ul className={`social-links social-links--${variant} social-links--${size}`}>
      {ICONS.map((item) => {
        const IconComponent = item.Icon;
        return (
          <li key={item.key}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="social-links__link"
            >
              <IconComponent aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
