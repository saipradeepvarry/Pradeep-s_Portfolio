import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBriefcase,
  FaCalendarAlt,
  FaChevronDown,
  FaChevronUp,
  FaClock,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { experiences } from '../data/portfolioData';
import {
  calculateExperienceDuration,
  calculateTotalExperience,
  formatEmploymentPeriod,
} from '../utils/dateUtils';
import { useCurrentDate } from '../hooks/useCurrentDate';
import CompanyLogo from './CompanyLogo';

const DESCRIPTION_TRUNCATE_LENGTH = 150;

function truncateAtWordBoundary(text, maxLength) {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}...`;
}

const ExpandableDescription = ({ text, defaultExpanded = false }) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const needsTruncation = text.length > DESCRIPTION_TRUNCATE_LENGTH;

  const displayedText =
    expanded || !needsTruncation
      ? text
      : truncateAtWordBoundary(text, DESCRIPTION_TRUNCATE_LENGTH);

  return (
    <div className="mt-4">
      <AnimatePresence initial={false} mode="wait">
        <motion.p
          key={expanded ? 'expanded' : 'collapsed'}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed"
        >
          {displayedText}
        </motion.p>
      </AnimatePresence>

      {needsTruncation && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-500 hover:text-pink-500 dark:text-orange-400 dark:hover:text-pink-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded"
        >
          <span>{expanded ? 'Show less' : 'See more'}</span>
          {expanded ? <FaChevronUp size={11} /> : <FaChevronDown size={11} />}
        </button>
      )}
    </div>
  );
};

const Experience = () => {
  const currentDate = useCurrentDate();
  const totalExperience = calculateTotalExperience(experiences, currentDate);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="experience"
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-10 xl:px-20 bg-gray-50 dark:bg-gray-900 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Experience
            </h1>
            <div className="w-36 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start md:self-auto px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
            <FaClock className="text-orange-500 flex-shrink-0" size={14} />
            <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">
              Total Experience:
            </span>
            <span className="text-xs sm:text-sm font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              {totalExperience.formatted}
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-12"
        >
          My professional journey across business operations, project coordination, and frontend web
          development—with live, dynamically updated career milestones.
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative pl-6 sm:pl-10 space-y-8"
        >
          {/* Vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-orange-500 via-pink-500 to-purple-500/40 rounded-full"
          />

          {experiences.map((exp) => {
            const duration = calculateExperienceDuration(
              exp.startDate,
              exp.endDate,
              currentDate
            );
            const periodLabel = formatEmploymentPeriod(exp.startDate, exp.endDate);
            const locationLine = [exp.location, exp.workMode]
              .filter(Boolean)
              .join(' · ');

            return (
              <motion.article
                key={exp.id}
                variants={itemVariants}
                className="relative"
              >
                {/* Timeline node */}
                <div
                  aria-hidden="true"
                  className="absolute -left-6 sm:-left-10 top-6 flex items-center justify-center w-4 sm:w-7 h-4 sm:h-7"
                >
                  {duration.isCurrent ? (
                    <span className="relative flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-gradient-to-r from-orange-500 to-emerald-500 ring-4 ring-gray-50 dark:ring-gray-900"></span>
                    </span>
                  ) : (
                    <span className="inline-flex rounded-full h-3.5 w-3.5 bg-pink-500 ring-4 ring-gray-50 dark:ring-gray-900"></span>
                  )}
                </div>

                {/* Experience card */}
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className={`rounded-2xl p-5 sm:p-7 transition-all bg-white dark:bg-gray-800 ${
                    duration.isCurrent
                      ? 'border-2 border-orange-400/70 dark:border-orange-500/50 shadow-xl shadow-orange-500/5 hover:shadow-2xl hover:shadow-orange-500/10'
                      : 'border border-gray-200/80 dark:border-gray-700 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {/* Header: logo, title, company, and Present badge */}
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <CompanyLogo
                      logoKey={exp.logoKey}
                      logoUrl={exp.logoUrl}
                      company={exp.company}
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white leading-snug">
                            {exp.position}
                          </h2>
                          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:text-base text-gray-700 dark:text-gray-200 font-medium">
                            <span>{exp.company}</span>
                            <span aria-hidden="true" className="text-gray-400">
                              ·
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-gray-600 dark:text-gray-300 font-normal">
                              <FaBriefcase className="text-orange-500" size={12} />
                              {exp.employmentType}
                            </span>
                          </div>
                        </div>

                        {duration.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/60 flex-shrink-0">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            Present
                          </span>
                        )}
                      </div>

                      {/* Period, dynamic duration, and location metadata */}
                      <div className="mt-3 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-x-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex flex-wrap items-center gap-2">
                          <FaCalendarAlt className="text-orange-500 flex-shrink-0" size={12} />
                          <span>{periodLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              duration.isCurrent
                                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-sm'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200'
                            }`}
                          >
                            {duration.formatted}
                          </span>
                        </div>

                        {locationLine && (
                          <div className="flex items-center gap-1.5">
                            <FaMapMarkerAlt className="text-pink-500 flex-shrink-0" size={12} />
                            <span>{locationLine}</span>
                          </div>
                        )}
                      </div>

                      {/* Description (expandable / collapsible) */}
                      <ExpandableDescription
                        text={exp.description}
                        defaultExpanded={duration.isCurrent}
                      />

                      {/* Skills badges */}
                      {exp.skills && exp.skills.length > 0 && (
                        <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/70">
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-3 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 dark:bg-gray-700/80 dark:text-orange-300 border border-orange-200/70 dark:border-gray-600/70 hover:border-orange-400 dark:hover:border-orange-400 transition-colors"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
