import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import WorkSection from '@/components/WorkSection';
import ExperienceSection from '@/components/ExperienceSection';
import WritingSection from '@/components/WritingSection';
import WatchSection from '@/components/WatchSection';
import ResearchSection from '@/components/ResearchSection';
import TeachingSection from '@/components/TeachingSection';
import MemoriesSection from '@/components/MemoriesSection';
import NewsletterSection from '@/components/NewsletterSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <WorkSection />
        <ExperienceSection />
        <WritingSection />
        <WatchSection />
        <ResearchSection />
        <TeachingSection />
        <MemoriesSection />
        <NewsletterSection />
        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
