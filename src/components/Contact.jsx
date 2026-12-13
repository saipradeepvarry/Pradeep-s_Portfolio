import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import {
  FaCheck,
  FaClock,
  FaCopy,
  FaEnvelope,
  FaExternalLinkAlt,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaPaperPlane,
} from 'react-icons/fa';
import { personalInfo, socialLinks } from '../data/portfolioData';

const Contact = () => {
  const typedRef = useRef(null);
  const typedInstanceRef = useRef(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const copyTimerRef = useRef(null);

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
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopiedKey(null);
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; link action remains available.
    }
  };

  const contactItems = [
    {
      key: 'email',
      icon: FaEnvelope,
      label: 'Email',
      value: personalInfo.email,
      link: `mailto:${personalInfo.email}`,
      copyValue: personalInfo.email,
      color: 'from-orange-500 to-pink-500',
    },
    {
      key: 'phone',
      icon: FaPhone,
      label: 'Phone',
      value: personalInfo.phone,
      link: `tel:${personalInfo.phone}`,
      copyValue: personalInfo.phone,
      color: 'from-emerald-500 to-teal-500',
    },
    {
      key: 'instagram',
      icon: FaInstagram,
      label: 'Instagram',
      value: '@pradeepsai799',
      link: socialLinks.instagram,
      color: 'from-pink-500 to-purple-500',
    },
    {
      key: 'location',
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: personalInfo.location,
      link: null,
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  const highlights = [
    {
      emoji: '💼',
      label: 'Open to Connect',
      sublabel: 'Professional Inquiries',
      gradient: 'from-orange-500 to-amber-500',
    },
    {
      emoji: '🤝',
      label: 'Collaboration',
      sublabel: 'Cross-functional Teams',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      emoji: '💡',
      label: 'Innovation',
      sublabel: 'Creative Solutions',
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      emoji: '🚀',
      label: 'Growth',
      sublabel: 'Continuous Learning',
      gradient: 'from-emerald-500 to-teal-500',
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
    <section
      id="contact"
      className="relative pt-16 py-16 md:py-20 px-4 sm:px-6 lg:px-10 xl:px-20 bg-gray-50 dark:bg-gray-900 overflow-x-hidden"
    >
      {/* Subtle decorative ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-24 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -right-24 w-72 h-72 rounded-full bg-pink-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Contact Me
            </h1>
            <div className="w-40 h-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-white dark:bg-gray-800 border border-emerald-200 dark:border-emerald-700/60 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200">
              Available for Networking & Projects
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-10"
        >
          Thank you for exploring my portfolio! If you have any inquiries, collaboration proposals, or
          just want to connect, I&apos;d love to hear from you. Feel free to reach out through any of the
          following channels:
        </motion.p>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-10 xl:gap-12 items-stretch">
          {/* Contact Channel Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-between gap-4"
          >
            {contactItems.map((item) => {
              const isCopied = copiedKey === item.key;
              return (
                <motion.div
                  key={item.key}
                  variants={itemVariants}
                  whileHover={{ y: -3, x: 4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="group relative rounded-2xl p-[1px] bg-gradient-to-r from-gray-200/90 via-gray-200/70 to-gray-200/90 dark:from-gray-700/80 dark:via-gray-700/60 dark:to-gray-700/80 hover:from-orange-400 hover:via-pink-500 hover:to-purple-500 shadow-md hover:shadow-xl hover:shadow-orange-500/10 transition-all"
                >
                  <div className="flex items-center gap-4 p-4 sm:p-5 bg-white dark:bg-gray-800/95 backdrop-blur-md rounded-[15px]">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.08 }}
                      transition={{ duration: 0.2 }}
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg flex-shrink-0`}
                    >
                      <item.icon size={22} />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-0.5">
                        {item.label}
                      </h4>
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white hover:text-orange-500 dark:hover:text-orange-400 transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                          {item.value}
                        </p>
                      )}
                    </div>

                    {item.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.key, item.copyValue)}
                        aria-label={`Copy ${item.label}`}
                        title={`Copy ${item.label}`}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all flex-shrink-0 ${
                          isCopied
                            ? 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700'
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-orange-400 hover:text-orange-500 dark:bg-gray-900/70 dark:text-gray-300 dark:border-gray-700 dark:hover:border-orange-400'
                        }`}
                      >
                        {isCopied ? <FaCheck size={11} /> : <FaCopy size={11} />}
                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Framed Interactive Map Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative p-[1.5px] rounded-2xl bg-gradient-to-br from-orange-400/70 via-pink-500/60 to-purple-500/70 shadow-2xl hover:shadow-orange-500/15 transition-shadow min-h-[380px] md:min-h-[430px] lg:min-h-full flex flex-col"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 opacity-15 group-hover:opacity-25 blur-xl transition-opacity -z-10"
            />

            <div className="relative isolate flex-1 flex flex-col rounded-[15px] overflow-hidden bg-white dark:bg-gray-900">
              {/* Top Location Bar (cleanly above map without covering Google Maps controls) */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200/80 dark:border-gray-800">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 text-white shadow-md flex-shrink-0">
                    <FaMapMarkerAlt size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                        {personalInfo.city}, Andhra Pradesh
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Live
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      India · Interactive Map
                    </p>
                  </div>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    personalInfo.location
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs font-semibold shadow-sm hover:shadow-md hover:shadow-orange-500/25 transition-all flex-shrink-0"
                >
                  <span>Open in Maps</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              </div>

              {/* Embedded Map Viewport */}
              <div className="relative flex-1 min-h-[260px] md:min-h-[310px] bg-gray-100 dark:bg-gray-800 overflow-hidden">
                <iframe
                  title="Sai Pradeep location map"
                  src={personalInfo.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[260px] md:min-h-[310px] dark:invert-[0.88] dark:hue-rotate-180 dark:contrast-[0.92] transition-[filter] duration-300"
                ></iframe>
              </div>

              {/* Bottom Address & Timezone Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-gray-50 dark:bg-gray-800/80 border-t border-gray-200/80 dark:border-gray-800 text-xs text-gray-600 dark:text-gray-300">
                <span className="truncate font-medium">{personalInfo.location}</span>
                <span className="inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400 flex-shrink-0">
                  <FaClock size={11} className="text-orange-500" />
                  IST (UTC+5:30)
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive CTA Spotlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <p className="text-center text-gray-600 dark:text-gray-400 italic text-base sm:text-lg max-w-3xl mx-auto mb-8">
            I&apos;m open to discussing new projects, professional opportunities, or even just engaging in
            conversations about our shared interests. Whether you prefer email, social media, or a
            traditional phone call, I am responsive and look forward to connecting with you.
          </p>

          <div className="relative max-w-4xl mx-auto">
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 opacity-25 blur-xl"
            />
            <motion.div
              whileHover={{ y: -3 }}
              className="relative bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 p-[2px] rounded-2xl shadow-2xl"
            >
              <div className="bg-white dark:bg-gray-900 rounded-[14px] px-6 py-8 sm:px-10 text-center">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-snug">
                  Let&apos;s turn ideas into reality and create something meaningful{' '}
                  <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                    <span ref={typedRef}></span>
                  </span>
                </h3>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <motion.a
                    href={socialLinks.email}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold text-sm shadow-lg hover:shadow-orange-500/30 transition-all"
                  >
                    <FaPaperPlane size={13} />
                    <span>Send an Email</span>
                  </motion.a>

                  <motion.a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 hover:border-blue-500 font-semibold text-sm shadow-sm transition-all"
                  >
                    <FaLinkedin size={15} className="text-blue-600 dark:text-blue-400" />
                    <span>Connect on LinkedIn</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Highlight Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {highlights.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -6, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="group relative overflow-hidden text-center p-5 sm:p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200/80 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all"
            >
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient}`}
              />
              <div
                className={`w-12 h-12 mx-auto mb-3 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center text-2xl shadow-md`}
              >
                {item.emoji}
              </div>
              <p className="font-bold text-sm sm:text-base text-gray-900 dark:text-white">
                {item.label}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {item.sublabel}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
