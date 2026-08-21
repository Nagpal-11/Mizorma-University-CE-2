import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  FileText, 
  Briefcase, 
  Code2, 
  Users, 
  Trophy, 
  FlaskConical, 
  Image as ImageIcon, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp,
  Building,
  GraduationCap,
  Award,
  Layers,
  Terminal
} from 'lucide-react';
import { PageSection } from './types';
import { DEPARTMENT_INFO, PLACEMENT_STATS, RECRUITER_PARTNERS, STUDENT_PROJECTS, ALUMNI_DIRECTORY, ACHIEVEMENTS_LIST, GALLERY_COLLECTION } from './data/departmentData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { PlacementsView } from './components/views/PlacementsView';
import { ProjectsView } from './components/views/ProjectsView';
import { AlumniView } from './components/views/AlumniView';
import { AchievementsView } from './components/views/AchievementsView';
import { AcademicsLabsView } from './components/views/AcademicsLabsView';
import { GalleryView } from './components/views/GalleryView';
import { ContactView } from './components/views/ContactView';
import { BrochureModal } from './components/BrochureModal';
import { RecruiterDriveModal } from './components/RecruiterDriveModal';
import { BubbleCursor } from './components/BubbleCursor';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { DepartmentMetricsSection } from './components/DepartmentMetricsSection';
import { RecruiterTestimonialsCarousel } from './components/RecruiterTestimonialsCarousel';
import { DepartmentalBuzzSection } from './components/DepartmentalBuzzSection';
import { sound } from './utils/sound';

