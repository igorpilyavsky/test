import { useEffect, useState } from 'react';
import { Header, type ThemeMode } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'light';
}

export function App() {
  const [selectedPackage, setSelectedPackage] = useState<string>('');
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div id="top">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Services onSelectPackage={setSelectedPackage} />
        <Testimonials />
        <Contact selectedPackage={selectedPackage} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
