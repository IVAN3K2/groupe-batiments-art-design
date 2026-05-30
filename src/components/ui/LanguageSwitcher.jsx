import { useTranslation } from 'react-i18next';
import './LanguageSwitcher.css';

export default function LanguageSwitcher({ variant = 'default' }) {
  const { i18n, t } = useTranslation('common');
  const current = i18n.language?.startsWith('en') ? 'en' : 'fr';

  const switchLang = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className={`lang-switcher lang-switcher--${variant}`} role="group" aria-label="Language">
      <button
        type="button"
        className={`lang-switcher__btn ${current === 'fr' ? 'lang-switcher__btn--active' : ''}`}
        onClick={() => switchLang('fr')}
        aria-pressed={current === 'fr'}
      >
        FR
      </button>
      <span className="lang-switcher__sep" aria-hidden="true">|</span>
      <button
        type="button"
        className={`lang-switcher__btn ${current === 'en' ? 'lang-switcher__btn--active' : ''}`}
        onClick={() => switchLang('en')}
        aria-pressed={current === 'en'}
      >
        EN
      </button>
      <span className="sr-only">{t('lang.fr')} / {t('lang.en')}</span>
    </div>
  );
}
