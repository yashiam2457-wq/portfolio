import React, { useState } from 'react';
import { HudAtmosphere } from './components/HudAtmosphere';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EngineeringProfile } from './components/EngineeringProfile';
import { TechnicalExperienceSection } from './components/TechnicalExperienceSection';
import { FeaturedProjects } from './components/FeaturedProjects';
import { ProjectModal } from './components/ProjectModal';
import { MilestonesTimeline } from './components/MilestonesTimeline';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ResearchDecisions } from './components/ResearchDecisions';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { projectsData } from './data/projects';

export const App: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedProject = projectsData.find((p) => p.id === selectedProjectId) || null;

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Background Atmosphere */}
      <HudAtmosphere />

      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main style={{ flex: 1 }}>
        <Hero onSelectProject={(id) => setSelectedProjectId(id)} />
        <EngineeringProfile />
        <TechnicalExperienceSection />
        <FeaturedProjects onSelectProject={(id) => setSelectedProjectId(id)} />
        <MilestonesTimeline />
        <SkillsMatrix />
        <ResearchDecisions />
        <ContactSection />
      </main>

      {/* Project Deep Dive Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProjectId(null)} 
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
