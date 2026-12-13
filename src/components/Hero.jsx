import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import {
  FaBriefcase,
  FaCode,
  FaExternalLinkAlt,
  FaPaperPlane,
  FaReact,
  FaRocket,
} from 'react-icons/fa';
import { experiences, personalInfo } from '../data/portfolioData';
import { calculateTotalExperience } from '../utils/dateUtils';
import { useCurrentDate } from '../hooks/useCurrentDate';
import ProfileAvatar from './ProfileAvatar';

const MINI_CUBE_FACES = [
  'translateZ(20px)',
  'rotateY(180deg) translateZ(20px)',
  'rotateY(90deg) translateZ(20px)',
  'rotateY(-90deg) translateZ(20px)',
  'rotateX(90deg) translateZ(20px)',
  'rotateX(-90deg) translateZ(20px)',
];

const Floating3DCube = ({ className, duration = 9 }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none ${className}`}
    style={{ perspective: '700px' }}
  >
    <motion.div
      animate={{ rotateX: [0, 360], rotateY: [0, 360], y: [-6, 8, -6] }}
      transition={{
        rotateX: { duration, repeat: Infinity, ease: 'linear' },
        rotateY: { duration: duration * 1.25, repeat: Infinity, ease: 'linear' },
        y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
      }}
      style={{ transformStyle: 'preserve-3d' }}
      className="relative w-10 h-10"
    >
      {MINI_CUBE_FACES.map((transform, idx) => (
        <div
          key={idx}
          style={{ transform }}
          className="absolute inset-0 rounded-lg border border-orange-400/50 dark:border-pink-400/45 bg-gradient-to-br from-orange-500/15 via-pink-500/15 to-purple-500/20 backdrop-blur-sm shadow-[inset_0_0_10px_rgba(250,115,37,0.2)]"
        />
      ))}
    </motion.div>
  </div>
);

const Hero = () => {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const typedRef = useRef(null);
  const typedInstanceRef = useRef(null);

  const currentDate = useCurrentDate();
  const currentRole = experiences[0];
  const totalExperience = calculateTotalExperience(experiences, currentDate);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 160, damping: 20, mass: 0.7 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.22), transparent 58%)`;

  const handleStageMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleStageLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    let dpr = window.devicePixelRatio || 1;
    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let colors;
    let particleAlphaBase;
    let lineColorBase;

    const updateThemeVars = () => {
      const darkNow = document.documentElement.classList.contains('dark');
      if (darkNow) {
        colors = [
          { r: 77, g: 238, b: 230 }, // teal
          { r: 255, g: 153, b: 51 }, // orange
          { r: 255, g: 102, b: 180 }, // pink
        ];
        particleAlphaBase = 0.28;
        lineColorBase = '255,255,255';
      } else {
        colors = [
          { r: 28, g: 30, b: 36 },
          { r: 56, g: 60, b: 72 },
          { r: 92, g: 96, b: 110 },
        ];
        particleAlphaBase = 0.22;
        lineColorBase = '0,0,0';
      }
    };

    updateThemeVars();

    const docObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.attributeName === 'class') {
          updateThemeVars();
        }
      }
    });
    docObserver.observe(document.documentElement, { attributes: true });

    const lerp = (a, b, t) => a + (b - a) * t;

    const mouse = { x: null, y: null, down: false };
    const handlePointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handlePointerUp = () => {
      mouse.down = false;
    };
    const handlePointerDown = (e) => {
      handlePointer(e);
      mouse.down = true;
    };

    window.addEventListener('pointermove', handlePointer);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    const particleCount = Math.max(
      65,
      Math.floor((window.innerWidth * window.innerHeight) / 85000)
    );

    const particles = [];

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * (canvas.width / dpr);
        this.y = Math.random() * (canvas.height / dpr);
        this.vx = (Math.random() * 2 - 1) * 0.6;
        this.vy = (Math.random() * 2 - 1) * 0.6;
        this.size = Math.random() * 2.5 + 0.7;
        this.shift = Math.random() * 1000;
      }
      update() {
        if (mouse.x !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
          const maxEffect = 150;
          const force = Math.max(0, (maxEffect - dist) / maxEffect);
          const dirX = dx / dist;
          const dirY = dy / dist;
          if (mouse.down) {
            this.vx += dirX * force * 0.9;
            this.vy += dirY * force * 0.9;
          } else {
            this.vx += dirX * force * 0.07;
            this.vy += dirY * force * 0.07;
          }
        }

        this.vx *= 0.94;
        this.vy *= 0.94;

        this.x += this.vx;
        this.y += this.vy;

        const W = canvas.width / dpr;
        const H = canvas.height / dpr;
        if (this.x < -20) this.x = W + 20;
        if (this.x > W + 20) this.x = -20;
        if (this.y < -20) this.y = H + 20;
        if (this.y > H + 20) this.y = -20;
      }
      draw(time) {
        const t = (Math.sin((time + this.shift) / 2000) + 1) / 2;
        const cA = colors[0];
        const cB = colors[1];
        const r = Math.floor(lerp(cA.r, cB.r, t));
        const g = Math.floor(lerp(cA.g, cB.g, t));
        const b = Math.floor(lerp(cA.b, cB.b, t));
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.max(
          0.02,
          particleAlphaBase - this.size / 18
        )})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i += 1) particles.push(new Particle());

    let rafId = null;
    function animate(time = 0) {
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;
      ctx.clearRect(0, 0, W, H);

      const lineThreshold = 105;
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.update();
        p.draw(time);

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < lineThreshold) {
            const alpha = 0.24 * (1 - dist / lineThreshold);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineColorBase},${alpha * 0.6})`;
            ctx.lineWidth = 0.55;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const dxm = p.x - mouse.x;
          const dym = p.y - mouse.y;
          const distm = Math.sqrt(dxm * dxm + dym * dym);
          if (distm < 145) {
            const alpha = 0.38 * (1 - distm / 145);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineColorBase},${alpha * 0.65})`;
            ctx.lineWidth = 0.65;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(animate);
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointer);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      if (docObserver) docObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (typedRef.current && !typedInstanceRef.current) {
      typedInstanceRef.current = new Typed(typedRef.current, {
        strings: [
          personalInfo.tagline,
          `${currentRole.position} @ ${currentRole.company}`,
          'React & AI Application Builder',
        ],
        typeSpeed: 75,
        backSpeed: 40,
        backDelay: 1800,
        loop: true,
      });
    }

    return () => {
      if (typedInstanceRef.current) {
        typedInstanceRef.current.destroy();
        typedInstanceRef.current = null;
      }
    };
  }, [currentRole.company, currentRole.position]);

  return (
    <section
      id="home"
      onMouseMove={handleStageMove}
      onMouseLeave={handleStageLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20 lg:py-16 px-4 sm:px-6 bg-gradient-to-br from-orange-100/60 via-purple-100/50 to-pink-100/60 dark:from-slate-950 dark:via-gray-900 dark:to-purple-950/60"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Ambient Aurora 3D Depth Orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], x: [-12, 16, -12], y: [-8, 12, -8] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-20 -left-16 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-orange-500/20 dark:bg-orange-500/18 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.1, 0.95, 1.1], x: [14, -14, 14], y: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 -right-16 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-pink-500/20 dark:bg-pink-500/18 blur-3xl"
      />

      {/* Subtle 3D Perspective Grid Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 overflow-hidden opacity-25 dark:opacity-30"
        style={{ perspective: '420px' }}
      >
        <div
          className="w-full h-full origin-bottom"
          style={{
            transform: 'rotateX(66deg)',
            backgroundImage:
              'linear-gradient(to right, rgba(250,115,37,0.35) 1px, transparent 1px), linear-gradient(to top, rgba(236,110,173,0.35) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'linear-gradient(to top, black 25%, transparent 95%)',
            WebkitMaskImage: 'linear-gradient(to top, black 25%, transparent 95%)',
          }}
        />
      </div>

      {/* Main Interactive 3D Stage */}
      <div
        ref={stageRef}
        className="relative z-10 max-w-4xl w-full"
        style={{ perspective: '1200px' }}
      >
        {/* Floating 3D Cubes */}
        <Floating3DCube className="hidden md:block absolute -top-8 -left-4 lg:-left-8 z-20" duration={8} />
        <Floating3DCube className="hidden md:block absolute -bottom-6 -right-3 lg:-right-6 z-20" duration={10} />

        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-orange-400/60 via-pink-500/50 to-purple-500/60 shadow-2xl shadow-orange-500/10"
        >
          <div className="relative rounded-[22px] px-5 py-8 sm:px-10 sm:py-12 bg-white/75 dark:bg-gray-900/75 backdrop-blur-xl overflow-hidden text-center">
            {/* Cursor spotlight glare */}
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg }}
              className="pointer-events-none absolute inset-0 z-10"
            />

            {/* Floating Live Role Pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              style={{ transform: 'translateZ(26px)' }}
              className="relative z-20 inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-gray-800/90 border border-orange-200/80 dark:border-gray-700 shadow-md mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-100">
                {currentRole.position} @ {currentRole.company}
              </span>
              <span className="hidden sm:inline text-gray-400">·</span>
              <span className="hidden sm:inline text-xs font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                {totalExperience.formatted} Exp
              </span>
            </motion.div>

            {/* Mobile & Tablet Avatar */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{ transform: 'translateZ(32px)' }}
              className="relative z-20 lg:hidden mb-5 flex justify-center"
            >
              <ProfileAvatar sizeClass="w-28 h-28 sm:w-32 sm:h-32" shiftClass="translate-x-1.5" />
            </motion.div>

            {/* Greeting */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ transform: 'translateZ(24px)' }}
              className="relative z-20 text-2xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-3 text-amber-600 dark:text-amber-300"
            >
              Hi, This is
            </motion.h1>

            {/* 3D Layered Name */}
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.35 }}
              style={{ transform: 'translateZ(42px)' }}
              className="relative z-20 text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold mb-4 sm:mb-5 text-gray-900 dark:text-white leading-tight tracking-tight drop-shadow-[0_10px_25px_rgba(250,115,37,0.18)]"
            >
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-orange-100 dark:to-pink-100 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </motion.h2>

            {/* Typed Role Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ transform: 'translateZ(28px)' }}
              className="relative z-20 text-lg sm:text-2xl md:text-3xl font-medium mb-7 text-gray-700 dark:text-gray-200 min-h-[2.25rem]"
            >
              <span>I&apos;m a </span>
              <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent font-bold border-b-2 border-orange-500/70 inline-block pb-0.5">
                <span ref={typedRef}></span>
              </span>
            </motion.div>

            {/* 3D Tech Orbit Badges */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              style={{ transform: 'translateZ(22px)' }}
              className="relative z-20 flex flex-wrap justify-center gap-2 sm:gap-3 mb-8"
            >
              {[
                { icon: FaReact, label: 'React & Modern UI', color: 'text-cyan-500' },
                { icon: FaCode, label: 'Full-Stack Web', color: 'text-orange-500' },
                { icon: FaBriefcase, label: `${currentRole.company} · ${totalExperience.formatted}`, color: 'text-emerald-500' },
              ].map((chip) => (
                <div
                  key={chip.label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white/85 dark:bg-gray-800/85 border border-gray-200/80 dark:border-gray-700/80 text-gray-700 dark:text-gray-200 shadow-sm"
                >
                  <chip.icon className={chip.color} size={13} />
                  <span>{chip.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              style={{ transform: 'translateZ(36px)' }}
              className="relative z-20 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold text-sm sm:text-base shadow-xl shadow-orange-500/25 hover:shadow-orange-500/45 transition-all"
              >
                <FaPaperPlane size={13} />
                <span>Contact Me</span>
              </motion.a>

              <motion.a
                href={personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm sm:text-base shadow-lg transition-all bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:shadow-xl"
              >
                <span>View Resume</span>
                <FaExternalLinkAlt size={12} />
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm sm:text-base bg-white/90 dark:bg-gray-800/90 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 hover:border-pink-400 shadow-md transition-all"
              >
                <FaRocket size={13} className="text-pink-500" />
                <span>Projects</span>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="w-9 h-9 rounded-full bg-white/80 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 shadow-lg flex items-center justify-center text-orange-500 text-lg font-bold backdrop-blur-md"
        >
          ↓
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;
