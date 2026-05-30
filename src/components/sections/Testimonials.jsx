import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import SectionTitle from '../ui/SectionTitle';
import './Testimonials.css';

const KEYS = ['t1', 't2', 't3'];

export default function Testimonials() {
  const { t } = useTranslation('home');
  const [index, setIndex] = useState(0);
  const key = KEYS[index];

  const next = () => setIndex((i) => (i + 1) % KEYS.length);
  const prev = () => setIndex((i) => (i - 1 + KEYS.length) % KEYS.length);

  return (
    <section className="testimonials section section--alt">
      <div className="container">
        <SectionTitle
          label={t('testimonials.label')}
          title={t('testimonials.title')}
          align="center"
        />

        <div className="testimonials__slider">
          <button type="button" className="testimonials__nav" onClick={prev} aria-label="Previous">
            <HiChevronLeft />
          </button>

          <div className="testimonials__content">
            <span className="testimonials__quote-mark" aria-hidden="true">"</span>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={key}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="testimonials__quote"
              >
                <p>{t(`testimonials.items.${key}.text`)}</p>
                <footer>
                  <cite>{t(`testimonials.items.${key}.author`)}</cite>
                  <span>{t(`testimonials.items.${key}.role`)}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <button type="button" className="testimonials__nav" onClick={next} aria-label="Next">
            <HiChevronRight />
          </button>
        </div>

        <div className="testimonials__dots">
          {KEYS.map((k, i) => (
            <button
              key={k}
              type="button"
              className={`testimonials__dot ${i === index ? 'testimonials__dot--active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
