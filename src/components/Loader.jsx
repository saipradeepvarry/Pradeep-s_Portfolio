import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CUBE_FACES = [
  { transform: 'translateZ(36px)', label: 'SP' },
  { transform: 'rotateY(180deg) translateZ(36px)', label: '</>' },
  { transform: 'rotateY(90deg) translateZ(36px)', label: 'AI' },
  { transform: 'rotateY(-90deg) translateZ(36px)', label: 'UI' },
  { transform: 'rotateX(90deg) translateZ(36px)', label: 'JS' },
  { transform: 'rotateX(-90deg) translateZ(36px)', label: 'DB' },
];

const STATUS_MESSAGES = [
  'Initializing 3D Workspace...',
  'Loading Career & Projects...',
  'Launching Portfolio...',
];

const Loader = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;
    let start = null;
    const duration = 3500;

    const animateProgress = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 2.4);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(animateProgress);
      }
    };

    rafId = requestAnimationFrame(animateProgress);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const statusIndex =
    progress < 40 ? 0 : progress < 85 ? 1 : 2;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 bg-slate-950 flex items-center justify-center overflow-hidden px-6 font-poppins"
    >
      {/* Ambient glowing aurora orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.2, 1], opacity: [0.22, 0.35, 0.22] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-orange-500/30 blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.22, 0.35, 0.22] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-pink-500/30 blur-3xl pointer-events-none"
      />

      {/* Subtle perspective grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          maskImage: 'radial-gradient(circle at center, black 35%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 80%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
        {/* 3D Gyroscope Rings + Rotating Glass Cube Stage */}
        <div
          className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center mb-8"
          style={{ perspective: '900px' }}
        >
          {/* Central radial glow */}
          <div
            aria-hidden="true"
            className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-500 blur-2xl opacity-45"
          />

          {/* Orbiting 3D Ring 1 */}
          <div
            aria-hidden="true"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateX(68deg) rotateY(18deg)' }}
            className="absolute inset-2 pointer-events-none"
          >
            <motion.div
              animate={{ rotateZ: 360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full border-2 border-orange-400/60 border-t-pink-500 shadow-[0_0_20px_rgba(250,115,37,0.35)]"
            />
          </div>

          {/* Orbiting 3D Ring 2 */}
          <div
            aria-hidden="true"
            style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-64deg) rotateY(32deg)' }}
            className="absolute inset-4 pointer-events-none"
          >
            <motion.div
              animate={{ rotateZ: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full border-2 border-dashed border-pink-400/65 shadow-[0_0_20px_rgba(236,110,173,0.35)]"
            />
          </div>

          {/* 3D Rotating Cube */}
          <motion.div
            animate={{
              rotateX: [0, 360],
              rotateY: [0, 360],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-[72px] h-[72px]"
          >
            {CUBE_FACES.map((face) => (
              <div
                key={face.label}
                style={{ transform: face.transform }}
                className="absolute inset-0 rounded-xl border border-orange-400/70 bg-gradient-to-br from-orange-500/20 via-pink-500/20 to-purple-600/25 backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_16px_rgba(250,115,37,0.28)]"
              >
                <span className="text-sm font-extrabold tracking-wider bg-gradient-to-r from-orange-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  {face.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Brand Title */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2"
        >
          <span className="text-orange-500">Pradeep</span>&apos;s
        </motion.h1>

        {/* Dynamic Status Message */}
        <p className="text-xs sm:text-sm font-medium text-gray-300 tracking-wide mb-5 h-5">
          {STATUS_MESSAGES[statusIndex]}
        </p>

        {/* Dynamic Progress Bar & Live Percentage */}
        <div className="w-64 sm:w-80">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-gray-400 uppercase tracking-wider">Portfolio</span>
            <span className="bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent tabular-nums">
              {progress}%
            </span>
          </div>

          <div className="relative h-2 rounded-full bg-white/10 overflow-hidden border border-white/10">
            <motion.div
              style={{ width: `${progress}%` }}
              className="relative h-full rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 shadow-[0_0_12px_rgba(250,115,37,0.85)]"
            >
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_#fff]" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Loader;
