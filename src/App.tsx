import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import SectionDivider from './components/SectionDivider';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Ambient floating orbs (CSS-driven) */}
      <div className="ambient-orbs" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      {/* Canvas particle field */}
      <ParticleBackground />

      <div className="relative z-[2] min-h-screen bg-transparent text-text-primary">
        <Navbar />
        <HeroSection />
        <SectionDivider variant="glow" />
        <AboutSection />
        <SectionDivider variant="wave" />
        <SkillsSection />
        <SectionDivider variant="gradient" />
        <ExperienceSection />
        <SectionDivider variant="glow" />
        <ProjectsSection />
        <SectionDivider variant="wave" />
        <TestimonialsSection />
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
