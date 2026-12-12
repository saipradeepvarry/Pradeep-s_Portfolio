import { motion } from 'framer-motion';
import { FaAngleRight } from 'react-icons/fa';
import { personalInfo, aboutMe } from '../data/portfolioData';
import DynamicAge from './DynamicAge';

const About = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const infoItems = [
    [
      { label: 'Name', value: personalInfo.fullName },
      { label: 'Phone', value: personalInfo.phone },
      { label: 'City', value: personalInfo.city },
    ],
    [
      { label: 'Age', value: <DynamicAge dateOfBirth={personalInfo.dateOfBirth} /> },
      { label: 'Post Graduation', value: personalInfo.degree },
      { label: 'Email', value: personalInfo.email },
    ],
  ];

  return (
    <section id="about" className="py-20 px-6 lg:px-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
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
          {aboutMe}
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.h2
              whileHover={{ scale: 1.02 }}
              className="text-3xl md:text-4xl font-bold text-orange-500 mb-6"
            >
              Full-Stack Web Developer!
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
              {infoItems.map((column, colIndex) => (
                <div key={colIndex} className="space-y-4 min-w-0">
                  {column.map((item, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      whileHover={{ x: 10 }}
                      className="flex items-start gap-2 min-w-0"
                    >
                      <FaAngleRight className="text-orange-500 mt-1 flex-shrink-0" />
                      <div className="text-gray-700 dark:text-gray-300 min-w-0 break-words">
                        <strong className="font-semibold text-gray-900 dark:text-white">
                          {item.label}:
                        </strong>{' '}
                        <span className="[overflow-wrap:anywhere]">{item.value}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>

            <motion.a
              href={personalInfo.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block mt-8 px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold shadow-lg hover:shadow-orange-500/50 transition-all"
            >
              View Resume
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <motion.div
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-3xl blur-2xl opacity-20"
            ></motion.div>

            <motion.div
              whileHover={{ scale: 1.02, rotateY: 5 }}
              className="relative bg-white/10 dark:bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-2xl"
            >
              <div className="space-y-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 p-4 bg-white/6 dark:bg-white/4 backdrop-blur-md rounded-xl border border-white/6 shadow-neon"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    🚀
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Passionate Developer
                    </h3>
                    <p className="text-sm text-gray-700 dark:text-gray-400">
                      Building amazing web experiences
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 p-4 bg-white/6 dark:bg-white/4 backdrop-blur-md rounded-xl border border-white/6 shadow-neon"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    💡
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Problem Solver
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Creative solutions for complex challenges
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center gap-4 p-4 bg-white/6 dark:bg-white/4 backdrop-blur-md rounded-xl border border-white/6 shadow-neon"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    🎯
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      Detail Oriented
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Perfection in every pixel
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
