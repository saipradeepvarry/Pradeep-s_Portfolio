import { motion } from 'framer-motion';
import { education, trainings } from '../data/portfolioData';

const Resume = () => {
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

  return (
    <section id="resume" className="py-20 px-6 lg:px-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Resume
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mb-8"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-12"
        >
          In my resume, I have incorporated a comprehensive section dedicated to "Studies, 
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
          , where I elaborated on the various proficiencies, certifications, and notable accomplishments I have acquired throughout my academic and professional journey. This section serves as a showcase of my competencies, validated expertise, and successful endeavors, demonstrating my capabilities and potential value to potential employers or academic institutions.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12">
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
                  <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-pink-500 ring-4 ring-white dark:ring-gray-900"></div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700"
                  >
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {t.title}
                    </h3>

                    <div className="flex items-center gap-3 mb-3">
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        animate={{ scale: [1, 1.03, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-block px-4 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-full text-sm font-semibold shadow-lg"
                      >
                        {t.period}
                      </motion.span>

                      {t.duration && (
                        <span className="text-sm text-gray-600 dark:text-gray-400">{t.duration}</span>
                      )}

                      {t.grade && (
                        <span className="text-sm text-gray-600 dark:text-gray-400">• Grade: {t.grade}</span>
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
                          <span className="text-pink-500 mt-1">•</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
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
