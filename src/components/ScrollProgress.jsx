import { motion } from 'framer-motion';
import { useScrollProgress } from '../hooks/useScrollProgress';

const ScrollProgress = () => {
  const scrollProgress = useScrollProgress();

  return (
    <motion.div
      style={{ width: `${scrollProgress}%` }}
      className="fixed top-0 left-0 h-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 z-50 shadow-lg"
      initial={{ width: 0 }}
      animate={{ width: `${scrollProgress}%` }}
      transition={{ duration: 0.1 }}
    />
  );
};

export default ScrollProgress;
