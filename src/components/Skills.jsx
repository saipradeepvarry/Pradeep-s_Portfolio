import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJs,
  FaLayerGroup,
  FaNodeJs,
  FaPalette,
  FaPython,
  FaReact,
} from 'react-icons/fa';
import { skills } from '../data/portfolioData';

const SKILL_ICON_CONFIG = {
  html: { icon: FaHtml5, gradient: 'from-orange-500 to-red-500' },
  css: { icon: FaCss3Alt, gradient: 'from-blue-500 to-cyan-500' },
  js: { icon: FaJs, gradient: 'from-amber-400 to-orange-500' },
  react: { icon: FaReact, gradient: 'from-cyan-400 to-blue-500' },
  node: { icon: FaNodeJs, gradient: 'from-emerald-500 to-green-600' },
  design: { icon: FaPalette, gradient: 'from-pink-500 to-purple-500' },
  python: { icon: FaPython, gradient: 'from-blue-500 to-amber-500' },
  dbms: { icon: FaDatabase, gradient: 'from-indigo-500 to-purple-600' },
};

const AnimatedPercent = ({ target, active, delayMs = 0 }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    let rafId = null;
    let startTime = null;
    const duration = 1100;

    const timer = setTimeout(() => {
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    }, delayMs);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, target, delayMs]);

  return <span>{value}%</span>;
};

const Skills = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend & DB', 'Design & Core'];

  const filteredSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const highlights = [
    {
      icon: '⚡',
      label: 'Fast Performance',
      sublabel: 'Optimized Bundles',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: '🎨',
      label: 'Clean Design',
      sublabel: 'Pixel Precision',
      color: 'from-pink-400 to-purple-500',
    },
    {
      icon: '📱',
      label: 'Responsive',
      sublabel: 'Mobile-First UI',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: '🚀',
      label: 'Modern Tech',
      sublabel: 'Scalable Stack',
      color: 'from-green-400 to-teal-500',
    },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-10 xl:px-20 bg-white dark:bg-gray-800 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Technical Skills
            </h1>
            <div className="w-48 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-orange-50 dark:bg-gray-900 border border-orange-200/80 dark:border-gray-700 shadow-sm">
            <FaLayerGroup className="text-orange-500" size={14} />
            <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200">
              {skills.length} Core Technologies
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8"
        >
          Technical skills are the specialized knowledge and expertise required to perform specific
          tasks and use specific tools and programs in real world situations. Diverse technical skills
          are required in just about every field and industry, from IT and business administration to
          health care and education.
        </motion.p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:text-orange-500 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillsFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 shadow-md"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Skill Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredSkills.map((skill, index) => {
            const iconCfg = SKILL_ICON_CONFIG[skill.iconKey] || {
              icon: FaLayerGroup,
              gradient: 'from-orange-500 to-pink-500',
            };
            const IconComp = iconCfg.icon;
            const barDelay = index * 0.08;

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl p-[1px] bg-gradient-to-r from-gray-200/90 via-gray-200/70 to-gray-200/90 dark:from-gray-700 dark:via-gray-700/80 dark:to-gray-700 hover:from-orange-400 hover:via-pink-500 hover:to-purple-500 shadow-md hover:shadow-xl hover:shadow-orange-500/10 transition-all"
              >
                <div className="rounded-[15px] p-5 bg-gray-50/90 dark:bg-gray-900/90 h-full">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <motion.div
                        whileHover={{ rotate: 10, scale: 1.08 }}
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${iconCfg.gradient} flex items-center justify-center text-white shadow-md flex-shrink-0`}
                      >
                        <IconComp size={20} />
                      </motion.div>

                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white truncate">
                          {skill.name}
                        </h3>
                        {skill.tagline && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                            {skill.tagline}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-sm font-extrabold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent tabular-nums">
                        <AnimatedPercent
                          target={skill.level}
                          active={isInView}
                          delayMs={index * 70}
                        />
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-sm">
                        {skill.tier || 'Expert'}
                      </span>
                    </div>
                  </div>

                  {/* Animated Dynamic Progress Track */}
                  <div className="relative h-2.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: isInView ? `${skill.level}%` : 0 }}
                      transition={{ duration: 1.15, delay: barDelay, ease: 'easeOut' }}
                      className="relative h-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-full"
                    >
                      <motion.div
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          repeatDelay: 0.8,
                          ease: 'easeInOut',
                        }}
                        className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {highlights.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="relative overflow-hidden text-center p-4 sm:p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-200/80 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all"
            >
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color}`}
              />
              <div
                className={`w-12 h-12 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl shadow-md`}
              >
                {feature.icon}
              </div>
              <p className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                {feature.label}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {feature.sublabel}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
