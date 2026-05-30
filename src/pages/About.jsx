import { useTranslation } from 'react-i18next';
import SEO from '../components/seo/SEO';
import PageHero from '../components/sections/PageHero';
import SectionTitle from '../components/ui/SectionTitle';
import TeamCard from '../components/sections/TeamCard';
import CTASection from '../components/sections/CTASection';
import AnimateOnScroll from '../components/ui/AnimateOnScroll';
import { TEAM_MEMBERS } from '../data/team';
import heroImage from '../assets/images/team.jpg';
import './About.css';

export default function About() {
  const { t } = useTranslation('about');

  return (
    <>
      <SEO title={t('seo.title')} description={t('seo.description')} path="/about" />
      <PageHero title={t('hero.title')} subtitle={t('hero.subtitle')} image={heroImage} />

      <section className="section">
        <div className="container about-block">
          <SectionTitle label={t('history.label')} title={t('history.title')} />
          <AnimateOnScroll>
            <p className="about-block__text">{t('history.text')}</p>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container about-split">
          <AnimateOnScroll className="about-split__card">
            <span className="about-split__label">{t('vision.label')}</span>
            <h2 className="display-title display-title--md">{t('vision.title')}</h2>
            <div className="gold-line" />
            <p>{t('vision.text')}</p>
          </AnimateOnScroll>
          <AnimateOnScroll className="about-split__card" delay={0.15}>
            <span className="about-split__label">{t('mission.label')}</span>
            <h2 className="display-title display-title--md">{t('mission.title')}</h2>
            <div className="gold-line" />
            <p>{t('mission.text')}</p>
          </AnimateOnScroll>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            label={t('values.label')}
            title={t('values.title')}
            align="center"
          />
          <div className="values-grid">
            {['excellence', 'integrity', 'innovation', 'commitment'].map((key, i) => (
              <AnimateOnScroll key={key} delay={i * 0.08} className="values-card">
                <span className="values-card__num">0{i + 1}</span>
                <h3>{t(`values.items.${key}.title`)}</h3>
                <p>{t(`values.items.${key}.text`)}</p>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            label={t('team.label')}
            title={t('team.title')}
            subtitle={t('team.subtitle')}
            align="center"
          />
          <div className="team-grid">
            {TEAM_MEMBERS.map((member, i) => (
              <TeamCard
                key={member.id}
                memberId={member.id}
                image={member.image}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        namespace="home"
        titleKey="ctaFinal.title"
        textKey="ctaFinal.text"
      />
    </>
  );
}
