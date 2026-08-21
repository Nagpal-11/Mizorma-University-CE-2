import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  ArrowUpRight, 
  X, 
  Menu,
  Building2, 
  GraduationCap, 
  Code2, 
  Users, 
  Trophy, 
  FlaskConical, 
  Image as ImageIcon, 
  Mail, 
  FileText, 
  Briefcase,
  ChevronRight,
  Download
} from 'lucide-react';
import { PageSection } from '../types';
import { sound } from '../utils/sound';
import { useTheme } from '../context/ThemeContext';
import { downloadBrochurePDF } from '../utils/brochureDownload';

interface NavbarProps {
  currentSection: PageSection;
  onNavigate: (section: PageSection, subpage?: string) => void;
  onOpenBrochure: () => void;
  onOpenDriveModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentSection,
  onNavigate,
  onOpenBrochure,
  onOpenDriveModal,
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  // Smooth scroll progress bar inspired by noth.in
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const handleNavClick = (section: PageSection, subpage?: string) => {
    sound.playClick();
    onNavigate(section, subpage);
    setIsMenuOpen(false);
  };

  const navLinks: { id: PageSection; label: string; icon: React.ElementType }[] = [
    { id: 'home', label: 'Overview', icon: Building2 },
    { id: 'placements', label: 'Placements', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Code2 },
    { id: 'alumni', label: 'Alumni', icon: Users },
    { id: 'achievements', label: 'Achievements', icon: Trophy },
    { id: 'academics', label: 'Academics & Labs', icon: FlaskConical },
    { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    { id: 'contact', label: 'T&P Desk', icon: Mail },
  ];

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'py-3 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#E5E5E5] dark:border-[#27272A] shadow-xs' 
            : 'py-4 bg-[#F8F9FA]/90 dark:bg-[#0A0A0A]/90 backdrop-blur-xs border-b border-[#E5E5E5]/70 dark:border-[#27272A]/70'
        }`}
      >
        {/* Dynamic Scroll Progress Bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#0A2647] dark:bg-amber-400 origin-left z-50"
          style={{ scaleX }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Clean Brand Mark */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            onMouseEnter={() => sound.playHover()}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0A2647] dark:bg-white text-white dark:text-black flex items-center justify-center font-bold font-serif text-sm group-hover:bg-[#061930] dark:group-hover:bg-amber-400 transition-colors shadow-xs">
              MZU
            </div>
            <div className="flex flex-col">
              <span className="font-serif italic font-bold text-lg sm:text-xl text-[#0A2647] dark:text-[#FAFAFA] tracking-tight group-hover:text-[#061930] dark:group-hover:text-amber-400 transition-colors leading-tight">
                Mizoram University
              </span>
              <span className="text-[10px] font-mono tracking-wider uppercase text-[#666] dark:text-[#A1A1AA] font-medium leading-none mt-0.5">
                Computer Engineering
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navLinks.map((link) => {
              const isActive = currentSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  onMouseEnter={() => sound.playHover()}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#0A2647] dark:text-amber-400 font-bold bg-[#0A2647]/5 dark:bg-amber-400/10'
                      : 'text-[#4A5568] dark:text-[#A1A1AA] hover:text-[#0A2647] dark:hover:text-[#FAFAFA] hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#0A2647] dark:bg-amber-400 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Theme Toggle Button (Light/Dark) */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="w-8 h-8 rounded-full border border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#181818] flex items-center justify-center text-[#555] dark:text-[#A1A1AA] hover:text-[#0A2647] dark:hover:text-amber-400 hover:border-[#0A2647] dark:hover:border-amber-400/50 transition-all cursor-pointer shadow-2xs group"
              aria-label="Toggle Theme"
            >
              {isDark ? (
                <Sun className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#0A2647] group-hover:-rotate-12 transition-transform duration-300" />
              )}
            </button>

            {/* Audio Toggle Button */}
            <button
              id="sound-toggle-btn"
              onClick={handleSoundToggle}
              title={isMuted ? 'Turn Sound On' : 'Turn Sound Off'}
              className="w-8 h-8 rounded-full border border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#181818] flex items-center justify-center text-[#555] dark:text-[#A1A1AA] hover:text-[#0A2647] dark:hover:text-amber-400 hover:border-[#0A2647] dark:hover:border-amber-400/50 transition-all cursor-pointer shadow-2xs"
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-[#888] dark:text-[#71717A]" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#0A2647] dark:text-amber-400 animate-pulse" />
              )}
            </button>

            {/* Placement Brochure Action */}
            <button
              id="header-brochure-btn"
              onClick={() => {
                sound.playClick();
                onOpenBrochure();
              }}
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-[#1A1A1A] dark:border-[#333333] bg-white dark:bg-[#181818] text-[#1A1A1A] dark:text-[#FAFAFA] hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-pointer shadow-2xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Brochure</span>
            </button>

            {/* Recruiter Access CTA */}
            <button
              id="header-schedule-drive-btn"
              onClick={() => {
                sound.playClick();
                onOpenDriveModal();
              }}
              className="flex items-center gap-1.5 text-xs font-bold px-3.5 sm:px-4 py-1.5 rounded-full bg-[#0A2647] dark:bg-white text-white dark:text-black hover:bg-[#061930] dark:hover:bg-amber-400 transition-all shadow-xs cursor-pointer group"
            >
              <Briefcase className="w-3.5 h-3.5 hidden sm:inline" />
              <span>Recruiter Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile / Tablet Menu Button */}
            <button
              id="mobile-menu-trigger"
              onClick={() => {
                sound.playClick();
                setIsMenuOpen(true);
              }}
              className="lg:hidden p-2 rounded-full border border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#181818] text-[#1A1A1A] dark:text-[#FAFAFA] hover:bg-[#F8F9FA] dark:hover:bg-[#27272A] transition-colors cursor-pointer shadow-2xs"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Clean Fullscreen / Slide Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="fullscreen-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#F8F9FA] dark:bg-[#0A0A0A] text-[#1A1A1A] dark:text-[#FAFAFA] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
          >
            {/* Top Bar inside Menu */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] dark:border-[#27272A] pb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#0A2647] dark:bg-white text-white dark:text-black font-serif font-bold flex items-center justify-center text-sm shadow-xs">
                  MZU
                </div>
                <div>
                  <h3 className="font-serif italic text-xl text-[#0A2647] dark:text-[#FAFAFA] font-bold leading-tight">Mizoram University</h3>
                  <p className="text-[10px] uppercase font-mono tracking-wider text-[#666] dark:text-[#A1A1AA]">Dept of Computer Engineering</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className="p-2.5 rounded-full border border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#181818] text-[#1A1A1A] dark:text-[#FAFAFA] cursor-pointer"
                  title="Toggle Theme"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#0A2647]" />}
                </button>
                <button
                  id="close-menu-btn"
                  onClick={() => {
                    sound.playClick();
                    setIsMenuOpen(false);
                  }}
                  className="w-10 h-10 rounded-full border border-[#E5E5E5] dark:border-[#333333] bg-white dark:bg-[#181818] flex items-center justify-center text-[#1A1A1A] dark:text-[#FAFAFA] hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer shadow-xs"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Menu Links List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6 max-w-4xl">
              <div>
                <span className="text-[10px] font-mono text-[#888] dark:text-[#71717A] uppercase tracking-widest block mb-4">
                  Navigation Directory
                </span>
                <div className="flex flex-col space-y-2">
                  {navLinks.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = currentSection === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`flex items-center justify-between p-3 rounded-xl transition-all text-left cursor-pointer ${
                          isActive
                            ? 'bg-[#0A2647] dark:bg-white text-white dark:text-black font-bold shadow-xs'
                            : 'hover:bg-white dark:hover:bg-[#181818] text-[#333] dark:text-[#E4E4E7] border border-transparent hover:border-[#E5E5E5] dark:hover:border-[#333333]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-white dark:text-black' : 'text-[#666] dark:text-[#A1A1AA]'}`} />
                          <span className="font-serif italic text-lg">{item.label}</span>
                        </div>
                        <ChevronRight className={`w-4 h-4 opacity-50 ${isActive ? 'translate-x-1' : ''}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Actions Panel in Mobile Menu */}
              <div className="flex flex-col justify-between space-y-6">
                <div className="p-6 rounded-2xl bg-white dark:bg-[#121212] border border-[#E5E5E5] dark:border-[#27272A] shadow-xs">
                  <span className="text-[10px] font-mono text-[#0A2647] dark:text-amber-400 uppercase font-bold tracking-wider block mb-2">
                    For Corporate Recruiters
                  </span>
                  <h4 className="font-serif italic text-xl font-bold text-[#1A1A1A] dark:text-[#FAFAFA] mb-2">
                    Schedule 2025-26 Placement Drive
                  </h4>
                  <p className="text-xs text-[#555] dark:text-[#A1A1AA] leading-relaxed mb-4">
                    Direct access to student dossiers across Full-Stack, AI/ML, and Systems Engineering.
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsMenuOpen(false);
                        onOpenDriveModal();
                      }}
                      className="w-full py-2.5 rounded-full bg-[#0A2647] dark:bg-white text-white dark:text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-xs cursor-pointer hover:bg-[#061930] dark:hover:bg-amber-400"
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Book Drive Now</span>
                    </button>
                    <button
                      onClick={() => {
                        sound.playClick();
                        setIsMenuOpen(false);
                        downloadBrochurePDF();
                      }}
                      className="w-full py-2.5 rounded-full border border-[#1A1A1A] dark:border-[#333333] bg-white dark:bg-[#181818] text-[#1A1A1A] dark:text-[#FAFAFA] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#1A1A1A] hover:text-white dark:hover:bg-white dark:hover:text-black"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Brochure PDF</span>
                    </button>
                  </div>
                </div>

                <div className="text-xs font-mono text-[#777] dark:text-[#71717A]">
                  <div>T&amp;P Desk: tnp.cse@mzu.edu.in</div>
                  <div className="mt-1">Mizoram University, Aizawl 796004</div>
                </div>
              </div>
            </div>

            {/* Bottom Footer inside Menu */}
            <div className="border-t border-[#E5E5E5] dark:border-[#27272A] pt-4 flex flex-wrap items-center justify-between text-[11px] font-mono text-[#888] dark:text-[#71717A]">
              <span>NAAC 'A' Grade Central University</span>
              <span>&copy; {new Date().getFullYear()} Dept of Computer Engineering</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
