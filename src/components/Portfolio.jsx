import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FaAward,
  FaCertificate,
  FaExternalLinkAlt,
  FaGlobe,
  FaRocket,
} from 'react-icons/fa';
import { certifications, projects } from '../data/portfolioData';

function extractHostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'live-preview';
  }
}

const PortfolioCard = ({ item, index, variant }) => {
  const cardRef = useRef(null);
  const isCertification = variant === 'certification';

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.28), transparent 62%)`;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, delay: Math.min(index * 0.06, 0.35), ease: 'easeOut' },
    },
  };

  const cleanTitle = item.title.trim();
  const hostname = !isCertification ? extractHostname(item.link) : null;

  return (
    <motion.div
      variants={itemVariants}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.a
        ref={cardRef}
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${cleanTitle} in a new tab`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="group relative block h-full rounded-2xl p-[1.5px] bg-gradient-to-br from-orange-400/50 via-pink-500/40 to-purple-500/50 hover:from-orange-500 hover:via-pink-500 hover:to-purple-600 shadow-lg hover:shadow-2xl hover:shadow-orange-500/20 transition-shadow duration-300"
      >
        {/* Ambient outer 3D glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500 -z-10"
        />

        <div className="relative h-full flex flex-col rounded-[15px] overflow-hidden bg-white dark:bg-gray-900">
          {/* Cursor-following 3D glare sheen */}
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />

          {/* Framed Media Stage */}
          {isCertification ? (
            <div className="relative p-3 bg-gradient-to-br from-amber-50/90 via-orange-50/50 to-pink-50/60 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 border-b border-orange-100 dark:border-gray-800">
              {/* Decorative corner frame ticks */}
              <span className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-orange-400/70 rounded-tl-sm" />
              <span className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-pink-400/70 rounded-tr-sm" />
              <span className="pointer-events-none absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-pink-400/70 rounded-bl-sm" />
              <span className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-orange-400/70 rounded-br-sm" />

              <div className="relative overflow-hidden rounded-xl aspect-video ring-1 ring-orange-200/80 dark:ring-gray-700 shadow-inner bg-white dark:bg-gray-950">
                <img
                  src={item.image}
                  alt={cleanTitle}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Diagonal light sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                />

                {/* Hover floating 3D overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-900/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4">
                  <div
                    style={{ transform: 'translateZ(28px)' }}
                    className="w-11 h-11 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300"
                  >
                    <FaExternalLinkAlt size={16} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/95 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    View Credential
                  </span>
                </div>
              </div>

              {/* Top-right floating seal badge */}
              <div className="absolute top-5 right-5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-gray-900/90 text-orange-600 dark:text-orange-400 shadow-md border border-orange-200/70 dark:border-orange-500/30 backdrop-blur-sm">
                <FaCertificate size={11} />
                <span>Verified</span>
              </div>
            </div>
          ) : (
            <div className="relative bg-gray-100 dark:bg-gray-950 border-b border-gray-200/80 dark:border-gray-800">
              {/* Browser Mockup Frame Header */}
              <div className="flex items-center justify-between gap-2 px-3 py-2 bg-gray-100/95 dark:bg-gray-800/95 border-b border-gray-200/80 dark:border-gray-700/80">
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-1.5 min-w-0 px-2.5 py-0.5 rounded-full bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-700 text-[11px] text-gray-500 dark:text-gray-400 truncate max-w-[72%]">
                  <FaGlobe size={10} className="text-orange-500 flex-shrink-0" />
                  <span className="truncate">{hostname}</span>
                </div>
              </div>

              <div className="relative overflow-hidden aspect-video bg-gray-900">
                <img
                  src={item.image}
                  alt={cleanTitle}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Diagonal light sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12"
                />

                {/* Hover floating 3D overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4">
                  <div
                    style={{ transform: 'translateZ(28px)' }}
                    className="w-11 h-11 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300"
                  >
                    <FaExternalLinkAlt size={16} />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/95 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    Launch Live App
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Card Footer Details */}
          <div className="p-4 sm:p-5 flex-1 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-bold text-base text-gray-900 dark:text-white truncate group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                {cleanTitle}
              </h4>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                {item.issuer ? `Issued by ${item.issuer}` : 'Full-Stack Web Project'}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-sm group-hover:shadow-md group-hover:shadow-orange-500/30 transition-all flex-shrink-0">
              <span>{isCertification ? 'View' : 'Live'}</span>
              <FaExternalLinkAlt size={10} />
            </span>
          </div>
        </div>
      </motion.a>
    </motion.div>
  );
};

const Portfolio = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  return (
    <section id="portfolio" className="py-20 px-6 lg:px-20 bg-white dark:bg-gray-800 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Certifications Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 id="certifications" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Certifications
            </h1>
            <div className="w-48 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-orange-50 dark:bg-gray-900 border border-orange-200/80 dark:border-gray-700 shadow-sm">
            <FaAward className="text-orange-500" size={15} />
            <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200">
              {certifications.length} Verified Credentials
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ delay: 0.15 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-12"
        >
          I have successfully achieved several certifications that have greatly enriched my knowledge
          and expertise in the field of technology. These certifications not only showcase my
          commitment to continuous learning but also demonstrate my dedication to staying current with
          the latest advancements in the industry. The following are the certifications I have earned:
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {certifications.map((cert, index) => (
            <PortfolioCard
              key={cert.title + index}
              item={cert}
              index={index}
              variant="certification"
            />
          ))}
        </motion.div>

        {/* Projects Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 id="projects" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Projects
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-pink-50 dark:bg-gray-900 border border-pink-200/80 dark:border-gray-700 shadow-sm">
            <FaRocket className="text-pink-500" size={14} />
            <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200">
              {projects.length} Deployed Applications
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ delay: 0.15 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-12"
        >
          Explore a diverse collection of my full stack projects, showcasing expertise in frontend and
          backend technologies. Each project highlights my ability to create responsive, dynamic, and
          user-friendly applications with clean code and seamless functionality.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <PortfolioCard
              key={project.title + index}
              item={project}
              index={index}
              variant="project"
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="inline-block p-[1.5px] rounded-2xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 shadow-xl"
          >
            <div className="bg-white dark:bg-gray-900 rounded-[15px] px-8 py-4">
              <p className="text-lg md:text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                More amazing projects coming soon! 🚀
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
