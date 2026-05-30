import { useTranslation } from 'react-i18next';
import SEO from '../components/seo/SEO';
import PageHero from '../components/sections/PageHero';
import ServiceCard from '../components/sections/ServiceCard';
import CTASection from '../components/sections/CTASection';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import { SERVICE_KEYS } from '../data/services';
import heroImage from '../assets/images/IMG-20250811-WA0014.jpg';
import './Services.css';

export default function Services() {
  const { t } = useTranslation('services');

  return (
    <>
      <SEO title={t('seo.title')} description={t('seo.description')} path="/services" />
      <PageHero title={t('hero.title')} subtitle={t('hero.subtitle')} image={heroImage} />

      <section className="section">
        <div className="container">
          <AnimateOnScroll>
            <p className="services-intro">{t('pageIntro')}</p>
          </AnimateOnScroll>
          <div className="services-page-grid">
            {SERVICE_KEYS.map((key, i) => (
              <ServiceCard key={key} serviceKey={key} index={i} linkToDetail={false} />
            ))}
          </div>
        </div>
      </section>

      <CTASection namespace="home" titleKey="ctaMid.title" textKey="ctaMid.text" />
    </>
  );
}
