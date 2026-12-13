import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

/**
 * Reusable circular headshot avatar with gradient double-ring frame
 * and automatic Google Drive thumbnail fallback.
 */
const ProfileAvatar = ({ sizeClass = 'w-40 h-40', shiftClass = 'translate-x-1.5' }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.25 }}
      className="relative inline-block group"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-1.5 bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-500 rounded-full blur-lg opacity-55 group-hover:opacity-85 transition-opacity"
      />
      <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-orange-500 via-pink-500 to-purple-500 shadow-2xl">
        <div className="p-[3px] rounded-full bg-gray-900">
          <div className={`${sizeClass} rounded-full overflow-hidden bg-slate-900`}>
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
              className={`w-full h-full object-cover object-[50%_43%] scale-[2.05] origin-center ${shiftClass}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileAvatar;
