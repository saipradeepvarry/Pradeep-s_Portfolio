import { motion } from 'framer-motion';
import { useScrollProgress } from '../hooks/useScrollProgress';

const ScrollProgress = () => {
  const scrollProgress = useScrollProgress();

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 lg:left-80 right-0 h-2.5 z-[60] pointer-events-none overflow-hidden"
    >
      <motion.div
        className="relative h-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 shadow-[0_0_12px_rgba(250,115,37,0.8)]"
        initial={{ width: 0 }}
        animate={{ width: `${scrollProgress}%` }}
        transition={{ duration: 0.12, ease: 'easeOut' }}
      >
        {scrollProgress > 0.5 && (
          <span className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center">
            <svg
              viewBox="0 0 12 12"
              className="w-3 h-3 text-pink-500 drop-shadow-[0_0_6px_rgba(236,110,173,0.95)]"
              fill="currentColor"
            >
              <path d="M2 1.5L10.5 6L2 10.5V7.3L5.4 6L2 4.7V1.5Z" />
            </svg>
          </span>
        )}
      </motion.div>
    </div>
  );
};

export default ScrollProgress;
