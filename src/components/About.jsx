import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FaBirthdayCake,
  FaBriefcase,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFileAlt,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhone,
  FaUser,
} from 'react-icons/fa';
import {
  aboutMe,
  certifications,
  experiences,
  personalInfo,
  projects,
} from '../data/portfolioData';
import { calculateTotalExperience } from '../utils/dateUtils';
import { useCurrentDate } from '../hooks/useCurrentDate';
import DynamicAge from './DynamicAge';

const About = () => {
  const cardRef = useRef(null);
  const currentDate = useCurrentDate();
  const currentRole = experiences[0];
  const totalExperience = calculateTotalExperience(experiences, currentDate);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 200, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [0, 1], [-6, 6]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.25), transparent 60%)`;

  const handleCardMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleCardLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const infoItems = [
    { icon: FaUser, label: 'Name', value: personalInfo.fullName },
    {
      icon: FaBirthdayCake,
      label: 'Age',
      value: <DynamicAge dateOfBirth={personalInfo.dateOfBirth} suffix=" yrs" />,
    },
    { icon: FaPhone, label: 'Phone', value: personalInfo.phone },
    { icon: FaEnvelope, label: 'Email', value: personalInfo.email },
    { icon: FaMapMarkerAlt, label: 'City', value: personalInfo.city },
    { icon: FaGraduationCap, label: 'Post Graduation', value: personalInfo.degree },
  ];

  const quickStats = [
    {
      label: 'Experience',
      value: totalExperience.formatted,
      gradient: 'from-orange-500 to-pink-500',
    },
    {
      label: 'Projects Built',
      value: `${projects.length}+`,
      gradient: 'from-pink-500 to-purple-500',
    },
    {
      label: 'Certifications',
      value: `${certifications.length}`,
      gradient: 'from-emerald-500 to-teal-500',
    },
  ];

  const pillars = [
    {
      emoji: '🚀',
      title: 'Analytical Operations',
      subtitle: `${currentRole.position} at ${currentRole.company} · Benefits & Retirement Services`,
      gradient: 'from-orange-500 to-pink-500',
    },
    {
      emoji: '💻',
      title: 'Full-Stack Engineering',
      subtitle: 'Building scalable apps with React, Node.js, MongoDB & AI',
      gradient: 'from-pink-500 to-purple-500',
    },
    {
      emoji: '💡',
      title: 'Problem Solver',
      subtitle: 'Creative, structured solutions for complex challenges',
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      emoji: '🎯',
      title: 'Detail Oriented',
      subtitle: 'Clean architecture & perfection in every pixel',
      gradient: 'from-emerald-500 to-teal-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="about"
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
              About Me
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-sm">
            <FaBriefcase className="text-orange-500 flex-shrink-0" size={13} />
            <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200">
              {currentRole.position} @ {currentRole.company}
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-10"
        >
          {aboutMe}
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-start"
        >
          {/* Left Column: Bio, Personal Details & Live Stats */}
          <motion.div variants={itemVariants} className="xl:col-span-7 space-y-6 min-w-0">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                Full-Stack Developer &amp; Associate Analyst
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Bridging business operations at {currentRole.company} with modern full-stack web &amp; AI development.
              </p>
            </div>

            {/* Personal Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {infoItems.map((item) => (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/70 border border-gray-200/80 dark:border-gray-700/80 shadow-sm hover:border-orange-400/60 transition-all min-w-0"
                >
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                    <item.icon size={13} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {item.label}
                    </p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5 [overflow-wrap:anywhere]">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Live Career Counters */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-1">
              {quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-3 sm:p-4 bg-gray-50 dark:bg-gray-900/70 border border-gray-200/80 dark:border-gray-700/80 text-center shadow-sm"
                >
                  <p
                    className={`text-lg sm:text-2xl font-extrabold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                href={personalInfo.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold text-sm shadow-lg hover:shadow-orange-500/40 transition-all"
              >
                <FaFileAlt size={13} />
                <span>View Resume</span>
                <FaExternalLinkAlt size={10} />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 hover:border-orange-400 shadow-sm transition-all"
              >
                <FaPaperPlane size={12} className="text-orange-500" />
                <span>Let&apos;s Connect</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Pillars Card */}
          <motion.div
            variants={itemVariants}
            style={{ perspective: 1100 }}
            className="xl:col-span-5 relative"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 3, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 rounded-3xl blur-2xl opacity-20"
            />

            <motion.div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-orange-400/70 via-pink-500/60 to-purple-500/70 shadow-2xl"
            >
              <div className="relative rounded-[22px] p-5 sm:p-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl overflow-hidden">
                <motion.div
                  aria-hidden="true"
                  style={{ background: glareBg }}
                  className="pointer-events-none absolute inset-0 z-10"
                />

                <div className="relative z-20 space-y-3.5">
                  {pillars.map((pillar) => (
                    <motion.div
                      key={pillar.title}
                      whileHover={{ x: 4, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                      className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/90 border border-gray-200/80 dark:border-gray-700/80 shadow-sm hover:border-orange-400/60 transition-all"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center text-white text-xl shadow-md flex-shrink-0`}
                      >
                        {pillar.emoji}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                          {pillar.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug mt-0.5">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
