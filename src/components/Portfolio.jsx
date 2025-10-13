import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { certifications, projects } from '../data/portfolioData';

const Portfolio = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  const PortfolioCard = ({ item, index }) => (
    <motion.a
      variants={itemVariants}
      whileHover={{ y: -10 }}
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${item.title} in a new tab`}
      className="group relative overflow-hidden rounded-2xl shadow-xl bg-white dark:bg-gray-800 block transform-gpu"
      onMouseMove={(e) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        const rx = (-y * 6).toFixed(2);
        const ry = (x * 6).toFixed(2);
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.transform = '';
      }}
    >
      {/* animated gradient ring (subtle) */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute -inset-1 rounded-2xl blur-xl bg-gradient-to-r from-orange-400 via-pink-500 to-violet-500 opacity-40 mix-blend-screen" />
      </div>
      <div className="relative overflow-hidden aspect-video">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-orange-500 via-pink-500 to-transparent flex flex-col items-center justify-center gap-4 p-6"
        >
          {/* top-left badge */}
          <div className="absolute top-4 left-4 bg-white/10 text-white text-xs px-3 py-1 rounded-full backdrop-blur">
            {item.issuer ? 'Certification' : 'Project'}
          </div>
          <motion.h4
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-white text-2xl font-bold text-center"
          >
            {item.title}
          </motion.h4>

          {item.issuer && (
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white text-center"
            >
              {item.issuer}
            </motion.p>
          )}

          <motion.div
            initial={{ scale: 0 }}
            whileHover={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-orange-500 hover:bg-gray-900 hover:text-white transition-all shadow-lg"
            aria-hidden
          >
            <FaExternalLinkAlt size={20} />
          </motion.div>
        </motion.div>
      </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white truncate">{item.title}</h4>
              {item.issuer && (
                <p className="text-sm text-gray-600 dark:text-gray-400">{item.issuer}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-orange-400 to-pink-500 text-white font-semibold">View</span>
            </div>
          </div>
        </motion.div>
    </motion.a>
  );

  return (
    <section id="portfolio" className="py-20 px-6 lg:px-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <h1 id="certifications" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Certifications
          </h1>
          <div className="w-48 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mb-8"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ delay: 0.2 }}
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
          viewport={{ once: false, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {certifications.map((cert, index) => (
            <PortfolioCard key={index} item={cert} index={index} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h1 id="projects" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Projects
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mb-8"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ delay: 0.2 }}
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
          viewport={{ once: false, amount: 0.2 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <PortfolioCard key={index} item={project} index={index} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="inline-block"
          >
            <p className="text-xl md:text-2xl font-semibold text-gray-700 dark:text-gray-300">
              More amazing projects coming soon! 🚀
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
