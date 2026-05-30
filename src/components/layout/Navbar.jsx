import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { HiMenu, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { NAV_LINKS, SITE_SHORT } from '../../config/site';
import './Navbar.css';

export default function Navbar() {
  const { t } = useTranslation('common');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--menu-open' : ''}`}
    >
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          <span className="navbar__logo-mark">{SITE_SHORT}</span>
          <span className="navbar__logo-text">Art Design</span>
        </Link>

        <nav className="navbar__nav" aria-label="Main">
          <ul className="navbar__links">
            {NAV_LINKS.map(({ key, path }) => (
              <li key={key}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  {t(`nav.${key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <LanguageSwitcher />
          <Link to="/contact" className="btn btn--gold navbar__cta">
            {t('cta.quote')}
          </Link>
          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="navbar__mobile"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            >
              <button
                type="button"
                className="navbar__mobile-close"
                onClick={() => setMenuOpen(false)}
                aria-label="Fermer le menu"
              >
                <HiX aria-hidden="true" />
              </button>
              <ul className="navbar__mobile-links">
                {NAV_LINKS.map(({ key, path }, i) => (
                  <motion.li
                    key={key}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={path}
                      end={path === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                      }
                    >
                      {t(`nav.${key}`)}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <LanguageSwitcher variant="light" />
              <Link
                to="/contact"
                className="btn btn--gold navbar__mobile-cta"
                onClick={() => setMenuOpen(false)}
              >
                {t('cta.quote')}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </header>
  );
}
