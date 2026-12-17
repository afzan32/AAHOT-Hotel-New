import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { MenuSection } from './components/MenuSection';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Location } from './components/Location';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F6F2] text-[#111111]">
        <Navbar />
        <main>
          <Hero />
          <Highlights />
          <MenuSection />
          <About />
          <Gallery />
          <Reviews />
          <Location />
          <CTASection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
