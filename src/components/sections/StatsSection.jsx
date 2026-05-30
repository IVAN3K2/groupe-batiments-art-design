import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '../../hooks/useInView';
import { STATS } from '../../data/stats';
import SectionTitle from '../ui/SectionTitle';
import './StatsSection.css';

function AnimatedCounter({ value, suffix, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, active]);

  return (
    <span className="stats__number">
      {count}
      <span className="stats__suffix">{suffix}</span>
    </span>
  );
}

export default function StatsSection({ showTitle = false }) {
  const { t } = useTranslation('common');
  const [ref, isInView] = useInView({ once: true, threshold: 0.3 });

  return (
    <section className="stats section section--dark" ref={ref}>
      <div className="container">
        {showTitle && (
          <SectionTitle
            label={t('stats.projects')}
            title=""
            align="center"
            light
          />
        )}
        <ul className="stats__grid">
          {STATS.map(({ key, value, suffix }) => (
            <li key={key} className="stats__item">
              <AnimatedCounter value={value} suffix={suffix} active={isInView} />
              <span className="stats__label">{t(`stats.${key}`)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
