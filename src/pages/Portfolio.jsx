import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import PageHero from '../components/sections/PageHero';
import ProjectCard from '../components/sections/ProjectCard';
import CTASection from '../components/sections/CTASection';
import { PROJECT_IDS, PROJECT_IMAGES, PROJECT_CATEGORIES } from '../data/projects';
import heroImage from '../assets/images/IMG-20250811-WA0010.jpg';
import './Portfolio.css';

export default function Portfolio() {
  const { t } = useTranslation('portfolio');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    if (filter === 'all') return PROJECT_IDS;
    return PROJECT_IDS.filter((id) => t(`projects.${id}.category`) === filter);
  }, [filter, t]);

  return (
    <>
      <SEO title={t('seo.title')} description={t('seo.description')} path="/portfolio" />
      <PageHero title={t('hero.title')} subtitle={t('hero.subtitle')} image={heroImage} />

      <section className="section">
        <div className="container">
          <div className="portfolio-filters" role="tablist">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`portfolio-filters__btn ${filter === cat ? 'portfolio-filters__btn--active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {t(`filters.${cat}`)}
              </button>
            ))}
          </div>

          <motion.div className="portfolio-grid" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((id, i) => (
                <ProjectCard
                  key={id}
                  projectId={id}
                  image={PROJECT_IMAGES[id]}
                  index={i}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection namespace="home" titleKey="ctaFinal.title" textKey="ctaFinal.text" variant="light" />
    </>
  );
}
