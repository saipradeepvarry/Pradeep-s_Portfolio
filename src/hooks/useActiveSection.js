import { useState, useEffect } from 'react';

export const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'resume', 'portfolio', 'contact'];

      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      const triggerOffset = Math.min(180, window.innerHeight * 0.3);
      let current = sections[0];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= triggerOffset) {
            current = section;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return activeSection;
};
