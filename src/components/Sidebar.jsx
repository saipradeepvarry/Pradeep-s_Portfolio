import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope, FaHome, FaUser, FaBriefcase, FaAward } from 'react-icons/fa';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';

const Sidebar = () => {
  const activeSection = useActiveSection();
  const sidebarActiveSection =
    activeSection === 'skills' || activeSection === 'resume' ? 'experience' : activeSection;

  const navItems = [
    { id: 'home', label: 'Home', icon: FaHome },
    { id: 'about', label: 'About me', icon: FaUser },
    { id: 'experience', label: 'Experience', icon: FaBriefcase },
    { id: 'portfolio', label: 'Achievements', icon: FaAward },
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
      <div className="p-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.25 }}
            className="relative inline-block group"
          >
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-500 rounded-full blur-lg opacity-55 group-hover:opacity-85 transition-opacity"></div>
            <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-500 shadow-2xl">
              <div className="p-[3px] rounded-full bg-gray-900">
                <div className="w-40 h-40 rounded-full overflow-hidden bg-slate-900">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    onError={(e) => {
                      if (
                        personalInfo.profileImageDriveUrl &&
                        e.currentTarget.src !== personalInfo.profileImageDriveUrl
                      ) {
                        e.currentTarget.src = personalInfo.profileImageDriveUrl;
                      }
                    }}
                    className="w-full h-full object-cover object-[47%_43%] scale-[2.05] origin-center"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold mt-4 mb-1"
          >
            <span className="text-orange-500">{personalInfo.firstName}</span>{' '}
            {personalInfo.lastName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-3 mt-3"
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
                className={`w-9 h-9 rounded-full bg-gray-700 flex items-center justify-center transition-all ${social.color}`}
              >
                <social.icon size={16} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <nav className="space-y-1.5">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              onClick={() => scrollToSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all ${
                sidebarActiveSection === item.id
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
              whileHover={{ x: 10 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: sidebarActiveSection === item.id ? 360 : 0 }}
                transition={{ duration: 0.5 }}
              >
                <item.icon size={18} />
              </motion.div>
              <span className="font-medium text-sm">{item.label}</span>
            </motion.button>
          ))}
        </nav>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-auto p-4 text-center text-xs text-gray-400 border-t border-gray-700"
      >
        <p>&copy; Copyright 2023</p>
        <p className="mt-1">Designed By Sai Pradeep</p>
      </motion.footer>
    </motion.aside>
  );
};

export default Sidebar;
