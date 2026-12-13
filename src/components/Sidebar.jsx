import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FaAward,
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFileAlt,
  FaGithub,
  FaHome,
  FaInstagram,
  FaLinkedin,
  FaUser,
} from 'react-icons/fa';
import { experiences, personalInfo, socialLinks } from '../data/portfolioData';
import { useActiveSection } from '../hooks/useActiveSection';
import { useCurrentDate } from '../hooks/useCurrentDate';
import ProfileAvatar from './ProfileAvatar';

const Sidebar = () => {
  const activeSection = useActiveSection();
  const currentDate = useCurrentDate();
  const currentRole = experiences[0];
  const headerRef = useRef(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { stiffness: 200, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [8, -8]);
  const rotateY = useTransform(smoothX, [0, 1], [-8, 8]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.16), transparent 65%)`;

  const handleHeaderMove = (e) => {
    const el = headerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleHeaderLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: FaHome },
    { id: 'about', label: 'About Me', icon: FaUser },
    { id: 'experience', label: 'Experience', icon: FaBriefcase },
    { id: 'skills', label: 'Skills', icon: FaCode },
    { id: 'resume', label: 'Resume', icon: FaFileAlt },
    { id: 'portfolio', label: 'Achievements', icon: FaAward },
    { id: 'contact', label: 'Contact Me', icon: FaEnvelope },
  ];

  const socials = [
    {
      label: 'Instagram',
      icon: FaInstagram,
      link: socialLinks.instagram,
      hoverClass: 'hover:border-pink-500/70 hover:text-pink-400 hover:shadow-pink-500/30',
    },
    {
      label: 'LinkedIn',
      icon: FaLinkedin,
      link: socialLinks.linkedin,
      hoverClass: 'hover:border-blue-500/70 hover:text-blue-400 hover:shadow-blue-500/30',
    },
    {
      label: 'GitHub',
      icon: FaGithub,
      link: socialLinks.github,
      hoverClass: 'hover:border-gray-400/70 hover:text-white hover:shadow-white/20',
    },
    {
      label: 'Email',
      icon: FaEnvelope,
      link: socialLinks.email,
      hoverClass: 'hover:border-orange-500/70 hover:text-orange-400 hover:shadow-orange-500/30',
    },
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
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="hidden lg:flex fixed left-0 top-0 h-screen w-80 bg-gradient-to-b from-slate-950 via-gray-900 to-slate-950 text-white flex-col overflow-y-auto no-scrollbar z-40 border-r border-white/10 shadow-2xl"
    >
      {/* Subtle top ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-64 h-48 bg-gradient-to-b from-orange-500/15 via-pink-500/10 to-transparent blur-2xl"
      />

      <div className="relative z-10 p-5 flex-1 flex flex-col">
        {/* 3D Interactive Identity Card */}
        <div style={{ perspective: '900px' }} className="mb-4">
          <motion.div
            ref={headerRef}
            onMouseMove={handleHeaderMove}
            onMouseLeave={handleHeaderLeave}
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15 }}
            style={{
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }}
            className="relative rounded-2xl p-4 bg-white/[0.03] border border-white/10 shadow-xl text-center overflow-hidden"
          >
            {/* Cursor spotlight glare */}
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg }}
              className="pointer-events-none absolute inset-0 z-10"
            />

            {/* 3D Floating Avatar + Orbiting Gyro Ring */}
            <div
              style={{ transform: 'translateZ(26px)', transformStyle: 'preserve-3d' }}
              className="relative inline-flex items-center justify-center"
            >
              <div
                aria-hidden="true"
                style={{ transformStyle: 'preserve-3d', transform: 'rotateX(72deg) rotateY(14deg)' }}
                className="pointer-events-none absolute -inset-3"
              >
                <motion.div
                  animate={{ rotateZ: 360 }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-full rounded-full border border-dashed border-orange-400/50"
                />
              </div>
              <ProfileAvatar sizeClass="w-32 h-32" shiftClass="translate-x-2" />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              style={{ transform: 'translateZ(20px)' }}
              className="relative z-20 text-2xl font-extrabold mt-3 tracking-tight"
            >
              <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                {personalInfo.firstName}
              </span>{' '}
              <span className="text-white">{personalInfo.lastName}</span>
            </motion.h1>

            {/* Live Current Role Badge */}
            <div
              style={{ transform: 'translateZ(16px)' }}
              className="relative z-20 mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-300"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {currentRole.position} @ {currentRole.company}
              </span>
            </div>

            {/* 3D Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              style={{ transform: 'translateZ(22px)', transformStyle: 'preserve-3d' }}
              className="relative z-20 flex justify-center gap-2.5 mt-3.5"
            >
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  whileHover={{ y: -4, rotateX: 14, rotateY: -14, scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className={`w-9 h-9 rounded-xl bg-white/5 border border-white/10 text-gray-300 flex items-center justify-center shadow-md transition-colors ${social.hoverClass}`}
                >
                  <social.icon size={15} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* 3D Gliding Section Navigation */}
        <nav className="space-y-1 flex-1" style={{ perspective: '700px' }}>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                whileHover={{ x: 5, rotateY: 5, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                style={{ transformStyle: 'preserve-3d' }}
                className={`group relative w-full flex items-center justify-between px-3.5 py-2 rounded-xl transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebarActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 shadow-lg shadow-orange-500/25"
                  />
                )}

                <span className="relative z-10 flex items-center gap-3">
                  <motion.span
                    animate={{ rotateY: isActive ? 360 : 0 }}
                    transition={{ duration: 0.55 }}
                    className="inline-flex"
                  >
                    <item.icon
                      size={15}
                      className={
                        isActive
                          ? 'text-white'
                          : 'text-gray-400 group-hover:text-orange-400 transition-colors'
                      }
                    />
                  </motion.span>
                  <span className="font-medium text-sm">{item.label}</span>
                </span>

                <span
                  aria-hidden="true"
                  className={`relative z-10 w-1.5 h-1.5 rounded-full transition-all ${
                    isActive
                      ? 'bg-white scale-100'
                      : 'bg-orange-400/0 group-hover:bg-orange-400/70 scale-75'
                  }`}
                />
              </motion.button>
            );
          })}
        </nav>

        {/* 3D Quick Resume Action */}
        <div style={{ perspective: '700px' }}>
          <motion.a
            href={personalInfo.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2, rotateX: 6 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-gradient-to-r hover:from-orange-500/20 hover:to-pink-500/20 border border-white/10 hover:border-orange-400/50 text-xs font-semibold text-gray-200 transition-all shadow-sm"
          >
            <FaFileAlt size={12} className="text-orange-400" />
            <span>View Resume</span>
            <FaExternalLinkAlt size={10} className="text-gray-400" />
          </motion.a>
        </div>
      </div>

      <footer className="relative z-10 px-4 py-3 text-center text-[11px] text-gray-400 border-t border-white/10 bg-black/20">
        <p>&copy; {currentDate.getFullYear()} {personalInfo.name}</p>
        <p className="text-gray-500 mt-0.5">Designed By {personalInfo.name}</p>
      </footer>
    </motion.aside>
  );
};

export default Sidebar;
