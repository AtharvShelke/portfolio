import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import SmoothScroll from './components/SmoothScroll';
import ScrollProgress from './components/ScrollProgress';
import PortfolioNavbar from './components/portfolio/PortfolioNavbar';
import SectionRail from './components/portfolio/SectionRail';
import Hero from './components/portfolio/Hero';
import Philosophy from './components/portfolio/Philosophy';
import Capabilities from './components/portfolio/Capabilities';
import SelectedWork from './components/portfolio/SelectedWork';
import TechnicalDepth from './components/portfolio/TechnicalDepth';
import Experience from './components/portfolio/Experience';
import About from './components/portfolio/About';
import Contact from './components/portfolio/Contact';
import PortfolioFooter from './components/portfolio/PortfolioFooter';
import ResumeDrawer from './components/ResumeDrawer';
import { TECHNICAL_DEPTH_TOPICS } from './data/portfolioData';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeDepthTopic, setActiveDepthTopic] = useState<string>(
    TECHNICAL_DEPTH_TOPICS[0].id
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-bg text-text font-sans selection:bg-accent selection:text-text-dark">
        <SmoothScroll />
        <ScrollProgress />
        <PortfolioNavbar onOpenResume={() => setIsResumeOpen(true)} />
        <SectionRail />

        <main>
          <Hero onSelectDepthTopic={setActiveDepthTopic} />
          <Philosophy />
          <Capabilities />
          <SelectedWork onSelectDepthTopic={setActiveDepthTopic} />
          <TechnicalDepth
            activeTopicId={activeDepthTopic}
            onSelectTopicId={setActiveDepthTopic}
          />
          <Experience />
          <About onOpenResume={() => setIsResumeOpen(true)} />
          <Contact />
        </main>

        <PortfolioFooter />

        <ResumeDrawer
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