export default function App() {
  const [currentSection, setCurrentSection] = useState<PageSection>('home');
  const [subpage, setSubpage] = useState<string>('overview');
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isDriveModalOpen, setIsDriveModalOpen] = useState(false);

  // Scroll to top on navigation
  const handleNavigate = (section: PageSection, targetSubpage?: string) => {
    setCurrentSection(section);
    if (targetSubpage) {
      setSubpage(targetSubpage);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0B1120] text-[#1A1A1A] dark:text-[#F8FAFC] flex flex-col selection:bg-[#0A2647] selection:text-white dark:selection:bg-[#38BDF8] dark:selection:text-[#0B1120] transition-colors duration-300">
      {/* Persistent Clean Navigation Bar */}
      <Navbar
        currentSection={currentSection}
        onNavigate={handleNavigate}
        onOpenBrochure={() => setIsBrochureOpen(true)}
        onOpenDriveModal={() => setIsDriveModalOpen(true)}
      />

      {/* Main Dynamic View Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-20 sm:pt-24 pb-4 sm:pb-6">
        <AnimatePresence mode="wait">
          {currentSection === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Geometric Balance Hero section */}
              <HeroSection
                onNavigate={handleNavigate}
                onOpenBrochure={() => setIsBrochureOpen(true)}
                onOpenDriveModal={() => setIsDriveModalOpen(true)}
              />

              {/* Departmental Performance Metrics Section (Intersection Observer Animated Counters) */}
              <DepartmentMetricsSection onNavigate={handleNavigate} />

              {/* Section 1: Placement & Recruiter Highlights on Home */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="py-12 border-t border-[#E5E5E5] dark:border-[#1E293B]"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#0A2647] dark:text-[#38BDF8] block mb-1 font-mono">
                      ( Corporate Recruitment &bull; Industry Partners )
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] dark:text-[#F8FAFC] font-bold">
                      Proven Track Record with Global Tech Leaders
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      sound.playClick();
                      handleNavigate('placements');
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0A2647] dark:text-[#38BDF8] hover:underline cursor-pointer group font-mono"
                  >
                    <span>View full placement matrix &amp; stats</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Recruiter Logos Grid with Pop-out physics */}
                <div className="card-pop-subtle p-6 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] mb-6 shadow-xs">
                  <span className="text-[10px] uppercase tracking-widest text-[#666] dark:text-[#94A3B8] font-semibold block mb-4 font-mono">
                    Trusted by Tier-1 Product &amp; Consulting Leaders:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                    {RECRUITER_PARTNERS.slice(0, 6).map((rec, i) => (
                      <div
                        key={i}
                        className="card-pop p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155] flex flex-col items-center justify-center text-center group hover:border-[#0A2647]/40 dark:hover:border-[#38BDF8]/50 cursor-default"
                      >
                        <div className="w-10 h-10 rounded-lg overflow-hidden mb-2 bg-white dark:bg-[#1E293B] border border-[#E5E5E5] dark:border-[#334155] p-1 flex items-center justify-center shadow-2xs">
                          <img
                            src={rec.logo}
                            alt={rec.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                        <span className="font-serif font-bold text-xs text-[#1A1A1A] dark:text-[#F8FAFC] truncate w-full">
                          {rec.name}
                        </span>
                        <span className="text-[9px] font-mono text-[#0A2647] dark:text-[#38BDF8] mt-0.5 font-semibold">
                          {rec.tier.split('/')[0]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Placement Action Banner */}
                <div className="card-pop p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
                  <div>
                    <h3 className="font-serif italic text-xl font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">
                      Planning your 2025/2026 Campus or Virtual Drives?
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A5568] dark:text-[#94A3B8] mt-1 max-w-xl leading-relaxed font-sans">
                      Access verified student dossiers across Full-Stack, AI/ML, and Systems. Our T&amp;P coordinators respond within 12 hours.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsBrochureOpen(true);
                      }}
                      className="px-4 py-2 rounded-full border border-[#1A1A1A] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-[#F8FAFC] font-semibold text-xs uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-[#38BDF8] dark:hover:text-[#0B1120] transition-all cursor-pointer shadow-2xs"
                    >
                      Brochure PDF
                    </button>
                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsDriveModalOpen(true);
                      }}
                      className="px-5 py-2 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-bold text-xs uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors cursor-pointer shadow-xs"
                    >
                      Book Drive Now &rarr;
                    </button>
                  </div>
                </div>
              </motion.section>

              {/* Section 2: Recruiter Testimonials Carousel (Geometric Balance) */}
              <RecruiterTestimonialsCarousel
                onOpenDriveModal={() => setIsDriveModalOpen(true)}
                onNavigate={handleNavigate}
              />

              {/* Section 3: Departmental Buzz & Social Media Feeds Grid */}
              <DepartmentalBuzzSection
                onNavigate={handleNavigate}
              />

              {/* Section 4: Featured Student Projects with Pop-out Cards */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="py-12 border-t border-[#E5E5E5] dark:border-[#1E293B]"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#0A2647] dark:text-[#38BDF8] block mb-1 font-mono">
                      ( Student Capstone Innovations )
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] dark:text-[#F8FAFC] font-bold">
                      Engineering High-Impact Applied Systems
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      sound.playClick();
                      handleNavigate('projects');
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0A2647] dark:text-[#38BDF8] hover:underline cursor-pointer group font-mono"
                  >
                    <span>Explore all {STUDENT_PROJECTS.length}+ projects</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {STUDENT_PROJECTS.slice(0, 3).map((project) => (
                    <div
                      key={project.id}
                      onClick={() => {
                        sound.playClick();
                        handleNavigate('projects');
                      }}
                      className="card-pop group rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50 p-5 flex flex-col justify-between cursor-pointer shadow-xs"
                    >
                      <div>
                        <div className="relative h-44 w-full rounded-xl overflow-hidden mb-4 bg-[#F1F3F5] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155]">
                          <img
                            src={project.image}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-[#0B1120]/90 backdrop-blur-xs text-[10px] font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold border border-[#E5E5E5] dark:border-[#334155] shadow-xs">
                            {project.category}
                          </div>
                        </div>

                        <h3 className="font-serif italic font-bold text-base sm:text-lg text-[#1A1A1A] dark:text-[#F8FAFC] group-hover:text-[#0A2647] dark:group-hover:text-[#38BDF8] transition-colors line-clamp-2 leading-snug">
                          {project.title}
                        </h3>

                        <p className="text-xs text-[#555] dark:text-[#94A3B8] mt-2 line-clamp-3 leading-relaxed font-sans">
                          {project.abstract}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between text-xs font-mono">
                        <span className="text-[#666] dark:text-[#94A3B8] text-[11px]">{project.techStack.slice(0, 2).join(' &bull; ')}</span>
                        <span className="text-[#0A2647] dark:text-[#38BDF8] font-semibold group-hover:underline flex items-center gap-1">
                          Inspect &rarr;
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Section 3: Alumni Wall of Fame Banner with Pop-out Cards */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="py-12 border-t border-[#E5E5E5] dark:border-[#1E293B]"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#0A2647] dark:text-[#38BDF8] block mb-1 font-mono">
                      ( Global Alumni Network )
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif italic text-[#1A1A1A] dark:text-[#F8FAFC] font-bold">
                      From Aizawl to Mountain View, Seattle &amp; Bengaluru
                    </h2>
                  </div>
                  <button
                    onClick={() => {
                      sound.playClick();
                      handleNavigate('alumni');
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0A2647] dark:text-[#38BDF8] hover:underline cursor-pointer group font-mono"
                  >
                    <span>View alumni directory ({ALUMNI_DIRECTORY.length}+)</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {ALUMNI_DIRECTORY.slice(0, 3).map((alumnus) => (
                    <div
                      key={alumnus.id}
                      onClick={() => {
                        sound.playClick();
                        handleNavigate('alumni');
                      }}
                      className="card-pop p-6 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] hover:border-[#0A2647]/50 dark:hover:border-[#38BDF8]/50 cursor-pointer flex flex-col justify-between shadow-xs"
                    >
                      <div>
                        <div className="flex items-center gap-3.5 mb-3.5">
                          <img
                            src={alumnus.photo}
                            alt={alumnus.name}
                            referrerPolicy="no-referrer"
                            className="w-13 h-13 rounded-2xl object-cover border border-[#E5E5E5] dark:border-[#334155] shadow-2xs"
                          />
                          <div>
                            <h4 className="font-serif italic font-bold text-base text-[#1A1A1A] dark:text-[#F8FAFC] leading-tight">{alumnus.name}</h4>
                            <div className="text-xs text-[#0A2647] dark:text-[#38BDF8] font-mono font-bold mt-0.5">{alumnus.company}</div>
                            <div className="text-[11px] text-[#666] dark:text-[#94A3B8] font-mono">{alumnus.currentRole}</div>
                          </div>
                        </div>

                        {alumnus.quote && (
                          <p className="text-xs text-[#4A5568] dark:text-[#94A3B8] italic font-serif line-clamp-3 leading-relaxed">
                            &ldquo;{alumnus.quote}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E5E5E5] dark:border-[#1E293B] flex items-center justify-between text-[11px] font-mono text-[#666] dark:text-[#94A3B8]">
                        <span>{alumnus.batch}</span>
                        <span className="text-[#0A2647] dark:text-[#38BDF8] font-semibold">Dossier &rarr;</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* Section 4: National Hackathons & Research Grants */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5 }}
                className="py-12 border-t border-[#E5E5E5] dark:border-[#1E293B]"
              >
                <div className="card-pop-subtle p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#131E32] border border-[#E5E5E5] dark:border-[#1E293B] shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#0A2647] dark:text-[#38BDF8] block mb-1 font-mono">
                        ( Departmental Laurels &amp; Milestones )
                      </span>
                      <h3 className="text-xl sm:text-2xl font-serif italic font-bold text-[#1A1A1A] dark:text-[#F8FAFC]">
                        Smart India Hackathon Winners &bull; MeitY Funded Center
                      </h3>
                    </div>
                    <button
                      onClick={() => {
                        sound.playClick();
                        handleNavigate('achievements');
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-bold text-xs uppercase tracking-wider hover:bg-[#061930] dark:hover:bg-[#7DD3FC] transition-colors cursor-pointer shadow-xs"
                    >
                      Explore All Milestones &rarr;
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="card-pop p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155]">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0A2647] dark:text-[#38BDF8] mb-1 font-mono">
                        <Trophy className="w-4 h-4 text-amber-500" />
                        <span>SIH 1st Prize Champion (₹1 Lakh)</span>
                      </div>
                      <p className="text-xs text-[#555] dark:text-[#94A3B8] leading-relaxed font-sans">
                        National champions at the Ministry of Power SIH Challenge for innovative decentralized grid energy management.
                      </p>
                    </div>

                    <div className="card-pop p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#0B1120] border border-[#E5E5E5] dark:border-[#334155]">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0A2647] dark:text-[#38BDF8] mb-1 font-mono">
                        <Sparkles className="w-4 h-4 text-[#0A2647] dark:text-[#38BDF8]" />
                        <span>₹1.85 Crore MeitY Research Grant</span>
                      </div>
                      <p className="text-xs text-[#555] dark:text-[#94A3B8] leading-relaxed font-sans">
                        Sanctioned center for AI-driven edge sensor telemetry across rugged Northeast mountain terrain.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.section>
            </motion.div>
          )}

          {/* Dedicated Subpages */}
          {currentSection === 'placements' && (
            <PlacementsView
              initialSubpage={subpage}
              onOpenBrochure={() => setIsBrochureOpen(true)}
              onOpenDriveModal={() => setIsDriveModalOpen(true)}
            />
          )}

          {currentSection === 'projects' && <ProjectsView />}

          {currentSection === 'alumni' && <AlumniView />}

          {currentSection === 'achievements' && <AchievementsView />}

          {currentSection === 'academics' && <AcademicsLabsView />}

          {currentSection === 'gallery' && <GalleryView />}

          {currentSection === 'contact' && (
            <ContactView
              onOpenBrochure={() => setIsBrochureOpen(true)}
              onOpenDriveModal={() => setIsDriveModalOpen(true)}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBrochure={() => setIsBrochureOpen(true)}
        onOpenDriveModal={() => setIsDriveModalOpen(true)}
      />

      {/* Interactive Brochure Modal */}
      <BrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
        onOpenDriveModal={() => {
          setIsBrochureOpen(false);
          setIsDriveModalOpen(true);
        }}
      />

      {/* Recruiter Drive Booking Modal */}
      <RecruiterDriveModal
        isOpen={isDriveModalOpen}
        onClose={() => setIsDriveModalOpen(false)}
      />

      {/* Floating Fluid Bubble Mouse Pointer Follower */}
      <BubbleCursor />

      {/* Floating Scroll to Top with Progress Indicator */}
      <ScrollToTopButton />
    </div>
  );
}
