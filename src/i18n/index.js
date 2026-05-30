import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import frCommon from './locales/fr/common.json';
import frHome from './locales/fr/home.json';
import frAbout from './locales/fr/about.json';
import frServices from './locales/fr/services.json';
import frPortfolio from './locales/fr/portfolio.json';
import frContact from './locales/fr/contact.json';

import enCommon from './locales/en/common.json';
import enHome from './locales/en/home.json';
import enAbout from './locales/en/about.json';
import enServices from './locales/en/services.json';
import enPortfolio from './locales/en/portfolio.json';
import enContact from './locales/en/contact.json';

const resources = {
  fr: {
    common: frCommon,
    home: frHome,
    about: frAbout,
    services: frServices,
    portfolio: frPortfolio,
    contact: frContact,
  },
  en: {
    common: enCommon,
    home: enHome,
    about: enAbout,
    services: enServices,
    portfolio: enPortfolio,
    contact: enContact,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    defaultNS: 'common',
    ns: ['common', 'home', 'about', 'services', 'portfolio', 'contact'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
