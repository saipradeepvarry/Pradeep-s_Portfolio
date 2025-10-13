import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  const canvasRef = useRef(null);
  const typedRef = useRef(null);
  const typedInstanceRef = useRef(null);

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

    // choose palettes & strengths based on current theme to improve contrast
    // Make theme-related variables mutable so they can update when user toggles theme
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
        particleAlphaBase = 0.24;
        lineColorBase = '255,255,255';
      } else {
        // make particles darker and more visible in light theme
        colors = [
          { r: 28, g: 30, b: 36 }, // near-black slate
          { r: 56, g: 60, b: 72 }, // dark slate
          { r: 92, g: 96, b: 110 }, // slate highlight
        ];
        // stronger alpha in light theme so particles read as darker elements
        particleAlphaBase = 0.22;
        lineColorBase = '0,0,0';
      }
    };

    updateThemeVars();

    // watch for class changes on documentElement so toggling light/dark updates particles immediately
    const docObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.attributeName === 'class') {
          updateThemeVars();
        }
      }
    });
    docObserver.observe(document.documentElement, { attributes: true });

    const lerp = (a, b, t) => a + (b - a) * t;

    // Mouse / pointer
    const mouse = { x: null, y: null, down: false };
    const handlePointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left);
      mouse.y = (e.clientY - rect.top);
    };
    const handlePointerUp = () => { mouse.down = false; };
    const handlePointerDown = (e) => { handlePointer(e); mouse.down = true; };

    window.addEventListener('pointermove', handlePointer);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    // Responsive particle count based on viewport size
    const particleCount = Math.max(60, Math.floor((window.innerWidth * window.innerHeight) / 90000));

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
        this.size = Math.random() * 2.5 + 0.6;
        this.shift = Math.random() * 1000;
      }
      update() {
        // Attraction / repulsion to mouse
        if (mouse.x !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
          const maxEffect = 140;
          const force = Math.max(0, (maxEffect - dist) / maxEffect);
          const dirX = dx / dist;
          const dirY = dy / dist;
          if (mouse.down) {
            // stronger attraction when mouse is pressed
            this.vx += dirX * force * 0.9;
            this.vy += dirY * force * 0.9;
          } else {
            // gentle attraction / subtle swirl when hovering
            this.vx += dirX * force * 0.06;
            this.vy += dirY * force * 0.06;
          }
        }

        // velocity damping
        this.vx *= 0.94;
        this.vy *= 0.94;

        this.x += this.vx;
        this.y += this.vy;

        // wrap around edges
        const W = canvas.width / dpr;
        const H = canvas.height / dpr;
        if (this.x < -20) this.x = W + 20;
        if (this.x > W + 20) this.x = -20;
        if (this.y < -20) this.y = H + 20;
        if (this.y > H + 20) this.y = -20;
      }
      draw(time) {
    // color shifts smoothly over time
    const t = (Math.sin((time + this.shift) / 2000) + 1) / 2;
    const cA = colors[0];
    const cB = colors[1];
    const r = Math.floor(lerp(cA.r, cB.r, t));
    const g = Math.floor(lerp(cA.g, cB.g, t));
    const b = Math.floor(lerp(cA.b, cB.b, t));
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.max(0.01, particleAlphaBase - this.size / 18)})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    let rafId = null;
    function animate(time = 0) {
      const W = canvas.width / dpr;
      const H = canvas.height / dpr;

      // subtle background tint to create depth
      ctx.clearRect(0, 0, W, H);

      // draw connection lines between close particles and mouse
      const lineThreshold = 100;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();
        p.draw(time);

        // lines between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < lineThreshold) {
            const alpha = 0.22 * (1 - dist / lineThreshold);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineColorBase},${alpha * 0.6})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // line to mouse when close
        if (mouse.x !== null) {
          const dxm = p.x - mouse.x;
          const dym = p.y - mouse.y;
          const distm = Math.sqrt(dxm * dxm + dym * dym);
            if (distm < 140) {
            const alpha = 0.35 * (1 - distm / 140);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineColorBase},${alpha * 0.6})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(animate);
    }

    rafId = requestAnimationFrame(animate);

    // cleanup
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
        strings: [personalInfo.tagline],
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
      });
    }

    return () => {
      if (typedInstanceRef.current) {
        typedInstanceRef.current.destroy();
        typedInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-400/40 via-purple-500/25 to-pink-500/25 dark:from-gray-900/30 dark:via-purple-900/20 dark:to-pink-900/18"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

  <div className="absolute inset-0 bg-black/30 dark:bg-black/12 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold mb-4 text-yellow-700 dark:text-yellow-300"
        >
          Hi, This is
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 text-gray-900 dark:text-white"
        >
          {personalInfo.name}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-2xl md:text-4xl font-light mb-8 text-gray-900 dark:text-white"
        >
          <span>I'm a </span>
          <span className="text-orange-400 font-semibold border-b-4 border-orange-400 inline-block">
            <span ref={typedRef}></span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold text-lg shadow-2xl hover:shadow-orange-500/50 transition-all"
          >
            Contact Me
          </motion.a>

          <motion.a
            href={personalInfo.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full font-semibold text-lg shadow-2xl transition-all bg-gray-900 text-white dark:bg-white dark:text-gray-900 border-2 border-transparent dark:border-white/10"
          >
            View Resume
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white text-4xl"
          >
            ↓
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
