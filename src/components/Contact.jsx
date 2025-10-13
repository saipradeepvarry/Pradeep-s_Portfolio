import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { FaEnvelope, FaPhone, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

const Contact = () => {
  const typedRef = useRef(null);
  const typedInstanceRef = useRef(null);

  useEffect(() => {
    if (typedRef.current && !typedInstanceRef.current) {
      typedInstanceRef.current = new Typed(typedRef.current, {
        strings: ['together!!'],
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
  const contactItems = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`,
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: personalInfo.phone,
      link: `tel:${personalInfo.phone}`,
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: FaInstagram,
      label: 'Instagram',
      value: 'pradeepsai799',
      link: 'https://www.instagram.com/pradeepsai799/',
      color: 'from-pink-500 to-purple-500',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: personalInfo.location,
      link: null,
      color: 'from-blue-500 to-cyan-500',
    },
  ];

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

  return (
  <section id="contact" className="pt-12 py-20 px-6 lg:px-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Contact Me
          </h1>
          <div className="w-40 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full mb-8"></div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-12"
        >
          Thank you for exploring my portfolio! If you have any inquiries, collaboration proposals, or
          just want to connect, I'd love to hear from you. Feel free to reach out through any of the
          following channels:
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6 min-h-[340px] md:min-h-[420px] lg:min-h-[480px]"
          >
            {contactItems.map((item, index) => (
              <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.03, x: 10 }}
                    className="flex items-start gap-4 p-6 bg-white dark:bg-gray-800/60 backdrop-blur-md rounded-2xl border border-gray-100 dark:border-white/6 transition-all"
                  >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className={`w-14 h-14 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center text-white shadow-lg flex-shrink-0`}
                >
                  <item.icon size={24} />
                </motion.div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {item.label}
                  </h4>
                  {item.link ? (
                    <motion.a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ x: 5 }}
                      className="text-gray-700 dark:text-gray-200 hover:text-teal-500 dark:hover:text-teal-300 transition-colors break-all"
                    >
                      {item.value}
                    </motion.a>
                  ) : (
                    <p className="text-gray-700 dark:text-gray-200">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl h-[340px] md:h-[420px] lg:h-[480px]"
          >
            {/* decorative background behind the iframe */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/14 to-pink-500/14 -z-10 pointer-events-none"></div>

            {/* small overlay card with quick actions */}
            <div className="absolute top-4 left-4 z-30">
              <div className="bg-white/6 dark:bg-white/4 backdrop-blur-md rounded-xl px-4 py-2 shadow-lg border border-white/6">
                <p className="text-sm font-medium text-white">Location</p>
                <a
                  href={personalInfo.mapEmbed}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-teal-300 underline"
                >
                  Open in Maps
                </a>
              </div>
            </div>

            <iframe
              title="Sai Pradeep location map"
              src={personalInfo.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl relative z-20"
            ></iframe>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 italic text-lg mb-6">
            I'm open to discussing new projects, professional opportunities, or even just engaging in
            conversations about our shared interests. Whether you prefer email, social media, or a
            traditional phone call, I am responsive and look forward to connecting with you.
          </p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-block bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 p-1 rounded-2xl shadow-2xl"
          >
            <div className="bg-white dark:bg-gray-900 rounded-xl px-8 py-6">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                Let's turn ideas into reality and create something meaningful{' '}
                <span className="text-orange-500 font-bold">
                  <span ref={typedRef}></span>
                </span>
              </h3>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { emoji: '💼', label: 'Open to Work' },
            { emoji: '🤝', label: 'Collaboration' },
            { emoji: '💡', label: 'Innovation' },
            { emoji: '🚀', label: 'Growth' },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
            >
              <div className="text-4xl mb-2">{item.emoji}</div>
              <p className="font-semibold text-gray-900 dark:text-white">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
