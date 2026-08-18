import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Skills } from '@/components/Skills';
import { Work } from '@/components/Work';
import { Experience } from '@/components/Experience';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0f0e]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
