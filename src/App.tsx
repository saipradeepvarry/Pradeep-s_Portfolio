import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useDarkMode } from './hooks/useDarkMode';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import ScrollProgress from './components/ScrollProgress';
import ScrollButtons from './components/ScrollButtons';
import Loader from './components/Loader';

function App() {
  const [isDark, toggleDark] = useDarkMode();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3800);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <div className={`${isDark ? 'dark' : ''} font-poppins`}>
          <ScrollProgress />
          <Sidebar />
          <div className="lg:ml-80">
            <Navbar isDark={isDark} toggleDark={toggleDark} />
            <main className="bg-gray-50 dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Resume />
              <Portfolio />
              <Contact />
            </main>
          </div>
          <ScrollButtons />
        </div>
      )}
    </>
  );
}

export default App;
