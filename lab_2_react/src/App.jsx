import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

function getTimeTheme() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState(getTimeTheme);
  const scheduledTheme = useRef(theme);

  useEffect(() => {
    function syncTimeTheme() {
      const nextTheme = getTimeTheme();
      if (nextTheme !== scheduledTheme.current) {
        scheduledTheme.current = nextTheme;
        setTheme(nextTheme);
      }
    }

    const initialCheck = setTimeout(syncTimeTheme, 0);
    const timer = setInterval(syncTimeTheme, 1000);
    return () => {
      clearTimeout(initialCheck);
      clearInterval(timer);
    };
  }, []);

  function toggleTheme() {
    setTheme(current => current === 'dark' ? 'light' : 'dark');
  }

  return (
    <div className={(theme === 'dark' ? 'dark ' : '') + 'min-h-screen bg-slate-100 py-10 px-4 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:scheme-dark'}>
      <div className="max-w-3xl mx-auto space-y-6">
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main className="space-y-6">
          <About />
          <Education />
          <Skills />
          <Experience />
          <Reviews />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
