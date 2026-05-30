import { motion } from 'framer-motion';
import { useInView } from '../../hooks/useInView';

const variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function AnimateOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  const hidden = {
    up: { opacity: 0, y: 40 },
    down: { opacity: 0, y: -40 },
    left: { opacity: 0, x: -40 },
    right: { opacity: 0, x: 40 },
    fade: { opacity: 0 },
  }[direction] || variants.hidden;

  const visible = {
    up: { opacity: 1, y: 0 },
    down: { opacity: 1, y: 0 },
    left: { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
    fade: { opacity: 1 },
  }[direction] || variants.visible;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={hidden}
      animate={isInView ? visible : hidden}
      transition={{ duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
