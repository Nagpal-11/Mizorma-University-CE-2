import React from 'react';
import { ArrowUpRight, FileText, Briefcase, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { PageSection } from '../types';
import { DEPARTMENT_INFO } from '../data/departmentData';
import { sound } from '../utils/sound';

interface FooterProps {
  onNavigate: (section: PageSection, subpage?: string) => void;
  onOpenBrochure: () => void;
  onOpenDriveModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBrochure,
  onOpenDriveModal,
}) => {
  return (
    <footer id="main-footer" className="mt-4 sm:mt-6 border-t border-[#E5E5E5] dark:border-[#1E293B] bg-white dark:bg-[#0B1120] text-[#1A1A1A] dark:text-[#F8FAFC]">
      {/* Top Call to Action Banner (Geometric Balance) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10">
        <div className="p-6 sm:p-10 rounded-2xl bg-[#0A2647] dark:bg-[#131E32] border border-[#0A2647] dark:border-[#1E293B] text-white relative overflow-hidden shadow-md">
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-[10px] font-mono text-amber-300 uppercase tracking-[0.2em] font-semibold">
                Inviting Forward-Thinking Recruiters &bull; 2025/2026 Batch
              </span>
            </div>
            <h2 className="font-serif italic text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight text-white">
              Engineer your next breakthrough with MZU CSE.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 mt-4 leading-relaxed max-w-2xl font-sans">
              Connect with our Training &amp; Placement division to access our verified student talent pool in AI, Cloud Systems, and Full-Stack Engineering.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                id="footer-drive-btn"
                onClick={() => {
                  sound.playClick();
                  onOpenDriveModal();
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#38BDF8] text-[#0A2647] dark:text-[#0B1120] font-serif italic font-bold text-xs sm:text-sm hover:bg-[#F8F9FA] dark:hover:bg-[#7DD3FC] transition-all shadow-xs cursor-pointer group"
              >
                <span>Schedule Recruitment Drive</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                id="footer-brochure-btn"
                onClick={() => {
                  sound.playClick();
                  onOpenBrochure();
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-sans font-semibold text-xs sm:text-sm transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-amber-300" />
                <span>Download Placement Brochure</span>
              </button>
            </div>
          </div>

          {/* Background watermarked text */}
          <div className="absolute right-0 bottom-0 text-[12rem] font-serif italic font-bold text-white/[0.04] dark:text-white/[0.02] select-none pointer-events-none -mr-10 -mb-12">
            MZU
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mt-14 pt-10 border-t border-[#E5E5E5] dark:border-[#1E293B] text-xs">
          {/* Col 1: About Department */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-[#0A2647] dark:bg-[#38BDF8] text-white dark:text-[#0B1120] font-serif italic font-bold text-xs flex items-center justify-center">
                MZ
              </div>
              <span className="font-serif italic font-bold text-sm text-[#1A1A1A] dark:text-[#F8FAFC]">Department of Computer Engineering</span>
            </div>
            <p className="text-[#666] dark:text-[#94A3B8] text-xs leading-relaxed max-w-sm font-sans">
              School of Engineering &amp; Technology, Mizoram University. A Central University accredited NAAC Grade &quot;A&quot;.
            </p>
            <div className="text-[#888] dark:text-[#64748B] font-mono text-[11px] pt-1">
              Tanhril, Aizawl, Mizoram - 796004, India
            </div>
          </div>

          {/* Col 2: Fast Navigation */}
          <div className="space-y-2.5">
            <span className="font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-wider text-[11px] block">
              Sections
            </span>
            <ul className="space-y-2 text-[#4A5568] dark:text-[#94A3B8] font-sans">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  Overview &amp; Highlights
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('placements')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  Placements &amp; Statistics
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  Student Innovations &amp; Capstone
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('alumni')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  Alumni Wall of Fame
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Academics & Facilities */}
          <div className="space-y-2.5">
            <span className="font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-wider text-[11px] block">
              Academics &amp; Labs
            </span>
            <ul className="space-y-2 text-[#4A5568] dark:text-[#94A3B8] font-sans">
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  NVIDIA AI &amp; HPC Cluster
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  IoT &amp; Robotics CPS Lab
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('achievements')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  Smart India Hackathon Wins
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors">
                  Visual Campus Gallery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    onNavigate('home');
                    setTimeout(() => {
                      document.getElementById('departmental-buzz')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }} 
                  className="hover:text-[#0A2647] dark:hover:text-[#38BDF8] hover:underline cursor-pointer transition-colors flex items-center gap-1"
                >
                  <span>Departmental Buzz</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate Relations */}
          <div className="space-y-2.5">
            <span className="font-mono text-[#0A2647] dark:text-[#38BDF8] font-semibold uppercase tracking-wider text-[11px] block">
              Recruiter Desk
            </span>
            <div className="space-y-1.5 text-[#4A5568] dark:text-[#94A3B8] font-mono text-[11px]">
              <div>Email: {DEPARTMENT_INFO.tnpContacts.email}</div>
              <div>Phone: +91 389 2330654</div>
              <div className="pt-2">
                <button
                  onClick={onOpenDriveModal}
                  className="text-[#0A2647] dark:text-[#38BDF8] font-semibold underline hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer font-sans"
                >
                  Book Virtual / Campus Drive &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-[#E5E5E5] dark:border-[#1E293B] flex flex-wrap items-center justify-between text-xs font-mono text-[#888] dark:text-[#64748B] gap-4">
          <div>
            &copy; {new Date().getFullYear()} Mizoram University &bull; Dept. of Computer Engineering. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#666] dark:text-[#94A3B8]">NAAC Grade &quot;A&quot; Central University</span>
            <span>&bull;</span>
            <span className="text-[#0A2647] dark:text-[#38BDF8] font-semibold">Placement Batch 2025/2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

