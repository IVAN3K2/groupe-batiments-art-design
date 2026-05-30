import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { HiCheck } from 'react-icons/hi';
import {
  MdVerified,
  MdGroups,
  MdHandshake,
  MdLightbulb,
} from 'react-icons/md';
import SEO from '../components/seo/SEO';
import HeroSection from '../components/sections/HeroSection';
import SectionTitle from '../components/ui/SectionTitle';
import ServiceCard from '../components/sections/ServiceCard';
import ProjectCard from '../components/sections/ProjectCard';
import StatsSection from '../components/sections/StatsSection';
import Testimonials from '../components/sections/Testimonials';
import CTASection from '../components/sections/CTASection';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import { SERVICE_KEYS } from '../data/services';
import { PROJECT_IDS, PROJECT_IMAGES } from '../data/projects';
import introImage from '../assets/images/IMG-20250811-WA0004.jpg';
import './Home.css';

const WHY_ICONS = {
  quality: MdVerified,
  expertise: MdGroups,
  trust: MdHandshake,
  innovation: MdLightbulb,
};

const WHY_KEYS = ['quality', 'expertise', 'trust', 'innovation'];

export default function Home() {
  const { t } = useTranslation(['home', 'common']);

  return (
    <>
      <SEO title={t('home:seo.title')} description={t('home:seo.description')} path="/" />
      <HeroSection />

      <section className="intro section">
        <div className="container intro__grid">
          <AnimateOnScroll className="intro__image-wrap">
            <img src={introImage} alt="" className="intro__image" loading="lazy" />
            <div className="intro__accent" aria-hidden="true" />
          </AnimateOnScroll>
          <div className="intro__content">
            <SectionTitle
              label={t('home:intro.label')}
              title={t('home:intro.title')}
            />
            <AnimateOnScroll delay={0.1}>
              <p className="intro__text">{t('home:intro.text')}</p>
              <ul className="intro__points">
                {['point1', 'point2', 'point3'].map((key) => (
                  <li key={key}>
                    <HiCheck className="intro__check" aria-hidden="true" />
                    {t(`home:intro.${key}`)}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn btn--primary">
                {t('common:cta.learnMore')}
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            label={t('home:services.label')}
            title={t('home:services.title')}
            subtitle={t('home:services.subtitle')}
            align="center"
          />
          <div className="services-grid">
            {SERVICE_KEYS.map((key, i) => (
              <ServiceCard key={key} serviceKey={key} index={i} />
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      <section className="section">
        <div className="container">
          <SectionTitle
            label={t('home:portfolio.label')}
            title={t('home:portfolio.title')}
            subtitle={t('home:portfolio.subtitle')}
            align="center"
          />
          <div className="projects-grid">
            {PROJECT_IDS.slice(0, 6).map((id, i) => (
              <ProjectCard key={id} projectId={id} image={PROJECT_IMAGES[id]} index={i} />
            ))}
          </div>
          <div className="section__cta-center">
            <Link to="/portfolio" className="btn btn--gold">
              {t('common:cta.viewAll')}
            </Link>
          </div>
        </div>
      </section>

      <CTASection />

      <section className="why section section--alt">
        <div className="container">
          <SectionTitle
            label={t('home:why.label')}
            title={t('home:why.title')}
            align="center"
          />
          <div className="why__grid">
            {WHY_KEYS.map((key, i) => {
              const Icon = WHY_ICONS[key];
              return (
                <AnimateOnScroll key={key} delay={i * 0.08} className="why__card">
                  <Icon className="why__icon" aria-hidden="true" />
                  <h3>{t(`home:why.items.${key}.title`)}</h3>
                  <p>{t(`home:why.items.${key}.text`)}</p>
                </AnimateOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <Testimonials />

      <CTASection
        titleKey="ctaFinal.title"
        textKey="ctaFinal.text"
        variant="light"
      />
    </>
  );
}
