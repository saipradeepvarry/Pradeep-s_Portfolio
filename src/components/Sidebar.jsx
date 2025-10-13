import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope, FaHome, FaUser, FaBriefcase } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';

const Sidebar = () => {
  const activeSection = useActiveSection();

  const navItems = [
    { id: 'home', label: 'Home', icon: FaHome },
    { id: 'about', label: 'About me', icon: FaUser },
    { id: 'portfolio', label: 'Achievements', icon: FaBriefcase },
    { id: 'contact', label: 'Contact Me', icon: FaEnvelope },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="hidden lg:flex fixed left-0 top-0 h-screen w-80 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex-col overflow-y-auto z-40 shadow-2xl"
    >
      <div className="p-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="relative inline-block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full blur-lg opacity-50"></div>
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="relative w-40 h-40 rounded-full mx-auto border-4 border-orange-500 object-cover shadow-xl"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold mt-6 mb-2"
          >
            <span className="text-orange-500">{personalInfo.firstName}</span>{' '}
            {personalInfo.lastName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-3 mt-4"
          >
            {[
              { icon: FaInstagram, link: socialLinks.instagram, color: 'hover:bg-pink-600' },
              { icon: FaLinkedin, link: socialLinks.linkedin, color: 'hover:bg-blue-600' },
              { icon: FaGithub, link: socialLinks.github, color: 'hover:bg-gray-600' },
              { icon: FaEnvelope, link: socialLinks.email, color: 'hover:bg-red-600' },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 360 }}
                whileTap={{ scale: 0.9 }}
                className={`w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center transition-all ${social.color}`}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <nav className="space-y-2">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => scrollToSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
              whileHover={{ x: 10 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: activeSection === item.id ? 360 : 0 }}
                transition={{ duration: 0.5 }}
              >
                <item.icon size={20} />
              </motion.div>
              <span className="font-medium">{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-auto p-6 text-center text-sm text-gray-400 border-t border-gray-700"
      >
        <p>&copy; Copyright 2023</p>
        <p className="mt-1">Designed By Sai Pradeep</p>
      </motion.footer>
    </motion.aside>
  );
};

export default Sidebar;
