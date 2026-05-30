import AnimateOnScroll from './AnimateOnScroll';
import './SectionTitle.css';

export default function SectionTitle({
  label,
  title,
  subtitle,
  align = 'left',
  light = false,
}) {
  return (
    <AnimateOnScroll className={`section-title section-title--${align} ${light ? 'section-title--light' : ''}`}>
      {label && <span className="section-title__label">{label}</span>}
      <div className={`gold-line ${align === 'center' ? 'gold-line--center' : ''}`} />
      {title && <h2 className="section-title__heading display-title display-title--md">{title}</h2>}
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </AnimateOnScroll>
  );
}
