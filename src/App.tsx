import { MotionConfig } from 'motion/react';
import { ActiveLabSection } from './components/ActiveLabSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { FocusBentoSection } from './components/FocusBentoSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SkillsMatrixSection } from './components/SkillsMatrixSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09101E] text-[#F4EFE6]">
        <Navbar />
        <main>
          <HeroSection />
          <FocusBentoSection />
          <SkillsMatrixSection />
          <CertificationsSection />
          <ActiveLabSection />
          <EducationSection />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
