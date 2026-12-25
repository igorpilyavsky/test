import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [selectedPackage, setSelectedPackage] = useState<string>('');

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Services onSelectPackage={setSelectedPackage} />
        <Testimonials />
        <Contact selectedPackage={selectedPackage} />
      </main>
      <Footer />
    </>
  );
}

export default App;
