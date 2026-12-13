import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBriefcase,
  FaCalendarAlt,
  FaDownload,
  FaExternalLinkAlt,
  FaEye,
  FaFileAlt,
  FaGraduationCap,
  FaLaptopCode,
  FaStar,
  FaTimes,
} from 'react-icons/fa';
import { education, experiences, personalInfo, trainings } from '../data/portfolioData';
import { calculateTotalExperience } from '../utils/dateUtils';
import { useCurrentDate } from '../hooks/useCurrentDate';

const Resume = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [previewLoaded, setPreviewLoaded] = useState(false);

  useEffect(() => {
    if (!showPreview) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowPreview(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showPreview]);
  const currentDate = useCurrentDate();
  const totalExperience = calculateTotalExperience(experiences, currentDate);
  const currentRole = experiences[0];
  const latestEducation = education[0];
  const coreTraining = trainings[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const resumeHighlights = [
    {
      icon: FaBriefcase,
      label: 'Current Role',
      value: `${currentRole.position} · ${currentRole.company}`,
      accent: 'from-orange-500 to-pink-500',
    },
    {
      icon: FaCalendarAlt,
      label: 'Total Experience',
      value: totalExperience.formatted,
      accent: 'from-emerald-500 to-teal-500',
    },
    {
      icon: FaGraduationCap,
      label: 'Post Graduation',
      value: `${personalInfo.degree} (${latestEducation.period})`,
      accent: 'from-blue-500 to-indigo-500',
    },
    {
      icon: FaLaptopCode,
      label: 'Core Training',
      value: `${coreTraining.title} (${coreTraining.period})`,
      accent: 'from-pink-500 to-purple-500',
    },
  ];

  return (
    <section id="resume" className="py-16 md:py-20 px-4 sm:px-6 lg:px-10 xl:px-20 bg-gray-50 dark:bg-gray-900 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Resume
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              href={personalInfo.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold text-sm shadow-lg hover:shadow-orange-500/30 transition-all"
            >
              <FaFileAlt size={14} />
              <span>View Resume</span>
              <FaExternalLinkAlt size={11} />
            </motion.a>

            <motion.a
              href={personalInfo.resumeDownloadLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 hover:border-orange-400 dark:hover:border-orange-500 font-semibold text-sm shadow-sm transition-all"
            >
              <FaDownload size={13} className="text-orange-500" />
              <span>Download PDF</span>
            </motion.a>

            {personalInfo.resumePreviewLink && (
              <motion.button
                type="button"
                onClick={() => {
                  setPreviewLoaded(false);
                  setShowPreview(true);
                }}
                aria-expanded={showPreview}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm border transition-all shadow-sm bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border-gray-200 dark:border-gray-700 hover:border-pink-400 dark:hover:border-pink-500"
              >
                <FaEye size={14} className="text-pink-500" />
                <span>Quick Preview</span>
              </motion.button>
            )}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8"
        >
          In my resume, I have incorporated a comprehensive section dedicated to &ldquo;Studies,
          <button
            type="button"
            onClick={() => scrollTo('certifications')}
            className="text-orange-500 underline font-semibold mx-1"
          >
            Certifications
          </button>
          , and
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="text-orange-500 underline font-semibold mx-1"
          >
            Projects
          </button>
          &rdquo;, where I elaborated on the various proficiencies, certifications, and notable accomplishments I have acquired throughout my academic and professional journey. This section serves as a showcase of my competencies, validated expertise, and successful endeavors, demonstrating my capabilities and potential value to potential employers or academic institutions.
        </motion.p>

        {/* Resume Spotlight / Snapshot Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 shadow-lg p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {resumeHighlights.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/60 border border-gray-100 dark:border-gray-700/70"
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-r ${item.accent} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}
                >
                  <item.icon size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5 leading-snug">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </motion.div>

        {/* Centered Quick Preview Modal (always visible on click + clear Close button) */}
        <AnimatePresence>
          {showPreview && personalInfo.resumePreviewLink && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPreview(false)}
              role="dialog"
              aria-modal="true"
              aria-label="Resume Quick Preview"
              className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 16 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl h-[86vh] flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-2xl"
              >
                {/* Modal Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 text-white flex items-center justify-center flex-shrink-0">
                      <FaFileAlt size={14} />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white truncate">
                        Resume Preview — {personalInfo.fullName}
                      </h2>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">
                        Press Esc or Close to return
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <a
                      href={personalInfo.resumeDownloadLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-700 hover:border-orange-400 transition-colors"
                    >
                      <FaDownload size={11} className="text-orange-500" />
                      <span className="hidden sm:inline">Download</span>
                    </a>

                    <a
                      href={personalInfo.resumeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-sm"
                    >
                      <span>Open in Drive</span>
                      <FaExternalLinkAlt size={10} />
                    </a>

                    <button
                      type="button"
                      onClick={() => setShowPreview(false)}
                      aria-label="Close resume preview"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-200 hover:bg-red-500 text-gray-800 hover:text-white dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-red-600 transition-colors"
                    >
                      <FaTimes size={13} />
                      <span>Close</span>
                    </button>
                  </div>
                </div>

                {/* Modal Iframe Area */}
                <div className="relative flex-1 bg-gray-100 dark:bg-gray-950">
                  {!previewLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center pointer-events-none">
                      <div className="w-10 h-10 rounded-full border-4 border-orange-500/30 border-t-orange-500 animate-spin" />
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                        Loading resume preview from Google Drive...
                      </p>
                    </div>
                  )}

                  <iframe
                    title={`${personalInfo.fullName} Resume Preview`}
                    src={personalInfo.resumePreviewLink}
                    onLoad={() => setPreviewLoaded(true)}
                    className="relative z-10 w-full h-full border-0"
                    allow="autoplay"
                  />
                </div>

                {/* Modal Footer Fallback */}
                <div className="px-4 sm:px-6 py-2.5 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span>
                    If the preview stays blank due to browser cookie or Drive sharing settings, open it directly in Drive.
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPreview(false)}
                    className="font-semibold text-orange-500 hover:text-pink-500"
                  >
                    Close Preview
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Education</h2>

            <div className="relative pl-8 border-l-2 border-orange-500 space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  className="relative"
                >
                  <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-orange-500 ring-4 ring-white dark:ring-gray-900"></div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700"
                  >
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {edu.degree}
                    </h3>

                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-semibold mb-3"
                    >
                      {edu.period}
                    </motion.span>

                    <p className="text-gray-700 dark:text-gray-300 font-medium italic mb-4">
                      {edu.institution}
                    </p>

                    <ul className="space-y-2">
                      {edu.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                        >
                          <span className="text-orange-500 mt-1">•</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Trainings</h2>

            <div className="relative pl-8 border-l-2 border-pink-500 space-y-8">
              {trainings.map((t, idx) => (
                <motion.div key={idx} variants={itemVariants} whileHover={{ x: 10 }} className="relative">
                  <div
                    className={`absolute -left-10 top-0 w-4 h-4 rounded-full ${
                      t.featured
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 ring-4 ring-orange-100 dark:ring-orange-950/70 shadow-md'
                        : 'bg-pink-500 ring-4 ring-white dark:ring-gray-900'
                    }`}
                  ></div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`relative overflow-hidden bg-white dark:bg-gray-800 rounded-xl p-6 transition-all ${
                      t.featured
                        ? 'border-2 border-orange-400/70 dark:border-orange-500/50 shadow-xl shadow-orange-500/10 hover:shadow-2xl hover:shadow-orange-500/15'
                        : 'border border-gray-100 dark:border-gray-700 shadow-lg hover:shadow-2xl'
                    }`}
                  >
                    {t.featured && (
                      <div
                        aria-hidden="true"
                        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500"
                      />
                    )}

                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {t.title}
                      </h3>

                      {t.badge && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-sm">
                          <FaStar size={10} />
                          {t.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-sm font-semibold ${
                          t.featured
                            ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-md'
                            : 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/50'
                        }`}
                      >
                        <FaCalendarAlt size={12} />
                        {t.period}
                      </motion.span>

                      {t.duration && (
                        <span className="text-sm text-gray-600 dark:text-gray-400">{t.duration}</span>
                      )}

                      {t.grade && (
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                          • Grade: {t.grade}
                        </span>
                      )}
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 font-medium italic mb-4">
                      {t.institution}
                    </p>

                    <ul className="space-y-2">
                      {t.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                        >
                          <span className={`${t.featured ? 'text-orange-500' : 'text-pink-500'} mt-1`}>•</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {t.tags && t.tags.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/70 flex flex-wrap gap-2">
                        {t.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 dark:bg-gray-700/80 dark:text-orange-300 border border-orange-200/70 dark:border-gray-600/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-block bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 p-1 rounded-2xl shadow-2xl"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl px-8 py-6">
              <p className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                Continuously Learning & Growing
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
