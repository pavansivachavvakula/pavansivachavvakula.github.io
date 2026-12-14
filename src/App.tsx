import { MotionConfig } from 'framer-motion';
import { ActiveLabSection } from './components/ActiveLabSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { FocusBentoSection } from './components/FocusBentoSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SkillsMatrixSection } from './components/SkillsMatrixSection';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#f3f7ff] text-slate-900 transition-colors duration-300 dark:bg-[#0f172a] dark:text-slate-100">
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
    </ThemeProvider>
  );
}
