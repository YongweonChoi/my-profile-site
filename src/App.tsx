import { CircleAlert, CircleCheck } from 'lucide-react';
import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import ProjectModal from './components/modals/ProjectModal';
import AboutTimeline from './components/sections/AboutTimeline';
import Contact from './components/sections/Contact';
import Hero from './components/sections/Hero';
import ProjectSection from './components/sections/ProjectSection';
import TechStack from './components/sections/TechStack';
import { portfolioStore } from './stores/PortfolioStore';

const ToastRegion = observer(function ToastRegion() {
  const { toast, text } = portfolioStore;
  const Icon = toast?.tone === 'error' ? CircleAlert : CircleCheck;

  // live region은 항상 DOM에 있어야 screen reader가 변경을 읽는다.
  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center">
      {toast && (
        <p className="flex items-center gap-2 rounded-md bg-ink px-4 py-3 text-sm text-bg shadow-lg">
          <Icon aria-hidden className="size-4 shrink-0" />
          {text.toast[toast.messageKey]}
        </p>
      )}
    </div>
  );
});

const App = observer(function App() {
  const { theme, language } = portfolioStore;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <AboutTimeline />
        <TechStack />
        <ProjectSection />
        <Contact />
      </main>
      <Footer />
      <ProjectModal />
      <ToastRegion />
    </>
  );
});

export default App;
