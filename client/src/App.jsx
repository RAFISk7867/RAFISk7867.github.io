import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientBackdrop } from './3d/AmbientBackdrop3D';
import { HeroScene } from './3d/HeroScene';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { FloatingNav } from './components/FloatingNav';
import { StatusBanner } from './components/StatusBanner';
import { ProjectModal } from './components/ProjectModal';
import { CertificationModal } from './components/CertificationModal';
import { ExperienceGalleryModal } from './components/ExperienceModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { EducationSection } from './sections/EducationSection';
import { ContactSection } from './sections/ContactSection';
import { usePortfolioData } from './hooks/usePortfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useIsMobile } from './hooks/useIsMobile';
import { useLenis } from './hooks/useLenis';

export default function App() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile(768);
  useLenis(reducedMotion);

  const [introReady, setIntroReady] = useState(reducedMotion);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [galleryItem, setGalleryItem] = useState(null);

  const {
    profile,
    skills,
    skillsGrouped,
    projects,
    certifications,
    experiences,
    achievements,
    education,
    loading,
    apiConnected,
    staticMode,
    dbError,
    mailConfigured,
    refresh,
  } = usePortfolioData();

  const handleIntroComplete = useCallback(() => {
    setIntroReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-obsidian text-[#f4f4f8]">
        <Preloader reducedMotion={reducedMotion} onComplete={handleIntroComplete} />
        <ScrollProgressBar />
        <AmbientBackdrop />
        <HeroScene isMobile={isMobile} reducedMotion={reducedMotion} />
        <CustomCursor disabled={reducedMotion || isMobile} />
        <FloatingNav />

        <main className="relative z-10">
          <HeroSection
            profile={profile}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            introReady={introReady}
          />
          <AboutSection profile={profile} />
          <SkillsSection skills={skills} skillsGrouped={skillsGrouped} loading={loading} />
          <ProjectsSection
            projects={projects}
            loading={loading}
            onSelectProject={setSelectedProject}
          />
          <CertificationsSection
            certifications={certifications}
            loading={loading}
            onSelectCertification={setSelectedCert}
          />
          <ExperienceSection
            experiences={experiences}
            loading={loading}
            onOpenGallery={setGalleryItem}
          />
          <AchievementsSection
            achievements={achievements}
            loading={loading}
            onOpenGallery={setGalleryItem}
          />
          <EducationSection education={education} loading={loading} />
          <ContactSection
            profile={profile}
            mailConfigured={mailConfigured}
            staticMode={staticMode}
          />
        </main>

        {!loading && !apiConnected && !staticMode && dbError && (
          <StatusBanner message={dbError} onRetry={refresh} />
        )}

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        <CertificationModal certification={selectedCert} onClose={() => setSelectedCert(null)} />
        <ExperienceGalleryModal item={galleryItem} onClose={() => setGalleryItem(null)} />
      </div>
    </MotionConfig>
  );
}
